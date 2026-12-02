import {
  calculateDiscount,
  describeProduct,
  formatPrice,
  productStatus,
} from "../src/productBasics.js";

// Учебные данные для примера вычислений, не предложение о скидке в каталоге.
const productName = "Lofree Flow Lite84";
const price = 8990;
const available = true;
const product = { name: productName, category: "Клавиатуры", price, available };
const discountPercent = 10;
const discountedPrice = calculateDiscount(product.price, discountPercent);
const status = productStatus(product);
const description = describeProduct(product);

console.log("Описание:", description);
console.log("Цена:", formatPrice(price));
console.log("Пример цены со скидкой:", formatPrice(discountedPrice));
console.log("Статус:", status);
document.getElementById("example-message").textContent =
  `Пример: ${description}. Статус: ${status}.`;
