package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
	"time"
)

func TestOrdersAuthenticationValidationAndPersistence(t *testing.T) {
	dir := t.TempDir()
	catalog, err := parseCatalog()
	if err != nil {
		t.Fatal(err)
	}
	s := &server{
		users:      map[string]user{"a@example.com": {Email: "a@example.com"}, "b@example.com": {Email: "b@example.com"}},
		sessions:   map[string]session{"token-a": {Email: "a@example.com", Expires: time.Now().Add(time.Hour)}, "token-b": {Email: "b@example.com", Expires: time.Now().Add(time.Hour)}},
		ordersPath: filepath.Join(dir, "orders.json"), orders: map[string][]purchase{}, catalog: catalog,
	}
	call := func(handler http.HandlerFunc, body, token string) *httptest.ResponseRecorder {
		req := httptest.NewRequest("POST", "/api/orders", strings.NewReader(body))
		if token != "" {
			req.AddCookie(&http.Cookie{Name: "port_session", Value: token})
		}
		w := httptest.NewRecorder()
		handler(w, req)
		return w
	}
	valid := `{"items":[{"id":"Lofree Flow Lite84","color":"Marble with Specter Switches","quantity":2}]}`
	if got := call(s.createOrder, valid, ""); got.Code != 401 {
		t.Fatalf("unauthenticated purchase: %d", got.Code)
	}
	for _, body := range []string{
		`{"items":[]}`,
		`{"items":[{"id":"Lofree Flow Lite84","color":"wrong","quantity":1}]}`,
		`{"items":[{"id":"Lofree Flow Lite84","color":"Marble with Specter Switches","quantity":0}]}`,
		`{"items":[{"id":"Lofree Flow Lite84","color":"Marble with Specter Switches","quantity":1,"price":1}]}`,
	} {
		if got := call(s.createOrder, body, "token-a"); got.Code != 400 {
			t.Fatalf("invalid purchase: %d %s", got.Code, got.Body)
		}
	}
	created := call(s.createOrder, valid, "token-a")
	if created.Code != 201 {
		t.Fatalf("purchase: %d %s", created.Code, created.Body)
	}
	var order purchase
	if err := json.Unmarshal(created.Body.Bytes(), &order); err != nil {
		t.Fatal(err)
	}
	if order.Total != 17980 || len(order.Items) != 1 || order.Items[0].Price != 8990 || order.Items[0].Quantity != 2 {
		t.Fatalf("unexpected order: %+v", order)
	}
	data, err := os.ReadFile(s.ordersPath)
	if err != nil {
		t.Fatal(err)
	}
	var persisted map[string][]purchase
	if err = json.Unmarshal(data, &persisted); err != nil || len(persisted["a@example.com"]) != 1 {
		t.Fatalf("order not saved: %s, %v", data, err)
	}
	if got := call(s.listOrders, "", "token-b"); got.Code != 200 || strings.TrimSpace(got.Body.String()) != "[]" {
		t.Fatalf("different user's orders leaked: %d %s", got.Code, got.Body)
	}
	if got := call(s.listOrders, "", ""); got.Code != 401 {
		t.Fatalf("unauthenticated history: %d", got.Code)
	}
	s.orders = persisted
	got := call(s.listOrders, "", "token-a")
	if got.Code != 200 || !strings.Contains(got.Body.String(), order.ID) {
		t.Fatalf("saved order not in history: %d %s", got.Code, got.Body)
	}
}

func TestEmbeddedCatalogMatchesStore(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("..", "src", "catalog.json"))
	if err != nil {
		t.Fatal(err)
	}
	var storeRows, serverRows interface{}
	if err = json.Unmarshal(data, &storeRows); err != nil {
		t.Fatal(err)
	}
	if err = json.Unmarshal(catalogData, &serverRows); err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(storeRows, serverRows) {
		t.Fatal("server catalog differs from store catalog")
	}
}
