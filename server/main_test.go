package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestAccountLifecycle(t *testing.T) {
	s := &server{users: map[string]user{}, sessions: map[string]session{}, path: filepath.Join(t.TempDir(), "users.json")}
	call := func(handler http.HandlerFunc, body string, cookie *http.Cookie) *httptest.ResponseRecorder {
		r := httptest.NewRequest("POST", "/api", strings.NewReader(body))
		if cookie != nil {
			r.AddCookie(cookie)
		}
		w := httptest.NewRecorder()
		handler(w, r)
		return w
	}
	data := `{"name":"Анна","email":"Anna@example.com","password":"password123"}`
	registered := call(s.register, data, nil)
	if registered.Code != 201 {
		t.Fatalf("register: %d %s", registered.Code, registered.Body)
	}
	if call(s.register, data, nil).Code != 409 {
		t.Fatal("duplicate account accepted")
	}
	file, err := os.ReadFile(s.path)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(file), "password123") {
		t.Fatal("plaintext password stored")
	}
	var saved map[string]user
	if err = json.Unmarshal(file, &saved); err != nil || saved["anna@example.com"].PasswordHash == "" {
		t.Fatal("account missing from file")
	}
	if call(s.login, `{"email":"anna@example.com","password":"wrong-password"}`, nil).Code != 401 {
		t.Fatal("wrong password accepted")
	}
	login := call(s.login, `{"email":"anna@example.com","password":"password123"}`, nil)
	if login.Code != 200 || len(login.Result().Cookies()) == 0 {
		t.Fatal("login failed")
	}
	c := login.Result().Cookies()[0]
	if !c.HttpOnly || c.SameSite != http.SameSiteLaxMode {
		t.Fatal("cookie flags missing")
	}
	if call(s.me, "", c).Code != 200 {
		t.Fatal("session missing")
	}
	call(s.logout, "{}", c)
	if call(s.me, "", c).Code != 401 {
		t.Fatal("session survives logout")
	}
}
