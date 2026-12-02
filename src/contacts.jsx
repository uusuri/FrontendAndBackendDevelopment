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
                <a
                  className={"site-nav__link site-nav__link--active"}
                  href={"contacts.html"}
                  aria-current={"page"}
                >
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
            {"Контакты"}
          </span>
        </nav>
        {"\n"}
        <section className={"section"}>
          {"\n"}
          <h1 className={"section__title"}>{"Контакты"}</h1>
          {"\n"}
          <p className={"section__text"}>
            {
              "\n        Контактная информация демонстрационного магазина Study. Указанные данные используются только в учебном проекте.\n      "
            }
          </p>
          {"\n"}
          <ul className={"contacts-list"}>
            {"\n"}
            <li className={"contacts-list__item"}>
              {"Телефон: +7 (900) 000-00-00"}
            </li>
            {"\n"}
            <li className={"contacts-list__item"}>
              {"E-mail: info@example.com"}
            </li>
            {"\n"}
            <li className={"contacts-list__item"}>
              {"Адрес: г. Москва, учебный проект"}
            </li>
            {"\n"}
          </ul>
          {"\n"}
        </section>
        {"\n"}
        <section className={"section"} id={"feedback"}>
          {"\n"}
          <h2 className={"section__title"}>{"Обратная связь"}</h2>
          {"\n"}
          <p className={"section__text"}>
            {
              "\n        Для оформления заявки перейдите на страницу с формой.\n      "
            }
          </p>
          {"\n"}
          <a className={"button button--primary"} href={"order.html"}>
            {"Перейти к форме"}
          </a>
          {"\n"}
        </section>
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
