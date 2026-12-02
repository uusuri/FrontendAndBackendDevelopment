import React, { useState } from "react";
import {
  getKeyboardInfo,
  getSwitchName,
  keyboardSpecs,
} from "./keyboardSpecs.js";
import { formatPrice } from "./productBasics.js";
import ForceChart from "./ForceChart.jsx";

const productImage = (file) =>
  `${import.meta.env.BASE_URL}images/responsive/${file}.480.webp`;

export default function Compare({ items, selection, setSelection, onAdd }) {
  const [choice, setChoice] = useState("");
  const [message, setMessage] = useState("");
  const keyboards = items.filter(
    (p) => p[1] === "Клавиатуры" && keyboardSpecs[p[0]],
  );
  const selected = selection
    .map((entry) => ({ entry, item: keyboards.find((p) => p[0] === entry.id) }))
    .filter((x) => x.item);
  function change(id, patch) {
    setSelection((current) =>
      current.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    );
  }
  function remove(id) {
    setSelection((current) => current.filter((x) => x.id !== id));
    setMessage("");
  }
  function addChoice() {
    if (!choice) {
      setMessage("Выберите клавиатуру.");
      return;
    }
    if (selected.some((x) => x.item[0] === choice)) {
      setMessage("Эта клавиатура уже добавлена.");
      return;
    }
    if (selected.length >= 4) {
      setMessage("Можно сравнить до четырёх клавиатур.");
      return;
    }
    setSelection((current) => [...current, { id: choice, variant: 0 }]);
    setChoice("");
    setMessage("");
  }
  return (
    <section className="wrap compare-page">
      <div className="compare-heading">
        <div>
          <h1>Сравнение.</h1>
          <p>Сопоставьте материалы, переключатели и их характеристики.</p>
        </div>
        {selected.length > 0 && (
          <button
            className="compare-clear"
            onClick={() => {
              setSelection([]);
              setMessage("");
            }}
          >
            Очистить список
          </button>
        )}
      </div>
      <div className="compare-picker">
        <label>
          Добавить клавиатуру
          <select
            value={choice}
            onChange={(e) => {
              setChoice(e.target.value);
              setMessage("");
            }}
          >
            <option value="">Выберите модель</option>
            {keyboards.map((p) => (
              <option
                key={p[0]}
                value={p[0]}
                disabled={selected.some((x) => x.item[0] === p[0])}
              >
                {p[0]}
              </option>
            ))}
          </select>
        </label>
        <button
          className="button"
          onClick={addChoice}
          disabled={selected.length >= 4}
        >
          Добавить к сравнению
        </button>
        <span>{selected.length} из 4</span>
      </div>
      {message && (
        <p className="compare-message" role="status">
          {message}
        </p>
      )}
      {selected.length === 0 ? (
        <div className="compare-empty">
          <h2>Пока ничего не выбрано.</h2>
          <p>Добавьте клавиатуры здесь или отметьте их в каталоге.</p>
          <a className="button" href="catalog.html?category=Клавиатуры">
            Выбрать в каталоге ↗
          </a>
        </div>
      ) : (
        <div className="compare-grid">
          {selected.map(({ item: p, entry }) => {
            const storedVariant = Number(entry.variant);
            const variant = Number.isInteger(storedVariant)
              ? Math.min(Math.max(storedVariant, 0), p[5].length - 1)
              : 0;
            const selectedColor = p[5][variant];
            const info = getKeyboardInfo(
              p[0],
              selectedColor[0],
              entry.switchId,
            );
            const sw = info.currentSwitch;
            const productIndex = items.findIndex((x) => x[0] === p[0]);
            const rows = [
              ["Формат", info.layout],
              ["Корпус", info.body],
              ["Кейкапы", info.keycaps],
              ["Свитч", sw?.name || "Выберите переключатель"],
              ["Тип", sw?.type || "Зависит от переключателя"],
              ["Усилие", sw?.force || "Зависит от переключателя"],
              [
                "Точка срабатывания",
                sw?.actuation || "Зависит от переключателя",
              ],
              ["Полный ход", sw?.travel || "Зависит от переключателя"],
            ];
            return (
              <article className="compare-card" key={p[0]}>
                <div className="compare-card-head">
                  <a href={`product.html#${productIndex}`}>
                    <img
                      src={productImage(selectedColor[1])}
                      alt={`${p[0]}, ${selectedColor[0]}`}
                      width="480"
                      height="480"
                    />
                  </a>
                  <button
                    className="compare-remove"
                    onClick={() => remove(p[0])}
                    aria-label={`Убрать из сравнения ${p[0]}`}
                  >
                    ×
                  </button>
                </div>
                <div className="compare-card-body">
                  <h2>
                    <a href={`product.html#${productIndex}`}>{p[0]}</a>
                  </h2>
                  <strong className="compare-price">{formatPrice(p[3])}</strong>
                  <label className="compare-field">
                    Вариант
                    <select
                      value={variant}
                      onChange={(e) =>
                        change(p[0], { variant: Number(e.target.value) })
                      }
                    >
                      {p[5].map(([name], i) => (
                        <option value={i} key={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  {info.choices && (
                    <label className="compare-field">
                      Переключатель для сравнения
                      <select
                        value={entry.switchId || info.switchId}
                        onChange={(e) =>
                          change(p[0], { switchId: e.target.value })
                        }
                      >
                        {info.choices.map((id) => (
                          <option value={id} key={id}>
                            {getSwitchName(id)}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <dl className="compare-specs">
                    {rows.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    className="button compare-cart"
                    onClick={() => onAdd(p, variant)}
                  >
                    В корзину ↗
                  </button>
                </div>
                <div className="compare-graph">
                  <h3>Примерный график нажатия</h3>
                  <ForceChart
                    switchId={info.switchId}
                    name={sw?.name || p[0]}
                  />
                  {info.choices && (
                    <p>Комплектация по свитчу зависит от варианта модели.</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
      {selected.length > 0 && (
        <p className="compare-footnote">
          Гс — грамм-сила. Для магнитных переключателей указано начальное
          усилие: точка срабатывания регулируется.
        </p>
      )}
    </section>
  );
}
