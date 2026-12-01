const form = document.querySelector("#age-form") as HTMLFormElement;
const answ = document.querySelector("#age-res") as HTMLHeadingElement;

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userNameInput = form.elements.namedItem("user-name") as HTMLInputElement;
    const userAgeInput = form.elements.namedItem("user-age") as HTMLInputElement;
    const userName: string = userNameInput.value;
    const userAge: number = userAgeInput.valueAsNumber;
    if (userAge >= 18) {
        answ.textContent = `Вітаю, ${userName}! Вам ${userAge}. Вам дозволено купити алкоголь!`;
    } else {
        answ.textContent = `Вітаю, ${userName}! Вам ${userAge}. Вам заборонено купляти алкоголь!`;
    }
});
