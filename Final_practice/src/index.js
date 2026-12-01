"use strict";
var Colours;
(function (Colours) {
    Colours["green"] = "green";
    Colours["pink"] = "pink";
    Colours["violet"] = "violet";
})(Colours || (Colours = {}));
const form = document.querySelector("#final-form");
const result = document.querySelector("#result");
function userGreeting(name, age, hobby, experience) {
    let hobbyMessage;
    if (experience > 5) {
        hobbyMessage = `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (experience >= 1 && experience <= 5) {
        hobbyMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        hobbyMessage = "Все попереду! Починати нове хобі - це цікаво.";
    }
    return `Привіт, ${name}! Тобі ${age}. Твоє хоббі: ${hobby} ` + hobbyMessage;
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userNameInput = document.querySelector("#user-name");
    const userAgeInput = document.querySelector("#user-age");
    const userFavouriteColourSelection = document.querySelector("#user-favourite-colour");
    const userHobbyInput = document.querySelector("#user-hobby");
    const userExperienceInput = document.querySelector("#user-experience");
    const userName = userNameInput.value;
    const userAge = Number(userAgeInput.value);
    const userFavouriteColour = userFavouriteColourSelection.value;
    const userHobby = userHobbyInput.value;
    const userExperience = Number(userExperienceInput.value);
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
