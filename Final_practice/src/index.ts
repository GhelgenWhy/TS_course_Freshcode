enum Colours {
    green = "green",
    pink = "pink",
    violet = "violet",
}

const form = document.querySelector("#final-form") as HTMLFormElement;
const result = document.querySelector("#result") as HTMLDivElement;

function userGreeting(name: string, age: number, hobby: string, experience: number): string {
    let hobbyMessage: string;
    if (experience > 5) {
        hobbyMessage = `Вау, ти справжній експерт у ${hobby}!`;
    } else if (experience >= 1 && experience <= 5) {
        hobbyMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
    } else {
        hobbyMessage = "Все попереду! Починати нове хобі - це цікаво.";
    }
    return `Привіт, ${name}! Тобі ${age}. Твоє хоббі: ${hobby} ` + hobbyMessage;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userNameInput = document.querySelector("#user-name") as HTMLInputElement;
    const userAgeInput = document.querySelector("#user-age") as HTMLInputElement;
    const userFavouriteColourSelection = document.querySelector(
        "#user-favourite-colour",
    ) as HTMLSelectElement;
    const userHobbyInput = document.querySelector("#user-hobby") as HTMLInputElement;
    const userExperienceInput = document.querySelector("#user-experience") as HTMLInputElement;
    const userName: string = userNameInput.value;
    const userAge: number = Number(userAgeInput.value);
    const userFavouriteColour = userFavouriteColourSelection.value as Colours;
    const userHobby: string = userHobbyInput.value;
    const userExperience: number = Number(userExperienceInput.value);

    const helloUser = document.createElement("h3");
    const colourList = document.createElement("ol");
    helloUser.style.color = "#fac";

    helloUser.textContent = userGreeting(userName, userAge, userHobby, userExperience);
    for (let colour in Colours) {
        const li = document.createElement("li");
        li.textContent = colour;
        colourList.appendChild(li);
    }
    result.innerHTML = "";
    result.appendChild(helloUser);
    result.appendChild(colourList);
    document.getElementsByTagName("body")[0].style.backgroundColor = userFavouriteColour;
});
