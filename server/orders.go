package main

import (
	"crypto/rand"
	_ "embed"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

//go:embed catalog.json
var catalogData []byte

type catalogProduct struct {
	Price  int
	Colors map[string]string
}
type orderInputLine struct {
	ID       string `json:"id"`
	Color    string `json:"color"`
	Quantity int    `json:"quantity"`
}
type orderLine struct {
	Name     string `json:"name"`
	Color    string `json:"color"`
	Image    string `json:"image"`
	Price    int    `json:"price"`
	Quantity int    `json:"quantity"`
}
type purchase struct {
	ID        string      `json:"id"`
	CreatedAt time.Time   `json:"createdAt"`
	Items     []orderLine `json:"items"`
	Total     int         `json:"total"`
}

func parseCatalog() (map[string]catalogProduct, error) {
	var rows [][]json.RawMessage
	if err := json.Unmarshal(catalogData, &rows); err != nil {
		return nil, err
	}
	catalog := make(map[string]catalogProduct, len(rows))
	for _, row := range rows {
		if len(row) < 6 {
			return nil, errors.New("неполная запись каталога")
		}
		var name, price string
		var variants [][]string
		if err := json.Unmarshal(row[0], &name); err != nil {
			return nil, err
		}
		if err := json.Unmarshal(row[3], &price); err != nil {
			return nil, err
		}
		if err := json.Unmarshal(row[5], &variants); err != nil {
			return nil, err
		}
		amount, err := strconv.Atoi(strings.ReplaceAll(price, " ", ""))
		if err != nil || amount <= 0 {
			return nil, errors.New("неверная цена в каталоге")
		}
		product := catalogProduct{Price: amount, Colors: make(map[string]string)}
		for _, variant := range variants {
			if len(variant) >= 2 {
				product.Colors[variant[0]] = variant[1]
			}
		}
		catalog[name] = product
	}
	return catalog, nil
}

// Caller holds s.mu.
func (s *server) sessionEmail(r *http.Request) (string, bool) {
	cookie, err := r.Cookie("port_session")
	if err != nil {
		return "", false
	}
	sess, ok := s.sessions[cookie.Value]
	if !ok || time.Now().After(sess.Expires) {
		return "", false
	}
	_, exists := s.users[sess.Email]
	return sess.Email, exists
}

func (s *server) saveOrders() error {
	data, err := json.MarshalIndent(s.orders, "", "  ")
	if err != nil {
		return err
	}
	if err = os.MkdirAll(filepath.Dir(s.ordersPath), 0700); err != nil {
		return err
	}
	file, err := os.CreateTemp(filepath.Dir(s.ordersPath), "orders-*.tmp")
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	if err = file.Chmod(0600); err != nil {
		file.Close()
		return err
	}
	if _, err = file.Write(data); err != nil {
		file.Close()
		return err
	}
	if err = file.Close(); err != nil {
		return err
	}
	return os.Rename(file.Name(), s.ordersPath)
}

func (s *server) createOrder(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Items []orderInputLine `json:"items"`
	}
	if !decode(w, r, &input) {
		return
	}
	if len(input.Items) == 0 || len(input.Items) > 50 {
		fail(w, 400, "Проверьте состав корзины")
		return
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	email, ok := s.sessionEmail(r)
	if !ok {
		fail(w, 401, "Войдите в аккаунт, чтобы оформить покупку")
		return
	}
	order := purchase{CreatedAt: time.Now().UTC(), Items: make([]orderLine, 0, len(input.Items))}
	for _, item := range input.Items {
		product, exists := s.catalog[item.ID]
		image, colorExists := product.Colors[item.Color]
		if !exists || !colorExists || item.Quantity < 1 || item.Quantity > 99 {
			fail(w, 400, "Проверьте товары, цвет и количество в корзине")
			return
		}
		order.Items = append(order.Items, orderLine{Name: item.ID, Color: item.Color, Image: image, Price: product.Price, Quantity: item.Quantity})
		order.Total += product.Price * item.Quantity
	}
	id := make([]byte, 12)
	if _, err := rand.Read(id); err != nil {
		fail(w, 500, "Не удалось оформить покупку")
		return
	}
	order.ID = hex.EncodeToString(id)
	if s.orders == nil {
		s.orders = make(map[string][]purchase)
	}
	s.orders[email] = append(s.orders[email], order)
	if err := s.saveOrders(); err != nil {
		s.orders[email] = s.orders[email][:len(s.orders[email])-1]
		fail(w, 500, "Не удалось сохранить покупку")
		return
	}
	respond(w, 201, order)
}

func (s *server) listOrders(w http.ResponseWriter, r *http.Request) {
	s.mu.Lock()
	defer s.mu.Unlock()
	email, ok := s.sessionEmail(r)
	if !ok {
		fail(w, 401, "Войдите в аккаунт")
		return
	}
	orders := append([]purchase{}, s.orders[email]...)
	for left, right := 0, len(orders)-1; left < right; left, right = left+1, right-1 {
		orders[left], orders[right] = orders[right], orders[left]
	}
	respond(w, 200, orders)
}
