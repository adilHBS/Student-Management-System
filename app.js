
let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const errorDiv = document.getElementById("error");
const table = document.getElementById("studentTable");

function getResult(marks) {
    if (marks >= 80 && marks <= 100)
        return { text: "Distinction", class: "green" };
    else if (marks >= 60)
        return { text: "Pass", class: "blue" };
    else if (marks >= 40)
        return { text: "Average", class: "yellow" };
    else
        return { text: "Fail", class: "red" };
}

function renderStudents() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        const result = getResult(student.marks);

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.marks}</td>
                <td><span class="badge ${result.class}">${result.text}</span></td>
                <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
            </tr>
        `;
    });

    localStorage.setItem("students", JSON.stringify(students));
}

function deleteStudent(index) {
    students.splice(index, 1);
    renderStudents();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = parseInt(document.getElementById("age").value);
    const marks = parseInt(document.getElementById("marks").value);

    errorDiv.textContent = "";

    if (!name || !age || !marks) {
        errorDiv.textContent = "All fields are required.";
        return;
    }

    if (age < 18) {
        errorDiv.textContent = "Students under 18 are not allowed.";
        return;
    }

    const student = { name, age, marks };
    students.push(student);

    form.reset();
    renderStudents();
});

renderStudents();
