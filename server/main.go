package main

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"

	"golang.org/x/crypto/bcrypt"
)

type user struct {
	Name         string `json:"name"`
	Email        string `json:"email"`
	PasswordHash string `json:"passwordHash"`
}
type credentials struct {
	Name     string `json:"name"`
	Email    string `json:"email"`
	Password string `json:"password"`
}
type session struct {
	Email   string
	Expires time.Time
}
type server struct {
	mu         sync.Mutex
	users      map[string]user
	sessions   map[string]session
	path       string
	ordersPath string
	orders     map[string][]purchase
	catalog    map[string]catalogProduct
}

var emailPattern = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)

func respond(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}
func fail(w http.ResponseWriter, status int, message string) {
	respond(w, status, map[string]string{"error": message})
}
func decode(w http.ResponseWriter, r *http.Request, v any) bool {
	r.Body = http.MaxBytesReader(w, r.Body, 4096)
	d := json.NewDecoder(r.Body)
	d.DisallowUnknownFields()
	if d.Decode(v) != nil {
		fail(w, 400, "Проверьте введённые данные")
		return false
	}
	return true
}
func (s *server) save() error {
	data, err := json.MarshalIndent(s.users, "", "  ")
	if err != nil {
		return err
	}
	if err = os.MkdirAll(filepath.Dir(s.path), 0700); err != nil {
		return err
	}
	f, err := os.CreateTemp(filepath.Dir(s.path), "users-*.tmp")
	if err != nil {
		return err
	}
	name := f.Name()
	defer os.Remove(name)
	if err = f.Chmod(0600); err != nil {
		f.Close()
		return err
	}
	if _, err = f.Write(data); err != nil {
		f.Close()
		return err
	}
	if err = f.Close(); err != nil {
		return err
	}
	return os.Rename(name, s.path)
}
func (s *server) cookie(w http.ResponseWriter, r *http.Request, email string) error {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return err
	}
	token := hex.EncodeToString(b)
	s.sessions[token] = session{email, time.Now().Add(24 * time.Hour)}
	http.SetCookie(w, &http.Cookie{Name: "port_session", Value: token, Path: "/", HttpOnly: true, Secure: r.TLS != nil, SameSite: http.SameSiteLaxMode, MaxAge: 86400})
	return nil
}
func (s *server) register(w http.ResponseWriter, r *http.Request) {
	var c credentials
	if !decode(w, r, &c) {
		return
	}
	c.Name = strings.TrimSpace(c.Name)
	c.Email = strings.ToLower(strings.TrimSpace(c.Email))
	if len([]rune(c.Name)) < 2 || len([]rune(c.Name)) > 60 || len(c.Email) > 254 || !emailPattern.MatchString(c.Email) || len(c.Password) < 8 || len(c.Password) > 72 {
		fail(w, 400, "Имя — от 2 символов, пароль — от 8 символов; проверьте почту")
		return
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(c.Password), bcrypt.DefaultCost)
	if err != nil {
		fail(w, 500, "Не удалось создать аккаунт")
		return
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.users[c.Email]; ok {
		fail(w, 409, "Аккаунт с такой почтой уже существует")
		return
	}
	u := user{c.Name, c.Email, string(hash)}
	s.users[c.Email] = u
	if err = s.save(); err != nil {
		delete(s.users, c.Email)
		fail(w, 500, "Не удалось сохранить аккаунт")
		return
	}
	if err = s.cookie(w, r, c.Email); err != nil {
		fail(w, 500, "Не удалось войти")
		return
	}
	respond(w, 201, map[string]string{"name": u.Name, "email": u.Email})
}
func (s *server) login(w http.ResponseWriter, r *http.Request) {
	var c credentials
	if !decode(w, r, &c) {
		return
	}
	email := strings.ToLower(strings.TrimSpace(c.Email))
	s.mu.Lock()
	defer s.mu.Unlock()
	u, ok := s.users[email]
	if !ok || bcrypt.CompareHashAndPassword([]byte(u.PasswordHash), []byte(c.Password)) != nil {
		fail(w, 401, "Неверная почта или пароль")
		return
	}
	if err := s.cookie(w, r, email); err != nil {
		fail(w, 500, "Не удалось войти")
		return
	}
	respond(w, 200, map[string]string{"name": u.Name, "email": u.Email})
}
func (s *server) me(w http.ResponseWriter, r *http.Request) {
	c, err := r.Cookie("port_session")
	if err != nil {
		fail(w, 401, "Войдите в аккаунт")
		return
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	sess, ok := s.sessions[c.Value]
	if !ok || time.Now().After(sess.Expires) {
		delete(s.sessions, c.Value)
		fail(w, 401, "Сессия завершена")
		return
	}
	u := s.users[sess.Email]
	respond(w, 200, map[string]string{"name": u.Name, "email": u.Email})
}
func (s *server) logout(w http.ResponseWriter, r *http.Request) {
	if c, err := r.Cookie("port_session"); err == nil {
		s.mu.Lock()
		delete(s.sessions, c.Value)
		s.mu.Unlock()
	}
	http.SetCookie(w, &http.Cookie{Name: "port_session", Value: "", Path: "/", HttpOnly: true, Secure: r.TLS != nil, SameSite: http.SameSiteLaxMode, MaxAge: -1})
	respond(w, 200, map[string]bool{"ok": true})
}
func main() {
	dataDir := os.Getenv("PORT_DATA_DIR")
	if dataDir == "" {
		dataDir = "data"
	}
	catalog, err := parseCatalog()
	if err != nil {
		log.Fatal(err)
	}
	s := &server{users: map[string]user{}, sessions: map[string]session{}, path: filepath.Join(dataDir, "users.json"), ordersPath: filepath.Join(dataDir, "orders.json"), orders: map[string][]purchase{}, catalog: catalog}
	if b, err := os.ReadFile(s.ordersPath); err == nil {
		if err = json.Unmarshal(b, &s.orders); err != nil {
			log.Fatal(err)
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		log.Fatal(err)
	}
	if b, err := os.ReadFile(s.path); err == nil {
		if err = json.Unmarshal(b, &s.users); err != nil {
			log.Fatal(err)
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		log.Fatal(err)
	}
	mux := http.NewServeMux()
	mux.HandleFunc("POST /api/register", s.register)
	mux.HandleFunc("POST /api/login", s.login)
	mux.HandleFunc("GET /api/me", s.me)
	mux.HandleFunc("POST /api/logout", s.logout)
	mux.HandleFunc("POST /api/orders", s.createOrder)
	mux.HandleFunc("GET /api/orders", s.listOrders)
	mux.Handle("/", http.FileServer(http.Dir("dist")))
	addr := os.Getenv("PORT_ADDR")
	if addr == "" {
		addr = "127.0.0.1:8080"
	}
	log.Println("ПОРТ: http://" + addr)
	log.Fatal(http.ListenAndServe(addr, mux))
}
