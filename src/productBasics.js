// Небольшой пример работы со значениями и функциями для товара.
export function formatPrice(value) {
  const amount =
    typeof value === "string" ? Number(value.replace(/\s/g, "")) : value;
  return `${amount.toLocaleString("ru-RU")} ₽`;
}
export function calculateDiscount(price, percent) {
  return Math.round(price * (1 - percent / 100));
}
export function productStatus(product) {
  return product.available && product.price > 0 ? "Доступен" : "Недоступен";
}
export function describeProduct(product) {
  return `${product.name}, ${product.category}, ${formatPrice(product.price)}`;
}
