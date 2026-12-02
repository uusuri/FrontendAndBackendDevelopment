import React from "react";

const catalog = "catalog.html";

function Guide() {
  return (
    <article className="info-page wrap">
      <div className="info-intro">
        <div>
          <h1>Как выбрать.</h1>
          <p className="info-lead">
            Клавиатура и мышь должны подходить вашим задачам и быть удобными
            каждый день.
          </p>
        </div>
        <div className="info-highlight">
          <h2>С чего начать</h2>
          <p>
            Подумайте, сколько места есть на столе, какие клавиши вы используете
            и как держите мышь. Это поможет сузить выбор ещё до сравнения
            моделей.
          </p>
          <a className="button" href={catalog}>
            Открыть каталог ↗
          </a>
        </div>
      </div>
      <section className="info-section">
        <h2>Клавиатура</h2>
        <div className="info-columns">
          <div>
            <h3>Размер и раскладка</h3>
            <p>
              Полноразмерная клавиатура подойдёт, если вы часто работаете с
              числами. Компактная занимает меньше места и позволяет расположить
              мышь ближе к руке, но часть клавиш может быть доступна через
              сочетания.
            </p>
          </div>
          <div>
            <h3>Переключатели</h3>
            <p>
              Механические переключатели отличаются усилием нажатия, тактильным
              откликом и звуком. Линейные нажимаются плавно, а тактильные дают
              ощутимый отклик. Выбирайте то, что комфортно именно вам.
            </p>
          </div>
          <div>
            <h3>Подключение и высота</h3>
            <p>
              Уточните способ подключения и совместимость со своими
              устройствами. Низкопрофильные модели ниже обычных, поэтому могут
              ощущаться иначе при длительном наборе текста.
            </p>
          </div>
        </div>
      </section>
      <section className="info-section">
        <h2>Мышь</h2>
        <div className="info-columns">
          <div>
            <h3>Форма и размер</h3>
            <p>
              Учитывайте размер ладони и привычный хват. Хорошо, когда пальцы
              свободно лежат на кнопках, а корпус поддерживает ладонь без
              напряжения.
            </p>
          </div>
          <div>
            <h3>Вес и управление</h3>
            <p>
              Лёгкую мышь проще быстро перемещать, а более тяжёлая может
              показаться устойчивее. Проверьте расположение боковых кнопок, если
              планируете пользоваться ими часто.
            </p>
          </div>
          <div>
            <h3>Перед выбором</h3>
            <p>
              Сравните подходящие модели в каталоге, выберите цвет и откройте
              карточку товара. Если остались вопросы, используйте контакты
              магазина.
            </p>
          </div>
        </div>
        <div className="info-actions">
          <a className="button" href="catalog.html?category=Мыши">
            Посмотреть мыши ↗
          </a>
          <a className="info-link" href="contacts.html">
            Перейти к контактам ↗
          </a>
        </div>
      </section>
    </article>
  );
}
function About() {
  return (
    <article className="info-page wrap">
      <div className="info-intro">
        <div>
          <h1>О магазине.</h1>
          <p className="info-lead">
            ПОРТ — каталог клавиатур и мышей Lofree и WLmouse для работы и игры.
          </p>
        </div>
        <div className="info-highlight info-highlight--purple">
          <h2>Что можно найти</h2>
          <p>
            Компактные и полноразмерные клавиатуры, мыши разных форм и
            расцветок. Откройте каталог, чтобы выбрать модель под свой стол и
            привычки.
          </p>
          <a className="button" href={catalog}>
            Смотреть каталог ↗
          </a>
        </div>
      </div>
      <section className="info-section">
        <h2>Всё начинается с выбора</h2>
        <div className="info-columns info-columns--two">
          <div>
            <h3>Клавиатуры</h3>
            <p>
              В каталоге представлены модели разных размеров. При выборе
              обратите внимание на раскладку, высоту корпуса и переключатели, а
              затем подберите подходящий цвет.
            </p>
            <a className="info-link" href="catalog.html?category=Клавиатуры">
              Смотреть клавиатуры ↗
            </a>
          </div>
          <div>
            <h3>Мыши</h3>
            <p>
              Выбирайте мышь с учётом размера ладони, хвата и веса. Доступные
              варианты цвета можно посмотреть прямо в карточке товара.
            </p>
            <a className="info-link" href="catalog.html?category=Мыши">
              Смотреть мыши ↗
            </a>
          </div>
        </div>
      </section>
      <section className="info-section">
        <h2>Как пользоваться каталогом</h2>
        <div className="info-columns">
          <div>
            <h3>Найдите модель</h3>
            <p>
              Используйте поиск по названию или переключите категорию, чтобы
              увидеть только клавиатуры или мыши.
            </p>
          </div>
          <div>
            <h3>Выберите цвет</h3>
            <p>
              Переключите вариант в карточке: фотография изменится вместе с
              выбранным цветом.
            </p>
          </div>
          <div>
            <h3>Соберите корзину</h3>
            <p>
              Добавьте несколько товаров, проверьте цвета и количество. Корзина
              сохранится в вашем браузере.
            </p>
          </div>
        </div>
        <div className="info-actions">
          <a className="button" href="guide.html">
            Как выбрать периферию ↗
          </a>
          <a className="info-link" href="contacts.html">
            Контакты ↗
          </a>
        </div>
      </section>
    </article>
  );
}
function Contacts() {
  return (
    <article className="info-page wrap">
      <div className="info-intro">
        <div>
          <h1>Контакты.</h1>
          <p className="info-lead">
            Свяжитесь с нами, если хотите уточнить информацию о товарах и их
            вариантах.
          </p>
        </div>
        <div className="info-highlight info-highlight--purple">
          <h2>Часы работы</h2>
          <p className="info-contact-value">
            Ежедневно
            <br />
            10:00–20:00
          </p>
          <p>Москва</p>
        </div>
      </div>
      <section className="info-section">
        <h2>Способы связи</h2>
        <div className="info-columns info-columns--two">
          <div>
            <h3>Телефон</h3>
            <p>Для вопросов о товарах и выборе периферии.</p>
            <a className="info-contact-link" href="tel:+79000000000">
              +7 (900) 000-00-00 ↗
            </a>
          </div>
          <div>
            <h3>Электронная почта</h3>
            <p>Напишите название модели и ваш вопрос в письме.</p>
            <a className="info-contact-link" href="mailto:info@example.com">
              info@example.com ↗
            </a>
          </div>
        </div>
      </section>
      <section className="info-section">
        <h2>Что указать в обращении</h2>
        <div className="info-columns">
          <div>
            <h3>Название модели</h3>
            <p>
              Его можно скопировать из каталога или с отдельной страницы товара.
            </p>
          </div>
          <div>
            <h3>Цвет и вариант</h3>
            <p>
              Если вопрос о конкретном исполнении, укажите выбранный цвет или
              вариант переключателей.
            </p>
          </div>
          <div>
            <h3>Ваш вопрос</h3>
            <p>
              Напишите, что именно хотите узнать: например, о размере,
              подключении или выборе модели.
            </p>
          </div>
        </div>
        <div className="info-actions">
          <a className="button" href="mailto:info@example.com">
            Написать письмо ↗
          </a>
          <a className="info-link" href={catalog}>
            Перейти в каталог ↗
          </a>
        </div>
      </section>
    </article>
  );
}
export default function InfoPages({ page }) {
  if (page === "guide") return <Guide />;
  if (page === "contacts") return <Contacts />;
  return <About />;
}
