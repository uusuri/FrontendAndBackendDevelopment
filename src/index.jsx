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
                <a
                  className={"site-nav__link site-nav__link--active"}
                  href={"index.html"}
                  aria-current={"page"}
                >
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
        <section className={"hero"}>
          {"\n"}
          <div className={"hero__content"}>
            <p className={"hero__eyebrow"}>{"ДЛЯ УЧЁБЫ И РАБОТЫ"}</p>
            <h1 className={"hero__title"}>
              {"Место для"}
              <br />
              {"хороших идей."}
            </h1>
            <p className={"hero__text"}>
              {
                "Бумага для мыслей, свет для вечерних задач и порядок на столе. Соберите рабочее место, за которым приятно начинать."
              }
            </p>
            <a
              className={"button button--primary hero__button"}
              href={"catalog.html"}
            >
              {"Смотреть каталог "}
              <span aria-hidden={"true"}>{"→"}</span>
            </a>
            <a className={"hero__link"} href={"#popular"}>
              {"Начать с популярных товаров"}
            </a>
          </div>
          {"\n"}
          <figure className={"hero__visual"}>
            <img
              className={"hero__image"}
              src={"images/notebook.svg"}
              alt={"Синий блокнот Study в твёрдой обложке"}
              width={"500"}
              height={"360"}
            />
            <figcaption className={"hero__caption"}>
              <span>{"Блокнот Study / A5"}</span>
              <span>{"1 000 руб."}</span>
            </figcaption>
          </figure>
          {"\n"}
        </section>
        {"\n"}
        <section className={"section"}>
          <div className={"section__heading"}>
            <div>
              <p className={"section__eyebrow"}>{"ТРИ КАТЕГОРИИ"}</p>
              <h2 className={"section__title"}>{"Что нужно вашему столу?"}</h2>
            </div>
            <a className={"section__link"} href={"catalog.html"}>
              {"Весь каталог →"}
            </a>
          </div>
          <div className={"category-grid"}>
            <a className={"category-card"} href={"category.html"}>
              <span className={"category-card__number"}>{"01"}</span>
              <h3 className={"category-card__title"}>{"Канцелярия"}</h3>
              <p className={"category-card__text"}>{"Для мыслей на бумаге"}</p>
              <span className={"category-card__count"}>
                {"3 товара "}
                <span aria-hidden={"true"}>{"↗"}</span>
              </span>
            </a>
            <a className={"category-card"} href={"catalog.html#lighting"}>
              <span className={"category-card__number"}>{"02"}</span>
              <h3 className={"category-card__title"}>{"Освещение"}</h3>
              <p className={"category-card__text"}>{"Свет для вашего ритма"}</p>
              <span className={"category-card__count"}>
                {"3 товара "}
                <span aria-hidden={"true"}>{"↗"}</span>
              </span>
            </a>
            <a className={"category-card"} href={"catalog.html#organization"}>
              <span className={"category-card__number"}>{"03"}</span>
              <h3 className={"category-card__title"}>{"Организация стола"}</h3>
              <p className={"category-card__text"}>{"Всё на своём месте"}</p>
              <span className={"category-card__count"}>
                {"3 товара "}
                <span aria-hidden={"true"}>{"↗"}</span>
              </span>
            </a>
          </div>
        </section>
        {"\n"}
        <section className={"section"} id={"popular"}>
          <div className={"section__heading"}>
            <div>
              <p className={"section__eyebrow"}>{"С ЧЕГО НАЧАТЬ"}</p>
              <h2 className={"section__title"}>{"Популярные товары"}</h2>
            </div>
            <span className={"section__meta"}>{"Бумага · Свет · Порядок"}</span>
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
              <button
                className={"button button--primary product-card__button"}
                type={"button"}
                data-product={"Блокнот Study"}
              >
                {"Заказать"}
              </button>
              {"\n"}
            </article>
            {"\n"}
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
                {"Поворотный плафон направляет свет на рабочую поверхность."}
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
              <button
                className={"button button--primary product-card__button"}
                type={"button"}
                data-product={"Настольная лампа Study"}
              >
                {"Заказать"}
              </button>
              {"\n"}
            </article>
            {"\n"}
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
                <span className={"product-card__badge"}>{"Выбор Study"}</span>
              </div>
              {"\n"}
              <p className={"product-card__category"}>{"Организация стола"}</p>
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
                {"Наклонная опора для ноутбука и свободного места на столе."}
              </p>
              {"\n"}
              <p className={"product-card__price"}>{"2 000 руб."}</p>
              {"\n"}
              <button
                className={"button button--primary product-card__button"}
                type={"button"}
                data-product={"Подставка для ноутбука"}
              >
                {"Заказать"}
              </button>
              {"\n"}
            </article>
          </div>
        </section>
        {"\n"}
        <section className={"section"} id={"advantages"}>
          <div className={"section__heading"}>
            <div>
              <p className={"section__eyebrow"}>{"НАШ ПОДХОД"}</p>
              <h2 className={"section__title"}>
                {"Меньше лишнего. Больше места для дела."}
              </h2>
            </div>
          </div>
          <ul className={"advantages-list"}>
            <li className={"advantages-list__item"}>
              <strong className={"advantages-list__title"}>
                {"Понятный выбор"}
              </strong>
              {"Три категории помогают быстро найти нужную вещь."}
            </li>
            <li className={"advantages-list__item"}>
              <strong className={"advantages-list__title"}>
                {"Детали до покупки"}
              </strong>
              {"Размеры, материалы и характеристики собраны рядом с товаром."}
            </li>
            <li className={"advantages-list__item"}>
              <strong className={"advantages-list__title"}>
                {"Один рабочий ритм"}
              </strong>
              {
                "Предметы для записей, освещения и организации сочетаются между собой."
              }
            </li>
          </ul>
        </section>
        {"\n"}
        <aside className={"aside-info"}>
          <div>
            <p className={"aside-info__eyebrow"}>
              {"НЕ ЗНАЕТЕ, С ЧЕГО НАЧАТЬ?"}
            </p>
            <h2 className={"aside-info__title"}>
              {"Соберите свой рабочий набор"}
            </h2>
            <p className={"aside-info__text"}>
              {"Небольшой гид по выбору блокнота, света и аксессуаров."}
            </p>
          </div>
          <a className={"button button--secondary"} href={"guide.html"}>
            {"Открыть гид →"}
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
        >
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
              {"Имя"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-name"}
              name={"name"}
              type={"text"}
              placeholder={"Введите ваше имя"}
              minLength={"2"}
              autoComplete={"given-name"}
              required={true}
            />
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-email"}>
              {"E-mail"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-email"}
              name={"email"}
              type={"email"}
              placeholder={"example@mail.ru"}
              autoComplete={"email"}
              required={true}
            />
            {"\n"}
          </div>
          {"\n"}
          <div className={"order-form__field"}>
            {"\n"}
            <label className={"order-form__label"} htmlFor={"order-phone"}>
              {"Телефон"}
            </label>
            {"\n"}
            <input
              className={"order-form__input"}
              id={"order-phone"}
              name={"phone"}
              type={"tel"}
              inputmode={"tel"}
              placeholder={"+7 (900) 000-00-00"}
              pattern={"^\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}$"}
              required={true}
            />
            {"\n"}
            <small className={"order-form__hint"}>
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
              {"Тема заявки"}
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
          <div className={"order-form__field order-form__field--checkbox"}>
            {"\n"}
            <label className={"order-form__label order-form__label--checkbox"}>
              {"\n"}
              <input
                className={"order-form__checkbox"}
                id={"order-agreement"}
                name={"agreement"}
                type={"checkbox"}
                required={true}
              />
              {"\n          Я согласен на обработку данных\n        "}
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
