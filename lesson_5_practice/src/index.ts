/*

Задача: Список студентів і найкращий студент

Створіть программу для університету, яка відображає інформацію про студентів
та знаходитиме студента з найвищим середнім балом.

Studet: name, course. avarageGrade


*/

const studentList = document.querySelector("#student-list") as HTMLOListElement;
const res = document.querySelector("#res") as HTMLHeadingElement;

type Student = {
    name: string;
    course: string;
    avarageGrade: number;
};

const students: Student[] = [
    { name: "Maria", course: "IT", avarageGrade: 4.5 },
    { name: "Andrii", course: "Management", avarageGrade: 2.5 },
    { name: "Arthur", course: "Finance", avarageGrade: 4.8 },
    { name: "Ivan", course: "Ai", avarageGrade: 3.5 },
    { name: "Liza", course: "Psyhology", avarageGrade: 4 },
];

let bestStudent: Student = students[0];

for (let student of students) {
    const li = document.createElement("li");
    li.textContent = `Name: ${student.name} | course: ${student.course} | avarage grade: ${student.avarageGrade}`;
    studentList.appendChild(li);
    if (student.avarageGrade > bestStudent.avarageGrade) {
        bestStudent = student;
    }
}

res.textContent = `Best student: ${bestStudent.name}, course: ${bestStudent.course}, avgGrade: ${bestStudent.avarageGrade}`;
