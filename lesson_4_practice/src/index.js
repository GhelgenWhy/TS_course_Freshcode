"use strict";
const form = document.querySelector("#age-form");
const answ = document.querySelector("#age-res");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userNameInput = form.elements.namedItem("user-name");
    const userAgeInput = form.elements.namedItem("user-age");
    const userName = userNameInput.value;
    const userAge = userAgeInput.valueAsNumber;
    if (userAge >= 18) {
        answ.textContent = `Вітаю, ${userName}! Вам ${userAge}. Вам дозволено купити алкоголь!`;
    }
    else {
        answ.textContent = `Вітаю, ${userName}! Вам ${userAge}. Вам заборонено купляти алкоголь!`;
    }
});
