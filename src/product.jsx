import React from "react";
export default function Page() {
  return (
    <>
      {"\n"}
      <header className={"site-header"}>
        {"\n"}
        <div className={"site-header__inner"}>
          {"\n"}
          <a className={"site-header__logo"} href={"index.html"}>
            <span className={"study-mark"} aria-hidden={"true"}>
              {"S"}
              <span>{"✦"}</span>
            </span>
            <span>
              {"Study"}
              <span className={"site-header__tagline"}>
                {"вещи для рабочего стола"}
              </span>
            </span>
          </a>
          {"\n"}
          <nav className={"site-nav"} aria-label={"Основная навигация"}>
            <ul className={"site-nav__list"}>
              <li className={"site-nav__item"}>
                <a className={"site-nav__link"} href={"index.html"}>
                  {"Главная"}
                </a>
              </li>
              {"\n"}
              <li className={"site-nav__item"}>
                <a className={"site-nav__link"} href={"catalog.html"}>
                  {"Каталог"}
                </a>
              </li>
              {"\n"}
              <li className={"site-nav__item"}>
                <a className={"site-nav__link"} href={"category.html"}>
                  {"Канцелярия"}
                </a>
              </li>
              {"\n"}
              <li className={"site-nav__item"}>
                <a className={"site-nav__link"} href={"about.html"}>
                  {"О проекте"}
                </a>
              </li>
              {"\n"}
              <li className={"site-nav__item"}>
                <a className={"site-nav__link"} href={"guide.html"}>
                  {"Как выбрать"}
                </a>
              </li>
              {"\n"}
              <li className={"site-nav__item"}>
                <a className={"site-nav__link"} href={"contacts.html"}>
                  {"Контакты"}
                </a>
              </li>
            </ul>
          </nav>
          {"\n"}
          <a
            className={"button button--secondary site-header__action"}
            href={"order.html"}
          >
            {"Оставить заявку"}
          </a>
          {"\n"}
        </div>
        {"\n"}
      </header>
      {"\n"}
      <main className={"site-main"}>
        {"\n"}
        <p
          className={"success-message"}
          id={"success-message"}
          role={"status"}
          hidden={true}
        >
          {
            "Заявка проверена. Это учебная форма: данные на сервер не отправлялись."
          }
        </p>
        {"\n"}
        <nav className={"breadcrumbs"} aria-label={"Хлебные крошки"}>
          <a className={"breadcrumbs__link"} href={"index.html"}>
            {"Главная"}
          </a>
          <span className={"breadcrumbs__current"} aria-current={"page"}>
            {"Товары"}
          </span>
        </nav>
        <section className={"page-intro"}>
          <p className={"page-intro__eyebrow"}>{"В ДЕТАЛЯХ"}</p>
          <h1 className={"page-intro__title"}>{"Знакомство с вещами"}</h1>
          <p className={"page-intro__text"}>
            {
              "Сравните размеры, материалы и назначение товаров перед оформлением учебной заявки."
            }
          </p>
        </section>
        <nav className={"product-navigation"} aria-label={"Выбор товара"}>
          <a className={"product-navigation__link"} href={"#notebook"}>
            {"Блокнот Study"}
          </a>
          <a className={"product-navigation__link"} href={"#planner"}>
            {"Планер на неделю"}
          </a>
          <a className={"product-navigation__link"} href={"#pens"}>
            {"Набор ручек Note"}
          </a>
          <a className={"product-navigation__link"} href={"#lamp"}>
            {"Настольная лампа Study"}
          </a>
          <a className={"product-navigation__link"} href={"#light-bar"}>
            {"Светильник Line"}
          </a>
          <a className={"product-navigation__link"} href={"#clip-light"}>
            {"Лампа Clip"}
          </a>
          <a className={"product-navigation__link"} href={"#stand"}>
            {"Подставка для ноутбука"}
          </a>
          <a className={"product-navigation__link"} href={"#organizer"}>
            {"Органайзер Desk"}
          </a>
          <a className={"product-navigation__link"} href={"#desk-mat"}>
            {"Коврик для стола"}
          </a>
        </nav>
        <article className={"product-detail"} id={"notebook"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/notebook.svg"}
                  alt={"Блокнот Study — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/notebook-open.svg"}
                  alt={"Блокнот Study в раскрытом виде"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Разворот блокнота"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a className={"product-detail__category"} href={"category.html"}>
                {"Канцелярия"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-001"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Блокнот Study"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {"Блокнот в твёрдой обложке для конспектов и планов."}
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"1 000 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Блокнот Study"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Блокнот Study"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Формат"}</th>
                <td>{"А5"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Количество листов"}</th>
                <td>{"120"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Разметка"}</th>
                <td>{"В клетку"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Обложка"}</th>
                <td>{"Твёрдая"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Размер"}</th>
                <td>{"148 × 210 мм"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Плотность бумаги"}</th>
                <td>{"80 г/м²"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Подходит для конспектов, схем и ежедневных записей. Клетка помогает выравнивать формулы и небольшие таблицы."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>{"Блокнот А5 — 1 шт."}</p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Храните блокнот в сухом месте. Обложку можно протирать мягкой сухой тканью."
                }
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"lamp"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/lamp.svg"}
                  alt={"Настольная лампа Study — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a
                className={"product-detail__category"}
                href={"catalog.html#lighting"}
              >
                {"Освещение"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-004"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>
                {"Настольная лампа Study"}
              </h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {"Компактная лампа с поворотным плафоном для рабочего стола."}
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"1 500 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Настольная лампа Study"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Настольная лампа Study"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Материал"}</th>
                <td>{"Металл"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Высота"}</th>
                <td>{"35 см"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цоколь"}</th>
                <td>{"E27"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Питание"}</th>
                <td>{"220 В"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Выключатель"}</th>
                <td>{"На проводе"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цвет корпуса"}</th>
                <td>{"Синий"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Установите лампу сбоку от рабочей руки, чтобы её тень не закрывала записи. Направьте плафон на стол."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>
                {"Лампа — 1 шт. Лампочка приобретается отдельно."}
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Перед очисткой отключите лампу от розетки. Протирайте корпус сухой тканью."
                }
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"stand"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/stand.svg"}
                  alt={"Подставка для ноутбука — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a
                className={"product-detail__category"}
                href={"catalog.html#organization"}
              >
                {"Организация стола"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-007"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>
                {"Подставка для ноутбука"}
              </h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {"Подставка с наклоном для удобного размещения ноутбука."}
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"2 000 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Подставка для ноутбука"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Подставка для ноутбука"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Материал"}</th>
                <td>{"Алюминий"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Диагональ ноутбука"}</th>
                <td>{"До 15,6 дюйма"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Угол наклона"}</th>
                <td>{"15°"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Максимальная нагрузка"}</th>
                <td>{"5 кг"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Опоры"}</th>
                <td>{"Силиконовые накладки"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цвет"}</th>
                <td>{"Серебристый"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Поставьте подставку на ровную поверхность. При длительной работе удобно использовать отдельную клавиатуру."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>{"Подставка — 1 шт."}</p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {"Протирайте мягкой тканью. Не превышайте указанную нагрузку."}
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"planner"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/planner.svg"}
                  alt={"Планер на неделю — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a className={"product-detail__category"} href={"category.html"}>
                {"Канцелярия"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-002"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Планер на неделю"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {
                  "Настольный планер помогает собрать учебные и личные задачи на одном листе."
                }
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"650 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Планер на неделю"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Планер на неделю"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Формат"}</th>
                <td>{"А4"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Количество листов"}</th>
                <td>{"52"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Разметка"}</th>
                <td>{"Неделя на листе"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Датировка"}</th>
                <td>{"Без дат"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Плотность бумаги"}</th>
                <td>{"90 г/м²"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Крепление"}</th>
                <td>{"Клеевой блок"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Выделите главное дело недели и распределите остальные задачи по дням. Начать можно в любой месяц."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>
                {"Планер на картонной основе — 1 шт."}
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {"Не сгибайте картонную основу. Держите бумагу вдали от влаги."}
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"pens"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/pens.svg"}
                  alt={"Набор ручек Note — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a className={"product-detail__category"} href={"category.html"}>
                {"Канцелярия"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-003"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Набор ручек Note"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {
                  "Набор гелевых ручек для конспектов и работы с бумажным планером."
                }
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"390 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Набор ручек Note"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Набор ручек Note"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Количество"}</th>
                <td>{"3 шт."}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Тип чернил"}</th>
                <td>{"Гелевые"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Толщина линии"}</th>
                <td>{"0,5 мм"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цвета"}</th>
                <td>{"Синий, чёрный, красный"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Корпус"}</th>
                <td>{"Пластик"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Закрывание"}</th>
                <td>{"Колпачок"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Используйте основной цвет для текста, а дополнительный — для заголовков и замечаний."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>
                {"Гелевые ручки — 3 шт."}
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {"Закрывайте колпачок после работы, чтобы чернила не высыхали."}
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"light-bar"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/light-bar.svg"}
                  alt={"Светильник Line — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a
                className={"product-detail__category"}
                href={"catalog.html#lighting"}
              >
                {"Освещение"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-005"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Светильник Line"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {
                  "Светодиодная панель на устойчивой подставке освобождает место рядом с тетрадью."
                }
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"2 400 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Светильник Line"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Светильник Line"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Источник света"}</th>
                <td>{"Встроенные LED"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Высота"}</th>
                <td>{"40 см"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Питание"}</th>
                <td>{"USB, 5 В"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Материал"}</th>
                <td>{"Алюминий и пластик"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цвет света"}</th>
                <td>{"Нейтральный"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Управление"}</th>
                <td>{"Кнопка на основании"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Разместите панель над зоной записей. Поворачивайте световую часть так, чтобы источник не попадал прямо в глаза."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>
                {"Светильник — 1 шт., USB-кабель — 1 шт."}
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Отключайте кабель перед очисткой. Не допускайте попадания жидкости внутрь корпуса."
                }
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"clip-light"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/clip-light.svg"}
                  alt={"Лампа Clip — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a
                className={"product-detail__category"}
                href={"catalog.html#lighting"}
              >
                {"Освещение"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-006"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Лампа Clip"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {
                  "Небольшая лампа с гибкой ножкой для локальной подсветки книги."
                }
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"1 200 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Лампа Clip"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Лампа Clip"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Крепление"}</th>
                <td>{"Прищепка"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Длина ножки"}</th>
                <td>{"25 см"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Питание"}</th>
                <td>{"USB, 5 В"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Источник света"}</th>
                <td>{"Встроенные LED"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Материал"}</th>
                <td>{"Пластик"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Выключатель"}</th>
                <td>{"На проводе"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Закрепите лампу на устойчивом крае столешницы и направьте свет на страницу."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>
                {"Лампа со встроенным USB-кабелем — 1 шт."}
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Проверяйте надёжность крепления. Очищайте отключённую лампу сухой тканью."
                }
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"organizer"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/organizer.svg"}
                  alt={"Органайзер Desk — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a
                className={"product-detail__category"}
                href={"catalog.html#organization"}
              >
                {"Организация стола"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-008"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Органайзер Desk"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {
                  "Настольный органайзер собирает небольшие предметы в одном месте."
                }
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"890 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Органайзер Desk"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Органайзер Desk"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Материал"}</th>
                <td>{"Фанера"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Размер"}</th>
                <td>{"22 × 12 × 10 см"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Количество секций"}</th>
                <td>{"4"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цвет"}</th>
                <td>{"Натуральное дерево"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Размещение"}</th>
                <td>{"Настольное"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Сборка"}</th>
                <td>{"Не требуется"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Распределите предметы по секциям: письменные принадлежности, карточки и небольшие аксессуары."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>{"Органайзер — 1 шт."}</p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {"Удаляйте пыль сухой тканью. Не оставляйте изделие в воде."}
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        <article className={"product-detail"} id={"desk-mat"}>
          {"\n"}
          <div className={"product-detail__overview"}>
            {"\n"}
            <div className={"product-detail__gallery"}>
              <figure className={"product-detail__figure"}>
                <img
                  className={"product-detail__image"}
                  src={"images/desk-mat.svg"}
                  alt={"Коврик для стола — общий вид"}
                  width={"500"}
                  height={"360"}
                  loading={"lazy"}
                  decoding={"async"}
                />
                <figcaption className={"product-detail__caption"}>
                  {"Общий вид"}
                </figcaption>
              </figure>
            </div>
            {"\n"}
            <div className={"product-detail__summary"}>
              {"\n"}
              <a
                className={"product-detail__category"}
                href={"catalog.html#organization"}
              >
                {"Организация стола"}
              </a>
              {"\n"}
              <p className={"product-detail__sku"}>{"Артикул ST-009"}</p>
              {"\n"}
              <h2 className={"product-detail__title"}>{"Коврик для стола"}</h2>
              {"\n"}
              <p className={"product-detail__description"}>
                {"Большой настольный коврик помогает обозначить рабочую зону."}
              </p>
              {"\n"}
              <p className={"product-detail__price"}>{"1 100 руб."}</p>
              {"\n"}
              <div className={"product-detail__actions"}>
                <button
                  className={"button button--primary"}
                  type={"button"}
                  data-product={"Коврик для стола"}
                >
                  {"Оставить заявку"}
                </button>
                <a href={"order.html"}>{"Перейти к форме"}</a>
              </div>
              {"\n"}
              <p className={"product-detail__note"}>
                {"Демонстрационный товар учебного магазина."}
              </p>
              {"\n"}
            </div>
            {"\n"}
          </div>
          {"\n"}
          <table className={"spec-table"}>
            <caption className={"spec-table__caption"}>
              {"Характеристики: Коврик для стола"}
            </caption>
            <thead>
              <tr>
                <th scope={"col"}>{"Параметр"}</th>
                <th scope={"col"}>{"Значение"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope={"row"}>{"Размер"}</th>
                <td>{"70 × 35 см"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Материал"}</th>
                <td>{"Искусственная кожа"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Толщина"}</th>
                <td>{"2 мм"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Цвет"}</th>
                <td>{"Тёмно-синий"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Основа"}</th>
                <td>{"Противоскользящая"}</td>
              </tr>
              <tr>
                <th scope={"row"}>{"Форма"}</th>
                <td>{"Прямоугольная"}</td>
              </tr>
            </tbody>
          </table>
          {"\n"}
          <div className={"product-detail__info"}>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Для каких задач"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Оставьте по краям свободное пространство и расположите клавиатуру и мышь на одной поверхности."
                }
              </p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>{"В комплекте"}</h3>
              <p className={"product-detail__text"}>{"Коврик — 1 шт."}</p>
            </section>
            {"\n"}
            <section className={"product-detail__section"}>
              <h3 className={"product-detail__subtitle"}>
                {"Уход и использование"}
              </h3>
              <p className={"product-detail__text"}>
                {
                  "Протирайте слегка влажной тканью и вытирайте насухо. Не используйте абразивные средства."
                }
              </p>
            </section>
            {"\n"}
          </div>
          {"\n"}
        </article>
        {"\n"}
      </main>
      {"\n"}
      <footer className={"site-footer"} id={"contacts"}>
        {"\n"}
        <div className={"site-footer__inner"}>
          {"\n"}
          <div>
            <a className={"site-footer__logo"} href={"index.html"}>
              <span className={"study-mark"} aria-hidden={"true"}>
                {"S"}
                <span>{"✦"}</span>
              </span>
              <span>{"Study"}</span>
            </a>
            <p className={"site-footer__text"}>
              {"Вещи для рабочего стола."}
              <br />
              {"Учебный интернет-магазин."}
            </p>
          </div>
          {"\n"}
          <nav className={"site-footer__nav"} aria-label={"Магазин"}>
            <h2 className={"site-footer__heading"}>{"Магазин"}</h2>
            <a className={"site-footer__link"} href={"index.html"}>
              {"Главная"}
            </a>
            <a className={"site-footer__link"} href={"catalog.html"}>
              {"Каталог"}
            </a>
            <a className={"site-footer__link"} href={"category.html"}>
              {"Канцелярия"}
            </a>
            <a className={"site-footer__link"} href={"about.html"}>
              {"О проекте"}
            </a>
          </nav>
          {"\n"}
          <nav className={"site-footer__nav"} aria-label={"Покупателям"}>
            <h2 className={"site-footer__heading"}>{"Покупателям"}</h2>
            <a className={"site-footer__link"} href={"product.html"}>
              {"Описание товаров"}
            </a>
            <a className={"site-footer__link"} href={"order.html"}>
              {"Оформить заявку"}
            </a>
            <a className={"site-footer__link"} href={"guide.html"}>
              {"Как выбрать"}
            </a>
            <a className={"site-footer__link"} href={"contacts.html"}>
              {"Контакты"}
            </a>
          </nav>
          {"\n"}
          <div className={"site-footer__nav"}>
            <h2 className={"site-footer__heading"}>{"Связаться с нами"}</h2>
            <div>
              <span className={"site-footer__label"}>{"Телефон"}</span>
              <a className={"site-footer__link"} href={"tel:+79000000000"}>
                {"+7 (900) 000-00-00"}
              </a>
            </div>
            <div>
              <span className={"site-footer__label"}>{"Режим работы"}</span>
              <span>{"Ежедневно, 10:00–20:00"}</span>
            </div>
            <div>
              <span className={"site-footer__label"}>
                {"Электронная почта"}
              </span>
              <a
                className={"site-footer__link"}
                href={"mailto:info@example.com"}
              >
                {"info@example.com"}
              </a>
            </div>
            <div>
              <span className={"site-footer__label"}>{"Адрес"}</span>
              <span>{"г. Москва, учебный проект"}</span>
            </div>
          </div>
          {"\n"}
        </div>
        {"\n"}
        <div className={"site-footer__course"}>
          <span>
            {"© 2026 Study · Фронтенд и бэкенд разработка · РТУ МИРЭА"}
          </span>
          <a className={"site-footer__link"} href={"#top"}>
            {"Наверх ↑"}
          </a>
        </div>
        {"\n"}
      </footer>
      {"\n"}
      <dialog
        className={"order-dialog"}
        id={"order-dialog"}
        aria-labelledby={"order-dialog-title"}
      >
        {"\n"}
        <h2 className={"order-dialog__title"} id={"order-dialog-title"}>
          {"Оформление заявки"}
        </h2>
        {"\n"}
        <form
          className={"order-form"}
          id={"order-form"}
          action={"#"}
          method={"post"}
          noValidate={true}
          aria-describedby={"order-note"}
        >
          {"\n"}
          <p className={"order-form__note"} id={"order-note"}>
            {
              "Поля со звёздочкой обязательны. Это учебная форма: данные не отправляются и не сохраняются."
            }
          </p>
          {"\n"}
          <input
            id={"selected-product"}
            name={"selected-product"}
            type={"hidden"}
          />
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-name"}>
              {"Имя *"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-name"}
              name={"name"}
              type={"text"}
              minLength={"2"}
              autoComplete={"given-name"}
              placeholder={"Введите ваше имя"}
              required={true}
            />
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-email"}>
              {"E-mail *"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-email"}
              name={"email"}
              type={"email"}
              autoComplete={"email"}
              placeholder={"example@mail.ru"}
              required={true}
            />
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-phone"}>
              {"Телефон *"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-phone"}
              name={"phone"}
              type={"tel"}
              inputmode={"tel"}
              autoComplete={"tel"}
              placeholder={"+7 (900) 000-00-00"}
              pattern={"^\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}$"}
              aria-describedby={"phone-hint"}
              required={true}
            />
            {"\n"}
            <small className={"order-form__hint"} id={"phone-hint"}>
              {"Формат: +7 (900) 000-00-00"}
            </small>
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-date"}>
              {"Дата связи"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-date"}
              name={"date"}
              type={"date"}
            />
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-topic"}>
              {"Тема заявки *"}
            </label>
            {"\n"}
            <select
              className={"order-form__select"}
              id={"order-topic"}
              name={"topic"}
              required={true}
            >
              {"\n"}
              <option value={""}>{"Выберите тему"}</option>
              {"\n"}
              <option value={"product"}>{"Заказ товара"}</option>
              {"\n"}
              <option value={"consultation"}>{"Консультация"}</option>
              {"\n"}
              <option value={"delivery"}>{"Доставка"}</option>
              {"\n"}
            </select>
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-comment"}>
              {"Комментарий"}
            </label>
            {"\n"}
            <textarea
              className={"order-form__textarea"}
              id={"order-comment"}
              name={"comment"}
              rows={"4"}
              placeholder={"Укажите дополнительную информацию"}
            ></textarea>
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label
              className={"order-form__agreement"}
              htmlFor={"order-agreement"}
            >
              {"\n"}
              <input
                className={"order-form__checkbox"}
                id={"order-agreement"}
                name={"agreement"}
                type={"checkbox"}
                required={true}
              />
              {"\n        Я согласен на обработку данных *\n      "}
            </label>
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__actions"}>
            {"\n"}
            <button
              className={"button button--secondary"}
              type={"button"}
              id={"close-order-dialog"}
            >
              {"Закрыть"}
            </button>
            {"\n"}
            <button className={"button button--primary"} type={"submit"}>
              {"Отправить заявку"}
            </button>
            {"\n"}
          </div>
          {"\n"}
        </form>
        {"\n"}
      </dialog>
      {"\n"}
      <a
        className={"back-to-top"}
        href={"#top"}
        aria-label={"Вернуться к началу страницы"}
      >
        <span aria-hidden={"true"}>{"↑"}</span>
        {" Наверх"}
      </a>
      {"\n"}
    </>
  );
}
