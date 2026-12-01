"use strict";
const firstName = "Roman";
const secondName = "Ivanov";
// firstname = 34;
// const pi: number = 'Number PI'
// console.log(firstName);
console.log(`${firstName} ${secondName}`);
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
        console.log(`for cycle: ${i}`);
    }
}
console.log(this);
const form = document.querySelector("#factorial-form");
const stepList = document.querySelector("#factorial-steps");
console.log(stepList);
form.addEventListener("submit", (event) => {
    event.preventDefault();
    stepList.textContent = "";
    const numberInput = document.querySelector("#number");
    const number = Number(numberInput.value);
    let factorial = 1;
    if (number < 0) {
        const listItem = document.createElement("li");
        listItem.textContent = "can't calc for negative number";
        stepList.appendChild(listItem);
        return;
    }
    else if (number == 0) {
        const listItem = document.createElement("li");
        listItem.textContent = "1";
        stepList.appendChild(listItem);
        return;
    }
    for (let i = 1; i <= number; i++) {
        factorial *= i;
        const listItem = document.createElement("li");
        listItem.textContent = `${factorial}`;
        stepList.appendChild(listItem);
    }
});
