/*

Задача 1.
Перебрати масив, знайти найбільше число

*/

const res1 = document.querySelector("#res1") as HTMLHeadingElement;

const numbers1: number[] = [4, 2, 7, 1, 9, 5];

let maxNumber = numbers1[0];

for (let i = 0; i < numbers1.length; i++) {
    if (numbers1[i] > maxNumber) {
        maxNumber = numbers1[i];
    }
}

res1.textContent = `biggest array element: ${maxNumber}`;

/* 

Задача 2.
Дано масив чисел
Знайти середнє значення у цьому масиві чисел

*/

const res2 = document.querySelector("#res2") as HTMLHeadingElement;

const numbers2: number[] = [10, 20, 30, 40, 50];

let sum: number = 0;
for (let num of numbers2) {
    sum += num;
}

res2.textContent = `Mean: ${sum / numbers2.length}`;

/*

Задача 3.
Дано масив чисел.
Знайти перше від'ємне число у масиві.

 */

const numbers3: number[] = [10, -20, 30, -40, 50];

const res3 = document.querySelector("#res3") as HTMLHeadingElement;

let firstNegativeNumber: number | undefined;
let firstNegativeNumberPosition: number | undefined;

for (let i = 0; i < numbers3.length; i++) {
    if (numbers3[i] < 0) {
        firstNegativeNumber = numbers3[i];
        firstNegativeNumberPosition = i;
        break;
    }
}

res3.textContent = `First negative number: ${firstNegativeNumber} on position ${firstNegativeNumberPosition}`;

/*

Задача 4.
Обчислення вартості покупки з урахування знижки на основі ціни товару та величини знижки

Декомпозиція
1. Створіть тип даних Item, який містить назву товару (name) та ціну товару (price).
2. Створіть змінну item, яка представляє товар "Фетболка" з ціною 205
3. створити змінну, яка буде містити величину знижки у відсотках
4. Обчислити вартість покупки з урахуванням знижки

*/

const res4 = document.querySelector("#res4") as HTMLHeadingElement;

type Item = {
    name: string;
    price: number;
};

const item: Item = { name: "Футболка", price: 20 };
const discount: number = 10;
const discountAmount: number = (discount / 100) * item.price;
const totalCost: number = item.price - discountAmount;

res4.textContent = `Price of ${item.name} after discount: ${totalCost}$`;

/*

Задача 5.

Створіть програму для обчислення оплати праці працівників на основі годинної ставки та кількості годин праці

*/

const res5 = document.querySelector("#res5") as HTMLHeadingElement;

type Employee = {
    name: string;
    hourlyRate: number;
};

type Paycheck = {
    name: string;
    amount: number;
};

const Jonh: Employee = { name: "Jonh", hourlyRate: 10 };
const JonhAmount: number = Jonh.hourlyRate * 40;

const invoice: Paycheck = { name: Jonh.name, amount: JonhAmount };

res5.textContent = `Paycheck for ${invoice.name} amount money ${invoice.amount}`;

/*

Задача 6
Створіть програму книжкового магазину, яка буде відображати інформацію про наявні книги

*/

const res6 = document.querySelector("#res6") as HTMLOListElement;

type Book = {
    title: string;
    author: string;
    price: number;
};

const books: Book[] = [
    { title: "Грокаємо алгоритми", author: "Адітья Бхаргва", price: 25 },
    { title: "Мова програмування C++", author: "Бьерн Страуструп", price: 20 },
    { title: "Гаррі Поттер і філософський камінь", author: "Джоан Роулінг", price: 10 },
];

for (let book of books) {
    const li = document.createElement("li");
    li.textContent = `Title: ${book.title} | author: ${book.author} | price: ${book.price}`;
    res6.appendChild(li);
}
