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
                <a
                  className={"site-nav__link site-nav__link--active"}
                  href={"category.html"}
                  aria-current={"page"}
                >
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
          <a className={"breadcrumbs__link"} href={"catalog.html"}>
            {"Каталог"}
          </a>
          <span className={"breadcrumbs__current"} aria-current={"page"}>
            {"Канцелярия"}
          </span>
        </nav>
        <section className={"page-intro"}>
          <p className={"page-intro__eyebrow"}>{"КАТЕГОРИЯ / 01"}</p>
          <h1 className={"page-intro__title"}>{"Мысли начинаются с бумаги"}</h1>
          <p className={"page-intro__text"}>
            {
              "Блокнот для конспектов, планер для недели и ручки для важных пометок. Три предмета, которые всегда под рукой."
            }
          </p>
        </section>
        <section className={"section"}>
          <div className={"section__heading"}>
            <h2 className={"section__title"}>{"Канцелярия"}</h2>
            <a className={"section__link"} href={"catalog.html"}>
              {"Все категории →"}
            </a>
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
                <span className={"product-card__badge"}>{"Выбор Study"}</span>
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
                {"Твёрдая обложка, 120 листов и место для каждой новой идеи."}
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
        <aside className={"aside-info"}>
          <div>
            <h2 className={"aside-info__title"}>
              {"Выбирайте под свою задачу"}
            </h2>
            <p className={"aside-info__text"}>
              {
                "Для лекций удобен блокнот А5. Для расписания недели — настольный планер. Цветные пометки помогут разделить темы."
              }
            </p>
          </div>
          <a className={"button button--secondary"} href={"guide.html#paper"}>
            {"Подробнее о выборе →"}
          </a>
        </aside>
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
