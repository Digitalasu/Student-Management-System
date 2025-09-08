const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const gradeInput = document.getElementById("grade");
const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editingId = null;


function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function renderStudents() {
  studentList.innerHTML = "";

  if (students.length === 0) {
    studentList.innerHTML = `<li class="empty-message">No students added</li>`;
    return;
  }

  students.forEach((student) => {
    const li = document.createElement("li");
    li.classList.add("student-item");
    li.innerHTML = `
      <div class="student-info">
        <strong>${student.name}</strong><br>
        Age: ${student.age}<br>
        Grade: ${student.grade}
      </div>
      <div class="student-actions">
        <button class="editBtn">Edit</button>
        <button class="deleteBtn">Delete</button>
      </div>
    `;

    li.querySelector(".deleteBtn").addEventListener("click", () => {
      students = students.filter((s) => s.id !== student.id);
      saveStudents();
      renderStudents();
    });

    li.querySelector(".editBtn").addEventListener("click", () => {
      nameInput.value = student.name;
      ageInput.value = student.age;
      gradeInput.value = student.grade;
      editingId = student.id;
      addBtn.textContent = "Update Student"; 
    });

    studentList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const grade = gradeInput.value.trim();

  if (!name || !age || !grade) {
    alert("Please fill all fields!");
    return;
  }

  if (editingId) {
    students = students.map((s) =>
      s.id === editingId ? { ...s, name, age, grade } : s
    );
    editingId = null;
    addBtn.textContent = "Add Student";
  } else {
    students.push({
      id: Date.now(), 
      name,
      age,
      grade,
    });
  }

  saveStudents();
  renderStudents();

  nameInput.value = "";
  ageInput.value = "";
  gradeInput.value = "";
});

renderStudents();
