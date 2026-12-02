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
                <a
                  className={"site-nav__link site-nav__link--active"}
                  href={"catalog.html"}
                  aria-current={"page"}
                >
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
        <nav className={"breadcrumbs"} aria-label={"Хлебные крошки"}>
          <a className={"breadcrumbs__link"} href={"index.html"}>
            {"Главная"}
          </a>
          <span className={"breadcrumbs__current"} aria-current={"page"}>
            {"Каталог"}
          </span>
        </nav>
        <section className={"page-intro"}>
          <p className={"page-intro__eyebrow"}>{"КОЛЛЕКЦИЯ STUDY"}</p>
          <h1 className={"page-intro__title"}>{"Всё для рабочего места"}</h1>
          <p className={"page-intro__text"}>
            {
              "Девять вещей для учёбы, работы и порядка на столе. Выберите категорию или посмотрите весь ассортимент."
            }
          </p>
        </section>
        <div className={"catalog-layout"}>
          <aside className={"catalog-filters"}>
            <h2 className={"catalog-filters__title"}>{"Категории"}</h2>
            <nav className={"category-nav"} aria-label={"Категории каталога"}>
              <a className={"category-nav__link"} href={"category.html"}>
                {"Канцелярия"}
                <span className={"category-nav__count"}>{"3"}</span>
              </a>
              <a
                className={"category-nav__link"}
                href={"catalog.html#lighting"}
              >
                {"Освещение"}
                <span className={"category-nav__count"}>{"3"}</span>
              </a>
              <a
                className={"category-nav__link"}
                href={"catalog.html#organization"}
              >
                {"Организация стола"}
                <span className={"category-nav__count"}>{"3"}</span>
              </a>
            </nav>
            <h2 className={"catalog-filters__title"}>{"Фильтры"}</h2>
            <form className={"filters-form"} action={"#"} method={"get"}>
              {"\n"}
              <fieldset className={"filters-form__group"}>
                {"\n"}
                <legend className={"filters-form__legend"}>
                  {"Категория"}
                </legend>
                {"\n"}
                <label className={"filters-form__label"}>
                  {"\n"}
                  <input
                    className={"filters-form__checkbox"}
                    type={"checkbox"}
                    name={"category"}
                    value={"all"}
                  />
                  {"\n              Все товары\n            "}
                </label>
                {"\n"}
                <label className={"filters-form__label"}>
                  {"\n"}
                  <input
                    className={"filters-form__checkbox"}
                    type={"checkbox"}
                    name={"category"}
                    value={"popular"}
                  />
                  {"\n              Популярные\n            "}
                </label>
                {"\n"}
                <label className={"filters-form__label"}>
                  {"\n"}
                  <input
                    className={"filters-form__checkbox"}
                    type={"checkbox"}
                    name={"category"}
                    value={"new"}
                  />
                  {"\n              Новинки\n            "}
                </label>
                {"\n"}
              </fieldset>
              {"\n"}
              <fieldset className={"filters-form__group"}>
                {"\n"}
                <legend className={"filters-form__legend"}>{"Цена"}</legend>
                {"\n"}
                <label className={"filters-form__label"} htmlFor={"price-from"}>
                  {"От"}
                </label>
                {"\n"}
                <input
                  className={"filters-form__input"}
                  id={"price-from"}
                  name={"price-from"}
                  type={"number"}
                  min={"0"}
                  placeholder={"0"}
                />
                {"\n"}
                <label className={"filters-form__label"} htmlFor={"price-to"}>
                  {"До"}
                </label>
                {"\n"}
                <input
                  className={"filters-form__input"}
                  id={"price-to"}
                  name={"price-to"}
                  type={"number"}
                  min={"0"}
                  placeholder={"5000"}
                />
                {"\n"}
              </fieldset>
              {"\n"}
              <button
                className={"button button--primary filters-form__button"}
                type={"submit"}
              >
                {"Применить"}
              </button>
              {"\n"}
            </form>
          </aside>
          <div className={"catalog-products"}>
            <section
              className={"section catalog-products__section"}
              id={"stationery"}
            >
              <div className={"section__heading"}>
                <h2 className={"catalog-products__title"}>{"Канцелярия"}</h2>
                <span className={"section__meta"}>{"3 товара"}</span>
              </div>
              <div className={"products-grid"}>
                <article
                  className={"product-card product-card--featured"}
                  data-item={"notebook"}
                >
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/notebook.svg"}
                      alt={"Блокнот Study — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                    <span className={"product-card__badge"}>
                      {"Выбор Study"}
                    </span>
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>{"Канцелярия"}</p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#notebook"}
                    >
                      {"Блокнот Study"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {
                      "Твёрдая обложка, 120 листов и место для каждой новой идеи."
                    }
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"1 000 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#notebook"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
                {"\n"}
                <article
                  className={"product-card product-card--new"}
                  data-item={"planner"}
                >
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/planner.svg"}
                      alt={"Планер на неделю — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                    <span className={"product-card__badge"}>{"Новинка"}</span>
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>{"Канцелярия"}</p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#planner"}
                    >
                      {"Планер на неделю"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {"Недатированные листы: задачи, встречи и фокус на неделю."}
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"650 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#planner"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
                {"\n"}
                <article className={"product-card"} data-item={"pens"}>
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/pens.svg"}
                      alt={"Набор ручек Note — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>{"Канцелярия"}</p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#pens"}
                    >
                      {"Набор ручек Note"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {"Три цвета для записей, важных мыслей и пометок."}
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"390 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#pens"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
              </div>
            </section>
            <section
              className={"section catalog-products__section"}
              id={"lighting"}
            >
              <div className={"section__heading"}>
                <h2 className={"catalog-products__title"}>{"Освещение"}</h2>
                <span className={"section__meta"}>{"3 товара"}</span>
              </div>
              <div className={"products-grid"}>
                <article
                  className={"product-card product-card--discount"}
                  data-item={"lamp"}
                >
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/lamp.svg"}
                      alt={"Настольная лампа Study — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                    <span className={"product-card__badge"}>{"Скидка"}</span>
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>{"Освещение"}</p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#lamp"}
                    >
                      {"Настольная лампа Study"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {
                      "Поворотный плафон направляет свет на рабочую поверхность."
                    }
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>
                    <del
                      className={"product-card__old-price"}
                      aria-label={"Цена до скидки"}
                    >
                      {"1 800 руб."}
                    </del>
                    {" 1 500 руб."}
                  </p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#lamp"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
                {"\n"}
                <article
                  className={"product-card product-card--new"}
                  data-item={"light-bar"}
                >
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/light-bar.svg"}
                      alt={"Светильник Line — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                    <span className={"product-card__badge"}>{"Новинка"}</span>
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>{"Освещение"}</p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#light-bar"}
                    >
                      {"Светильник Line"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {"Узкая световая панель для компактного рабочего места."}
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"2 400 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#light-bar"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
                {"\n"}
                <article className={"product-card"} data-item={"clip-light"}>
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/clip-light.svg"}
                      alt={"Лампа Clip — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>{"Освещение"}</p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#clip-light"}
                    >
                      {"Лампа Clip"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {"Крепление-прищепка для полки или края стола."}
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"1 200 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#clip-light"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
              </div>
            </section>
            <section
              className={"section catalog-products__section"}
              id={"organization"}
            >
              <div className={"section__heading"}>
                <h2 className={"catalog-products__title"}>
                  {"Организация стола"}
                </h2>
                <span className={"section__meta"}>{"3 товара"}</span>
              </div>
              <div className={"products-grid"}>
                <article
                  className={"product-card product-card--featured"}
                  data-item={"stand"}
                >
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/stand.svg"}
                      alt={"Подставка для ноутбука — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                    <span className={"product-card__badge"}>
                      {"Выбор Study"}
                    </span>
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>
                    {"Организация стола"}
                  </p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#stand"}
                    >
                      {"Подставка для ноутбука"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {
                      "Наклонная опора для ноутбука и свободного места на столе."
                    }
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"2 000 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#stand"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
                {"\n"}
                <article className={"product-card"} data-item={"organizer"}>
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/organizer.svg"}
                      alt={"Органайзер Desk — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>
                    {"Организация стола"}
                  </p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#organizer"}
                    >
                      {"Органайзер Desk"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {"Отдельные секции для ручек, заметок и мелочей."}
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>{"890 руб."}</p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#organizer"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
                {"\n"}
                <article
                  className={"product-card product-card--discount"}
                  data-item={"desk-mat"}
                >
                  {"\n"}
                  <div className={"product-card__media"}>
                    <img
                      className={"product-card__image"}
                      src={"images/desk-mat.svg"}
                      alt={"Коврик для стола — иллюстрация товара"}
                      width={"500"}
                      height={"360"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                    <span className={"product-card__badge"}>{"Скидка"}</span>
                  </div>
                  {"\n"}
                  <p className={"product-card__category"}>
                    {"Организация стола"}
                  </p>
                  {"\n"}
                  <h3 className={"product-card__title"}>
                    <a
                      className={"product-card__title-link"}
                      href={"product.html#desk-mat"}
                    >
                      {"Коврик для стола"}
                    </a>
                  </h3>
                  {"\n"}
                  <p className={"product-card__description"}>
                    {"Единая поверхность для клавиатуры, мыши и записей."}
                  </p>
                  {"\n"}
                  <p className={"product-card__price"}>
                    <del
                      className={"product-card__old-price"}
                      aria-label={"Цена до скидки"}
                    >
                      {"1 400 руб."}
                    </del>
                    {" 1 100 руб."}
                  </p>
                  {"\n"}
                  <a
                    className={"button button--secondary product-card__button"}
                    href={"product.html#desk-mat"}
                  >
                    {"Подробнее "}
                    <span aria-hidden={"true"}>{"↗"}</span>
                  </a>
                  {"\n"}
                </article>
              </div>
            </section>
          </div>
        </div>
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
