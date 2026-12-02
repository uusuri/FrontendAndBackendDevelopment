import React, { useEffect, useState } from "react";
import { formatPrice } from "./productBasics.js";

async function request(path, body) {
  let response;
  try {
    response = await fetch("/api/" + path, {
      method: body ? "POST" : "GET",
      credentials: "same-origin",
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Сервер аккаунтов недоступен. Запустите Go-сервер.");
  }
  if (
    !(response.headers.get("content-type") || "").includes("application/json")
  )
    throw new Error("Сервер аккаунтов недоступен. Запустите Go-сервер.");
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error || "Не удалось выполнить запрос");
    error.status = response.status;
    throw error;
  }
  return data;
}

export default function Account({ onCart }) {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    let active = true;
    async function refresh() {
      setOrdersLoading(true);
      setOrdersError("");
      try {
        const data = await request("orders");
        if (active) setOrders(data);
      } catch (e) {
        if (active) setOrdersError(e.message);
      } finally {
        if (active) setOrdersLoading(false);
      }
    }
    refresh();
    window.addEventListener("port-orders-updated", refresh);
    return () => {
      active = false;
      window.removeEventListener("port-orders-updated", refresh);
    };
  }, [user]);
  useEffect(() => {
    request("me")
      .then(setUser)
      .catch((e) => {
        if (e.status !== 401) setError(e.message);
      })
      .finally(() => setLoading(false));
  }, []);
  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const values = {
        email: form.get("email"),
        password: form.get("password"),
      };
      if (mode === "register") values.name = form.get("name");
      setUser(await request(mode, values));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    setError("");
    setBusy(true);
    try {
      await request("logout", {});
      setUser(null);
      setMode("login");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="account-page wrap">
      <div className="account-heading">
        <h1>Личный кабинет.</h1>
        <p>
          {user
            ? "Данные вашего аккаунта."
            : "Войдите или создайте аккаунт, чтобы открыть профиль."}
        </p>
      </div>
      {loading ? (
        <p className="account-loading" role="status">
          Загрузка...
        </p>
      ) : (
        <div className="account-layout">
          <div className="account-panel">
            {user ? (
              <>
                <h2>Привет, {user.name}.</h2>
                <dl className="account-profile">
                  <div>
                    <dt>Имя</dt>
                    <dd>{user.name}</dd>
                  </div>
                  <div>
                    <dt>Электронная почта</dt>
                    <dd>{user.email}</dd>
                  </div>
                </dl>
                {error && (
                  <p className="account-error" role="alert">
                    {error}
                  </p>
                )}
                <button
                  className="account-submit"
                  disabled={busy}
                  onClick={logout}
                >
                  {busy ? "Подождите..." : "Выйти из аккаунта ↗"}
                </button>
              </>
            ) : (
              <>
                <h2>{mode === "login" ? "Вход" : "Регистрация"}</h2>
                <p className="account-description">
                  {mode === "login"
                    ? "Введите почту и пароль."
                    : "Укажите имя, почту и пароль."}
                </p>
                <form className="account-form" onSubmit={submit}>
                  {mode === "register" && (
                    <label>
                      Имя
                      <input
                        name="name"
                        autoComplete="name"
                        minLength="2"
                        maxLength="60"
                        required
                      />
                    </label>
                  )}
                  <label>
                    Электронная почта
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label>
                    Пароль
                    <input
                      name="password"
                      type="password"
                      autoComplete={
                        mode === "login" ? "current-password" : "new-password"
                      }
                      minLength="8"
                      maxLength="72"
                      required
                    />
                  </label>
                  {error && (
                    <p className="account-error" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    className="account-submit"
                    type="submit"
                    disabled={busy}
                  >
                    {busy
                      ? "Подождите..."
                      : mode === "login"
                        ? "Войти ↗"
                        : "Зарегистрироваться ↗"}
                  </button>
                </form>
                <button
                  className="account-switch"
                  onClick={() => {
                    setError("");
                    setMode(mode === "login" ? "register" : "login");
                  }}
                >
                  {mode === "login"
                    ? "Нет аккаунта? Зарегистрироваться"
                    : "Уже есть аккаунт? Войти"}
                </button>
              </>
            )}
          </div>
          <aside className="account-side">
            <h2>Покупки</h2>
            <p>Посмотрите товары в корзине или вернитесь к выбору периферии.</p>
            <button className="button" onClick={onCart}>
              Открыть корзину ↗
            </button>
            <a className="info-link" href="catalog.html">
              Перейти в каталог ↗
            </a>
          </aside>
        </div>
      )}
      {user && (
        <section className="purchase-history">
          <h2>История покупок</h2>
          {ordersLoading ? (
            <p role="status">Загрузка покупок...</p>
          ) : ordersError ? (
            <p className="account-error" role="alert">
              {ordersError}
            </p>
          ) : orders.length === 0 ? (
            <p>Покупок пока нет.</p>
          ) : (
            <div className="purchase-list">
              {orders.map((order) => (
                <article className="purchase-card" key={order.id}>
                  <div className="purchase-card-top">
                    <h3>
                      Покупка от{" "}
                      {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                    </h3>
                    <strong>{formatPrice(order.total)}</strong>
                  </div>
                  <div className="purchase-lines">
                    {order.items.map((item, index) => (
                      <div
                        className="purchase-line"
                        key={`${item.name}-${item.color}-${index}`}
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}images/catalog/${item.image}`}
                          alt=""
                          width="80"
                          height="80"
                        />
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.color}</p>
                          <p>
                            {item.quantity} шт. × {formatPrice(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
}
