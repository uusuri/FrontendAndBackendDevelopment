import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
import "./store.css";
import items from "./catalog.json";
import Account from "./Account.jsx";
import InfoPages from "./InfoPages.jsx";
import Compare from "./Compare.jsx";
import Disco from "./Disco.jsx";
import MlgHud from "./MlgHud.jsx";
import { GlassesIntro, MatrixBackground } from "./Transitions.jsx";
import { formatPrice } from "./productBasics.js";

const page = location.pathname.split("/").pop().replace(".html", "") || "index";
const image = (file) => `${import.meta.env.BASE_URL}images/catalog/${file}`;
const money = formatPrice;
const responsive = (file) =>
  `${import.meta.env.BASE_URL}images/responsive/${file}.480.webp 480w, ${import.meta.env.BASE_URL}images/responsive/${file}.960.webp 960w`;

function Header({
  count,
  onCart,
  compareCount,
  disco,
  onDisco,
  theme,
  onTheme,
  themeAnimating,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  useEffect(() => {
    const closeOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
      if (!headerRef.current?.contains(event.target)) setNavOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner wrap">
        <a className="logo" href="index.html">
          <span className="logo-mark" aria-hidden="true">
            П
          </span>
          <span>
            ПОРТ<small>ПЕРИФЕРИЯ</small>
          </span>
        </a>
        <nav
          id="main-navigation"
          className={`main-nav${navOpen ? " main-nav--open" : ""}`}
          aria-label="Главное меню"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setNavOpen(false);
              setMenuOpen(false);
            }
          }}
        >
          <div
            className="catalog-nav"
            ref={menuRef}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setMenuOpen(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setMenuOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMenuOpen(false);
                event.currentTarget.querySelector("button").focus();
              }
            }}
          >
            <button
              type="button"
              className="catalog-nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="catalog-dropdown"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Каталог
            </button>
            <div
              className="catalog-dropdown"
              id="catalog-dropdown"
              hidden={!menuOpen}
            >
              <a href="catalog.html">Весь каталог</a>
              <a href="catalog.html?category=Клавиатуры">Клавиатуры</a>
              <a href="catalog.html?category=Мыши">Мыши</a>
            </div>
          </div>
          <a href="compare.html">
            Сравнение{compareCount > 0 ? ` (${compareCount})` : ""}
          </a>
          <a className="mobile-account-link" href="account.html">
            Кабинет
          </a>
          <a href="guide.html">Как выбрать</a>
          <a href="about.html">О магазине</a>
          <a href="contacts.html">Контакты</a>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => {
              setNavOpen(false);
              onTheme();
            }}
            disabled={themeAnimating}
          >
            {theme === "dark" ? "Светлая тема" : "Тёмная тема"}
          </button>
          <button
            type="button"
            className="disco-toggle"
            aria-pressed={disco}
            onClick={() => {
              setNavOpen(false);
              onDisco();
            }}
          >
            Дискотека
          </button>
        </nav>
        <div className="header-actions">
          <a className="account-open" href="account.html">
            Кабинет ↗
          </a>
          <button className="cart-trigger" onClick={onCart}>
            Корзина <span>{count}</span>
          </button>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={navOpen}
            aria-controls="main-navigation"
            onClick={() => setNavOpen((open) => !open)}
          >
            {navOpen ? "Закрыть" : "Меню"}
          </button>
        </div>
      </div>
    </header>
  );
}
function Card({ p, i, onAdd, selected, onCompare }) {
  const [color, setColor] = useState(0);
  const Heading = page === "index" ? "h3" : "h2";
  return (
    <article className="product">
      <a
        className="product-art"
        href={`product.html#${i}`}
        aria-label={`Подробнее: ${p[0]}`}
      >
        <img
          src={image(p[5][color][1])}
          srcSet={responsive(p[5][color][1])}
          sizes="(max-width: 600px) 48vw, (max-width: 1000px) 48vw, 32vw"
          alt={`${p[0]}, ${p[5][color][0]}`}
          width="640"
          height="640"
          loading="lazy"
          decoding="async"
        />
        <span className="art-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
      <div className="product-info">
        <div className="meta">
          {p[1]} <span>{p[0].startsWith("Lofree") ? "Lofree" : "WLmouse"}</span>
        </div>
        <Heading>
          <a href={`product.html#${i}`}>{p[0]}</a>
        </Heading>
        <label className="color-choice">
          Цвет
          <select
            value={color}
            onChange={(e) => setColor(Number(e.target.value))}
          >
            {p[5].map(([name], n) => (
              <option value={n} key={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {p[1] === "Клавиатуры" && (
          <button
            className="compare-toggle"
            aria-pressed={selected}
            onClick={() => onCompare(p, color)}
          >
            {selected ? "✓ В сравнении" : "+ К сравнению"}
          </button>
        )}
        <div className="product-end">
          <strong>{money(p[3])}</strong>
          <button
            onClick={() => onAdd(p, color)}
            aria-label={`Добавить в корзину ${p[0]}`}
          >
            В корзину <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="footer-logo" href="index.html">
              ПОРТ<span>.</span>
            </a>
          </div>
          <div>
            <h2>Навигация</h2>
            <a href="index.html">Главная</a>
            <a href="catalog.html">Каталог</a>
            <a href="guide.html">Как выбрать</a>
            <a href="about.html">О нас</a>
          </div>
          <div>
            <h2>Каталог</h2>
            <a href="catalog.html?category=Клавиатуры">Клавиатуры</a>
            <a href="catalog.html?category=Мыши">Мыши</a>
          </div>
          <div>
            <h2>Контакты</h2>
            <a href="tel:+79000000000">+7 (900) 000-00-00</a>
            <span>Ежедневно, 10:00–20:00</span>
            <a href="mailto:info@example.com">info@example.com</a>
            <span>Москва</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ПОРТ</span>
          <a href="#top">Наверх ↑</a>
        </div>
      </div>
    </footer>
  );
}
function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("port-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [themeAnimating, setThemeAnimating] = useState(false);
  const [discoIntro, setDiscoIntro] = useState(false);
  useLayoutEffect(() => {
    document.body.classList.toggle("dark-theme", theme === "dark");
    try {
      localStorage.setItem("port-theme", theme);
    } catch {}
  }, [theme]);
  function toggleTheme() {
    if (themeAnimating) return;
    const next = theme === "dark" ? "light" : "dark";
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(next);
      return;
    }
    setThemeAnimating(true);
    document.documentElement.classList.add("matrix-wiping");
    const transition = document.startViewTransition(() =>
      flushSync(() => setTheme(next)),
    );
    transition.finished.finally(() => {
      document.documentElement.classList.remove("matrix-wiping");
      setThemeAnimating(false);
    });
  }
  const [disco, setDisco] = useState(() => {
    try {
      return sessionStorage.getItem("port-disco") === "on";
    } catch {
      return false;
    }
  });
  const [game, setGame] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("port-mlg-state"));
      return saved && Number.isFinite(saved.score)
        ? { score: Math.max(0, saved.score), combo: 0, lastHit: 0 }
        : { score: 0, combo: 0, lastHit: 0 };
    } catch {
      return { score: 0, combo: 0, lastHit: 0 };
    }
  });
  const gameRef = useRef(game);
  const [shot, setShot] = useState(null);
  const shotId = useRef(0);
  useEffect(() => {
    if (!disco) return;
    try {
      sessionStorage.setItem("port-mlg-state", JSON.stringify(game));
    } catch {}
  }, [disco, game]);
  useEffect(() => {
    if (!disco || !game.combo) return;
    const timer = setTimeout(
      () => {
        setGame((previous) => {
          const next = { ...previous, combo: 0 };
          gameRef.current = next;
          return next;
        });
      },
      Math.max(0, 1800 - (Date.now() - game.lastHit)),
    );
    return () => clearTimeout(timer);
  }, [disco, game.lastHit, game.combo]);
  useEffect(() => {
    if (!shot) return;
    const timer = setTimeout(() => setShot(null), 550);
    return () => clearTimeout(timer);
  }, [shot]);
  useEffect(() => {
    if (!disco) return;
    function shoot(event) {
      if (
        !(event.target instanceof Element) ||
        event.target.closest(".mlg-hud")
      )
        return;
      const target =
        event.target.closest("button, a, input, select, textarea, label") ||
        event.target;
      if (
        target === document.body ||
        target === document.documentElement ||
        target.tagName === "MAIN"
      )
        return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const now = Date.now();
      const combo =
        now - gameRef.current.lastHit <= 1800
          ? Math.min(gameRef.current.combo + 1, 10)
          : 1;
      const points = combo * 100;
      const next = {
        score: gameRef.current.score + points,
        combo,
        lastHit: now,
      };
      gameRef.current = next;
      setGame(next);
      const rect = target.getBoundingClientRect();
      setShot({
        id: ++shotId.current,
        x: event.detail === 0 ? rect.left + rect.width / 2 : event.clientX,
        y: event.detail === 0 ? rect.top + rect.height / 2 : event.clientY,
        points,
      });
      target.setAttribute("data-mlg-shot", "");
    }
    function preventSelectOpening(event) {
      if (event.target instanceof Element && event.target.closest("select")) {
        event.preventDefault();
      }
    }
    function handleGameKeys(event) {
      if (event.key === "Escape") toggleDisco();
      if (
        event.target instanceof HTMLSelectElement &&
        ["Enter", " ", "ArrowUp", "ArrowDown"].includes(event.key)
      ) {
        event.preventDefault();
        event.target.click();
      }
    }
    document.addEventListener("pointerdown", preventSelectOpening, true);
    document.addEventListener("click", shoot, true);
    document.addEventListener("keydown", handleGameKeys);
    return () => {
      document.removeEventListener("pointerdown", preventSelectOpening, true);
      document.removeEventListener("click", shoot, true);
      document.removeEventListener("keydown", handleGameKeys);
    };
  }, [disco]);
  useEffect(() => {
    if (!discoIntro) return;
    const timer = setTimeout(() => {
      setDisco(true);
      setDiscoIntro(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [discoIntro]);
  function toggleDisco() {
    if (disco || discoIntro) {
      setDisco(false);
      setDiscoIntro(false);
      const reset = { score: 0, combo: 0, lastHit: 0 };
      gameRef.current = reset;
      setGame(reset);
      setShot(null);
      try {
        sessionStorage.removeItem("port-mlg-state");
      } catch {}
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setDisco(true);
    else setDiscoIntro(true);
  }
  useEffect(() => {
    document.body.classList.toggle("disco-mode", disco);
    try {
      sessionStorage.setItem("port-disco", disco ? "on" : "off");
    } catch {}
    return () => document.body.classList.remove("disco-mode");
  }, [disco]);
  const [category, setCategory] = useState(
    () => new URLSearchParams(location.search).get("category") || "Все",
  );
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("port-compare"));
      return Array.isArray(saved)
        ? saved
            .filter(
              (x) =>
                x && items.some((p) => p[0] === x.id && p[1] === "Клавиатуры"),
            )
            .slice(0, 4)
        : [];
    } catch {
      return [];
    }
  });
  const [compareMessage, setCompareMessage] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem("port-compare", JSON.stringify(selection));
    } catch {}
  }, [selection]);
  useEffect(() => {
    if (!compareMessage) return;
    const timer = setTimeout(() => setCompareMessage(""), 3500);
    return () => clearTimeout(timer);
  }, [compareMessage]);
  function toggleCompare(p, variant) {
    if (selection.some((x) => x.id === p[0])) {
      setSelection(selection.filter((x) => x.id !== p[0]));
      return;
    }
    if (selection.length >= 4) {
      setCompareMessage("Можно сравнить до четырёх клавиатур.");
      return;
    }
    setSelection([...selection, { id: p[0], variant }]);
    setCompareMessage("Добавлено к сравнению");
  }
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTextRef = useRef(null);
  useEffect(() => {
    if (toast && toastTextRef.current)
      toastTextRef.current.textContent = `${toast.name} · ${toast.color}`;
  }, [toast]);
  const [detailColor, setDetailColor] = useState(0);
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("port-cart"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [purchaseBusy, setPurchaseBusy] = useState(false);
  const [purchaseError, setPurchaseError] = useState("");
  const [purchaseSaved, setPurchaseSaved] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    const handle = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);
  useEffect(() => {
    if (!cartOpen) return;
    const dialog = document.querySelector('.order-modal[role="dialog"]');
    if (!dialog) return;
    const previous = document.activeElement;
    const controls = () => [
      ...dialog.querySelectorAll(
        "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled])",
      ),
    ];
    controls()[0]?.focus();
    const keepFocus = (event) => {
      if (event.key !== "Tab") return;
      const available = controls();
      if (!available.length) return;
      const first = available[0],
        last = available[available.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", keepFocus);
    return () => {
      document.removeEventListener("keydown", keepFocus);
      if (previous?.isConnected) previous.focus();
    };
  }, [cartOpen]);
  const visible = items
    .map((p, i) => ({ p, i }))
    .filter(
      ({ p }) =>
        (category === "Все" || category === p[1]) &&
        `${p[0]} ${p[1]}`.toLowerCase().includes(query.toLowerCase().trim()),
    );
  const item = items[Number(location.hash.slice(1))] || items[0];
  const count = cart.reduce((n, x) => n + x.qty, 0);
  const total = (lines) =>
    lines.reduce(
      (sum, x) => sum + Number(x.price.replace(/\s/g, "")) * x.qty,
      0,
    );
  function changeCart(next) {
    setCart(next);
    try {
      localStorage.setItem("port-cart", JSON.stringify(next));
    } catch {}
  }
  async function buyCart() {
    setPurchaseBusy(true);
    setPurchaseError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((x) => ({
            id: x.id,
            color: x.color,
            quantity: x.qty,
          })),
        }),
      });
      const data = (response.headers.get("content-type") || "").includes(
        "application/json",
      )
        ? await response.json()
        : {};
      if (!response.ok)
        throw new Error(
          data.error ||
            "Не удалось оформить покупку. Проверьте подключение к серверу.",
        );
      changeCart([]);
      setPurchaseSaved(true);
      window.dispatchEvent(new Event("port-orders-updated"));
    } catch (error) {
      setPurchaseError(
        error.message === "Failed to fetch"
          ? "Не удалось подключиться к серверу."
          : error.message,
      );
    } finally {
      setPurchaseBusy(false);
    }
  }
  function add(p, color) {
    setCompareMessage("");
    setPurchaseSaved(false);
    const variant = p[5][color];
    const next = cart.map((x) => ({ ...x }));
    const existing = next.find((x) => x.id === p[0] && x.color === variant[0]);
    if (existing) existing.qty++;
    else
      next.push({
        id: p[0],
        color: variant[0],
        image: variant[1],
        price: p[3],
        qty: 1,
      });
    changeCart(next);
    setToast({ name: p[0], color: variant[0] });
  }
  return (
    <>
      <Header
        count={count}
        compareCount={selection.length}
        disco={disco || discoIntro}
        onDisco={toggleDisco}
        theme={theme}
        onTheme={toggleTheme}
        themeAnimating={themeAnimating}
        onCart={() => setCartOpen(true)}
      />
      {discoIntro && <GlassesIntro />}
      {disco && <Disco />}
      {theme === "dark" && <MatrixBackground />}
      {disco && <MlgHud game={game} shot={shot} onExit={toggleDisco} />}
      <main id="top">
        {page === "index" ? (
          <>
            <section className="hero wrap">
              <div className="hero-copy">
                <h1>
                  Клавиатуры
                  <br />
                  <em>и мыши.</em>
                </h1>
                <div className="hero-actions">
                  <a className="button" href="catalog.html">
                    Смотреть каталог <span>↗</span>
                  </a>
                  <a className="text-link" href="guide.html">
                    Как выбрать <span>↗</span>
                  </a>
                </div>
              </div>
              <a className="hero-image" href="product.html#0">
                <img
                  src={image(items[0][5][0][1])}
                  srcSet={responsive(items[0][5][0][1])}
                  sizes="(max-width: 600px) 100vw, 60vw"
                  alt={items[0][0]}
                  width="960"
                  height="960"
                  fetchPriority="high"
                />
                <span className="hero-image-label">
                  <strong>{items[0][0]}</strong>
                  <span>Смотреть модель ↗</span>
                </span>
              </a>
            </section>
            <section className="section wrap" id="popular">
              <div className="section-heading">
                <div>
                  <h2>Популярные товары.</h2>
                </div>
                <a className="text-link" href="catalog.html">
                  Все товары ↗
                </a>
              </div>
              <div className="grid">
                {items.slice(0, 3).map((p, i) => (
                  <Card
                    key={p[0]}
                    p={p}
                    i={i}
                    onAdd={add}
                    selected={selection.some((x) => x.id === p[0])}
                    onCompare={toggleCompare}
                  />
                ))}
              </div>
            </section>
            <section className="category-section">
              <div className="wrap">
                <div className="section-heading">
                  <div>
                    <h2>Категории.</h2>
                  </div>
                </div>
                <div className="category-list">
                  <a href="catalog.html?category=Клавиатуры">
                    <span>01</span>
                    <strong>Клавиатуры</strong>
                    <span>Смотреть ↗</span>
                  </a>
                  <a href="catalog.html?category=Мыши">
                    <span>02</span>
                    <strong>Мыши</strong>
                    <span>Смотреть ↗</span>
                  </a>
                </div>
              </div>
            </section>
          </>
        ) : page === "catalog" || page === "category" ? (
          <section className="wrap section catalog-page">
            <div className="breadcrumb">
              <a href="index.html">Главная</a> / Каталог
            </div>
            <div className="section-heading">
              <div>
                <h1>Каталог.</h1>
                <p>Клавиатуры и мыши для вашего рабочего места.</p>
              </div>
              <span className="catalog-count">Товаров: {visible.length}</span>
            </div>
            <div className="controls">
              <div className="filters" aria-label="Категория">
                {["Все", "Клавиатуры", "Мыши"].map((c) => (
                  <button
                    key={c}
                    aria-pressed={c === category}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label>
                Поиск по каталогу
                <input
                  type="search"
                  placeholder="Название модели"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            </div>
            <div className="grid">
              {visible.map(({ p, i }) => (
                <Card
                  key={p[0]}
                  p={p}
                  i={i}
                  onAdd={add}
                  selected={selection.some((x) => x.id === p[0])}
                  onCompare={toggleCompare}
                />
              ))}
            </div>
            {!visible.length && (
              <div className="empty-state">
                <h2>Ничего не найдено.</h2>
                <p>Попробуйте другое название или категорию.</p>
                <button
                  className="text-link"
                  onClick={() => {
                    setQuery("");
                    setCategory("Все");
                  }}
                >
                  Показать все товары ↗
                </button>
              </div>
            )}
          </section>
        ) : page === "product" ? (
          <section className="wrap section">
            <div className="breadcrumb">
              <a href="catalog.html">Каталог</a> / {item[0]}
            </div>
            <div className="detail">
              <div className="detail-photo">
                <img
                  src={image(item[5][detailColor][1])}
                  srcSet={responsive(item[5][detailColor][1])}
                  sizes="(max-width: 600px) 100vw, 55vw"
                  alt={`${item[0]}, ${item[5][detailColor][0]}`}
                  width="960"
                  height="960"
                />
              </div>
              <div className="detail-info">
                <span className="eyebrow">{item[1]} / ПОРТ</span>
                <h1>{item[0]}</h1>
                <p>{item[2]}</p>
                <label className="color-choice">
                  Цвет
                  <select
                    value={detailColor}
                    onChange={(e) => setDetailColor(Number(e.target.value))}
                  >
                    {item[5].map(([name], n) => (
                      <option value={n} key={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="specifications-wrap">
                  <table className="specifications">
                    <caption>Информация о товаре</caption>
                    <tbody>
                      <tr>
                        <th scope="row">Бренд</th>
                        <td>
                          {item[0].startsWith("Lofree") ? "Lofree" : "WLmouse"}
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Категория</th>
                        <td>{item[1]}</td>
                      </tr>
                      <tr>
                        <th scope="row">Вариант</th>
                        <td>{item[5][detailColor][0]}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {item[1] === "Клавиатуры" && (
                  <button
                    className="compare-toggle"
                    aria-pressed={selection.some((x) => x.id === item[0])}
                    onClick={() => toggleCompare(item, detailColor)}
                  >
                    {selection.some((x) => x.id === item[0])
                      ? "✓ В сравнении"
                      : "+ К сравнению"}
                  </button>
                )}
                <div className="detail-price">{money(item[3])}</div>
                <button
                  className="button"
                  onClick={() => add(item, detailColor)}
                >
                  Добавить в корзину <span>↗</span>
                </button>
              </div>
            </div>
          </section>
        ) : page === "compare" ? (
          <Compare
            items={items}
            selection={selection}
            setSelection={setSelection}
            onAdd={add}
          />
        ) : page === "account" ? (
          <Account onCart={() => setCartOpen(true)} />
        ) : page === "guide" || page === "contacts" || page === "about" ? (
          <InfoPages page={page} />
        ) : (
          <section className="wrap section text-page">
            <h1>Корзина.</h1>
            <p className="intro">
              Выберите товары и оформите покупку в корзине.
            </p>
            <button className="button" onClick={() => setCartOpen(true)}>
              Открыть корзину ↗
            </button>
          </section>
        )}
      </main>
      <Footer />
      {cartOpen && (
        <div
          className="overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div
            className="order-modal cart-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <div className="modal-top">
              <span>Корзина</span>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Закрыть корзину"
              >
                ×
              </button>
            </div>
            <h2 id="cart-title">Корзина.</h2>
            {cart.length === 0 ? (
              <div className="empty-cart">
                {purchaseSaved ? (
                  <>
                    <p role="status">Покупка сохранена в истории.</p>
                    <a className="text-link" href="account.html">
                      История покупок ↗
                    </a>
                  </>
                ) : (
                  <p>Пока здесь пусто. Добавьте товары из каталога.</p>
                )}
                <a className="text-link" href="catalog.html">
                  Перейти в каталог ↗
                </a>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((x) => (
                    <div className="cart-line" key={x.id + x.color}>
                      <img src={image(x.image)} alt="" width="80" height="80" />
                      <div>
                        <b>{x.id}</b>
                        <small>
                          {x.color} · {money(x.price)}
                        </small>
                        <div className="quantity">
                          <button
                            aria-label={`Уменьшить количество ${x.id}`}
                            disabled={purchaseBusy}
                            onClick={() =>
                              changeCart(
                                cart
                                  .map((v) =>
                                    v === x ? { ...v, qty: v.qty - 1 } : v,
                                  )
                                  .filter((v) => v.qty > 0),
                              )
                            }
                          >
                            −
                          </button>
                          <span>{x.qty}</span>
                          <button
                            aria-label={`Увеличить количество ${x.id}`}
                            disabled={purchaseBusy}
                            onClick={() =>
                              changeCart(
                                cart.map((v) =>
                                  v === x ? { ...v, qty: v.qty + 1 } : v,
                                ),
                              )
                            }
                          >
                            +
                          </button>
                          <button
                            className="remove"
                            disabled={purchaseBusy}
                            onClick={() =>
                              changeCart(cart.filter((v) => v !== x))
                            }
                          >
                            Удалить
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="cart-total">
                  <span>Итого</span>
                  <strong>{money(total(cart))}</strong>
                </p>
                {purchaseError && (
                  <p className="account-error" role="alert">
                    {purchaseError} <a href="account.html">Личный кабинет</a>
                  </p>
                )}
                <button
                  className="button wide"
                  onClick={buyCart}
                  disabled={purchaseBusy}
                >
                  {purchaseBusy ? "Оформляем..." : "Оформить покупку ↗"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
      {compareMessage && (
        <div className="compare-toast" role="status">
          {compareMessage} <a href="compare.html">Сравнить ↗</a>
        </div>
      )}
      {toast && (
        <div className="cart-toast" role="status">
          <span className="cart-toast__icon" aria-hidden="true">
            ✓
          </span>
          <div>
            <strong>Добавлено в корзину</strong>
            <span ref={toastTextRef}></span>
          </div>
          <button
            onClick={() => setToast(null)}
            aria-label="Закрыть уведомление"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
export default function Store() {
  return (
    <Theme theme={neutralTheme}>
      <App />
    </Theme>
  );
}
