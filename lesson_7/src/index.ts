/*

Задача 1.

Створіть функцію для обчислення площі прямокутника.
Функція приймає 2 аргументи: ширина і довжина прямокутника

*/

const res1 = document.querySelector("#res1") as HTMLHeadElement;

function calculateRectangleArea(length: number, width: number): string {
    return `Area: ${length * width}`;
}

res1.textContent = `Rectangle Area: ${calculateRectangleArea(5, 3)}`;

/*

Задача 2.

Створіть функцію для створення об'єкта користувача з вказаним ім'ям, віком та роллю

*/

const res2 = document.querySelector("#res2") as HTMLHeadingElement;

enum UserRole {
    Admin = "Admin",
    User = "User",
    Guest = "Guest",
}

type User = {
    name: string;
    age: number;
    role: UserRole;
};

function createUser(name: string, age: number, role: UserRole = UserRole.Guest): User {
    let user: User = { name: name, age: age, role: role };
    return user;
}

let someone = createUser("Someone", 14, UserRole.Admin);

res2.textContent = `${someone.name} | ${someone.age} | ${someone.role}`;

/*

Задача 3.
Створіть функцію для перевірки пароля на відповідність вимогам.
Перший аргумент - пароль.
Опціонально, додайте другий аргумент - мінімальну довжину паролю.
Використайте в задачі саме опціональний аргумент!
*/

const res3 = document.querySelector("#res3") as HTMLHeadElement;

function validatePassword(password: string, minLength?: number): boolean {
    if (minLength === undefined) {
        minLength = 8;
    }
    return password.length >= minLength;
}

res3.textContent = `If password (12345678) vaild? ${validatePassword("12345678")}`;

/*

Задача 4.

Напишіть функцію, яка приймає довільну кількість чисел, знаходить їх середнє арифметичне.
Використайте rest, оператор.

*/

const res4 = document.querySelector("#res4") as HTMLHeadingElement;

function calculateAvarage(...numbers: number[]): number {
    if (numbers.length < 1) {
        console.log(`Array is empty!`);
        return 0;
    }
    let sum = numbers.reduce((accamulate, currentValue) => (accamulate += currentValue), 0);
    return sum / numbers.length;
}

res4.textContent = `Avarage: ${calculateAvarage(1, 4, 7, 12, 18)}`;
