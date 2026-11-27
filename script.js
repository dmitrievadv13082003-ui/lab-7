"use strict";

// Задание 3. Вывод произвольного значения.
console.log("Задание 3");
console.log("Изучаю JavaScript");

// Задание 4. Две числовые переменные.
console.log("Задание 4");
let a = 20;
let b = 6;
console.log("a =", a);
console.log("b =", b);

// Задание 5. Сложение переменных.
console.log("Задание 5");
let sum = a + b;
console.log("Сумма =", sum);

// Задание 6. Верхний и нижний регистр строки.
console.log("Задание 6");
let text = "Прикладная информатика в экономике";
console.log("Верхний регистр:", text.toUpperCase());
console.log("Нижний регистр:", text.toLowerCase());

// Задание 7. Базовые арифметические операции.
console.log("Задание 7");
console.log("Сложение:", a + b);
console.log("Вычитание:", a - b);
console.log("Умножение:", a * b);
console.log("Деление:", a / b);
console.log("Квадрат a:", a ** 2);
console.log("Квадрат b:", b ** 2);
console.log("Остаток от деления a на b:", a % b);
let counter = 10;
console.log("Исходное значение счётчика:", counter);
console.log("Префиксный инкремент:", ++counter);
console.log("Постфиксный инкремент:", counter++);
console.log("После постфиксного инкремента:", counter);
console.log("Префиксный декремент:", --counter);
console.log("Постфиксный декремент:", counter--);
console.log("После постфиксного декремента:", counter);

// Задание 8.1. Стоимость покупки со скидкой.
// Создать переменные цены, количества и скидки в процентах.
// Вычислить стоимость без скидки, сумму скидки и итоговую стоимость.
console.log("Задание 8.1");
let price = 250;
let quantity = 4;
let discountPercent = 10;

function calculateTotal(price, quantity, discountPercent) {
    let cost = price * quantity;
    let discount = cost * discountPercent / 100;
    return cost - discount;
}

let cost = price * quantity;
let discount = cost * discountPercent / 100;
let total = calculateTotal(price, quantity, discountPercent);
console.log("Стоимость без скидки:", cost, "руб.");
console.log("Сумма скидки:", discount, "руб.");
console.log("Итого к оплате:", total, "руб.");

// Задание 8.2. Работа со строкой.
// Соединить название товара и его код, вывести длину строки,
// затем извлечь название и код методом slice().
console.log("Задание 8.2");
let productName = "Блокнот";
let productCode = "A102";
let product = productName + " " + productCode;
console.log("Товар:", product);
console.log("Длина строки:", product.length);
console.log("Название:", product.slice(0, productName.length));
console.log("Код:", product.slice(-4));
