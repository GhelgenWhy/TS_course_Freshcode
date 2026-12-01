/*

Задача:

Створіть програму для обчислення вартості замовлення в інтернет-магазині

Декомпозиція

1. Створіть тип даних для представлення товару з назвою та ціною
2. Напишіть функцію для обчислення загальної вартості замовлення, 
яка приймає масив товарів як аргумент та повертає загальну суму

Примітка: Перевірте, що масив товарів не порожній, а ціна кожного товару більше 0


*/

type Product = {
    name: string;
    price: number;
};

const invoice: Product[] = [
    { name: "Pomidor", price: 12 },
    { name: "Moloko", price: 20 },
    { name: "Ryba", price: 125 },
    { name: "Batonchik", price: 30 },
];

function calculateSumOfInvoice(productList: Product[]): number {
    if (productList.length < 0) {
        console.log("Array is empty!");
        return 0;
    }
    let sum: number = 0;
    for (let product of invoice) {
        if (product.price > 0) {
            sum += product.price;
        } else {
            console.log("Products can't be free!");
            return 0;
        }
    }
    return sum;
}

const res = document.querySelector("#res") as HTMLHeadingElement;
res.textContent = `Full price of invoice: ${calculateSumOfInvoice(invoice)}`;
