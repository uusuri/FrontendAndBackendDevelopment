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
            {"Заявка"}
          </span>
        </nav>
        <section className={"section order-section"}>
          {"\n"}
          <h1 className={"site-main__title"}>{"Оформление заявки"}</h1>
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
            <div className={"order-form__field"}>
              {"\n"}
              <label
                className={"order-form__label"}
                htmlFor={"selected-product"}
              >
                {"Товар *"}
              </label>
              {"\n"}
              <select
                className={"order-form__select"}
                id={"selected-product"}
                name={"selected-product"}
                required={true}
              >
                <option value={""}>{"Выберите товар"}</option>
                <option value={"Блокнот Study"}>{"Блокнот Study"}</option>
                {"\n"}
                <option value={"Планер на неделю"}>{"Планер на неделю"}</option>
                {"\n"}
                <option value={"Набор ручек Note"}>{"Набор ручек Note"}</option>
                {"\n"}
                <option value={"Настольная лампа Study"}>
                  {"Настольная лампа Study"}
                </option>
                {"\n"}
                <option value={"Светильник Line"}>{"Светильник Line"}</option>
                {"\n"}
                <option value={"Лампа Clip"}>{"Лампа Clip"}</option>
                {"\n"}
                <option value={"Подставка для ноутбука"}>
                  {"Подставка для ноутбука"}
                </option>
                {"\n"}
                <option value={"Органайзер Desk"}>{"Органайзер Desk"}</option>
                {"\n"}
                <option value={"Коврик для стола"}>{"Коврик для стола"}</option>
              </select>
              {"\n"}
            </div>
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
              <button className={"button button--primary"} type={"submit"}>
                {"Отправить заявку"}
              </button>
              {"\n"}
            </div>
            {"\n"}
          </form>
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
