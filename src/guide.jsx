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
                <a
                  className={"site-nav__link site-nav__link--active"}
                  href={"guide.html"}
                  aria-current={"page"}
                >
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
            {"Как выбрать"}
          </span>
        </nav>
        <section className={"page-intro"}>
          <p className={"page-intro__eyebrow"}>{"НЕБОЛЬШОЙ ГИД"}</p>
          <h1 className={"page-intro__title"}>
            {"Соберите свой рабочий набор"}
          </h1>
          <p className={"page-intro__text"}>
            {
              "Начните с того, чем пользуетесь каждый день. Затем добавьте свет и предметы, которые освободят место на столе."
            }
          </p>
        </section>
        <section className={"story"} id={"paper"}>
          <div className={"story__lead"}>
            <p className={"story__number"}>{"01 / ВЫБОР"}</p>
            <h2 className={"story__title"}>{"Для записей"}</h2>
          </div>
          <div className={"story__body"}>
            <p>
              {
                "Для конспектов и формул подойдёт блокнот в клетку. Если важнее видеть неделю целиком, выберите недатированный планер. Набор ручек поможет разделить темы цветом."
              }
            </p>
            <a className={"button button--secondary"} href={"category.html"}>
              {"Выбрать канцелярию →"}
            </a>
          </div>
        </section>
        <section className={"story"} id={"light"}>
          <div className={"story__lead"}>
            <p className={"story__number"}>{"02 / ВЫБОР"}</p>
            <h2 className={"story__title"}>{"Для рабочего света"}</h2>
          </div>
          <div className={"story__body"}>
            <p>
              {
                "Поворотный плафон удобен, когда нужно менять направление света. Лампа на прищепке оставляет свободной столешницу, а узкая панель подходит для небольшого стола."
              }
            </p>
            <a
              className={"button button--secondary"}
              href={"catalog.html#lighting"}
            >
              {"Смотреть освещение →"}
            </a>
          </div>
        </section>
        <section className={"story"} id={"space"}>
          <div className={"story__lead"}>
            <p className={"story__number"}>{"03 / ВЫБОР"}</p>
            <h2 className={"story__title"}>{"Для порядка"}</h2>
          </div>
          <div className={"story__body"}>
            <p>
              {
                "Подставка задаёт положение ноутбука, органайзер собирает мелочи, а коврик объединяет рабочую зону. Перед выбором сравните размеры аксессуара с доступным местом."
              }
            </p>
            <a
              className={"button button--secondary"}
              href={"catalog.html#organization"}
            >
              {"Организовать стол →"}
            </a>
          </div>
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
