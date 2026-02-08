
const adminID = "babban";
const adminKey = "babban007";


function doLogin() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  if (user === adminID && pass === adminKey) {
    // Admin login
    document.getElementById("auth-area").style.display = "none";
    document.getElementById("admin-area").style.display = "block";
    document.getElementById("exit-area").style.display = "block";
    loadStudents();
    document.getElementById("auth-msg").innerText = "Welcome, Admin!";
  } else {
    const students = JSON.parse(localStorage.getItem("studentData")) || [];
    const found = students.find(s => s.name === user && s.password === pass);

    if (found) {
      // Student dashboard
      document.getElementById("auth-area").style.display = "none";
      document.getElementById("student-area").style.display = "block";
      document.getElementById("student-welcome").innerText = `Welcome, ${found.name}!`;
      document.getElementById("student-roll").innerText = found.roll;
      document.getElementById("student-course").innerText = found.course;
    } else {
      document.getElementById("auth-msg").innerText = "Invalid credentials";
    }
  }
}


function doRegister() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  let students = JSON.parse(localStorage.getItem("studentData")) || [];
  if (students.find(s => s.name === user)) {
    document.getElementById("auth-msg").innerText = "User already exists!";
    return;
  }

  students.push({ name: user, password: pass, roll: "N/A", course: "N/A" });
  localStorage.setItem("studentData", JSON.stringify(students));
  document.getElementById("auth-msg").innerText = "Registered successfully! You can now log in.";
}


function addStudent() {
  const name = document.getElementById("studentName").value;
  const roll = document.getElementById("studentRoll").value;
  const course = document.getElementById("studentCourse").value;

  let students = JSON.parse(localStorage.getItem("studentData")) || [];
  if (students.find(s => s.name === name)) {
    alert("Student already exists!");
    return;
  }

  students.push({ name: name, roll: roll, course: course, password: "12345" });
  localStorage.setItem("studentData", JSON.stringify(students));
  alert("Student added successfully!");
  clearFields();
  loadStudents();
}


function clearFields() {
  document.getElementById("studentName").value = "";
  document.getElementById("studentRoll").value = "";
  document.getElementById("studentCourse").value = "";
}


function loadStudents() {
  const students = JSON.parse(localStorage.getItem("studentData")) || [];
  renderStudents(students);
}


function searchStudent() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const students = JSON.parse(localStorage.getItem("studentData")) || [];
  const filtered = students.filter(s => s.name.toLowerCase().includes(query));
  renderStudents(filtered);
}


function renderStudents(list) {
  const container = document.getElementById("studentList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No students found.</p>";
    return;
  }

  list.forEach((s, index) => {
    const card = document.createElement("div");
    card.className = "student-card";
    card.innerHTML = `
      <strong>${s.name}</strong><br>
      Roll: ${s.roll} | Course: ${s.course}<br>
      <button onclick="editStudent(${index})">Edit</button>
      <button onclick="removeStudent(${index})">Delete</button>
    `;
    container.appendChild(card);
  });
}


function editStudent(index) {
  let students = JSON.parse(localStorage.getItem("studentData"));
  const newName = prompt("Update name:", students[index].name);
  const newRoll = prompt("Update roll:", students[index].roll);
  const newCourse = prompt("Update course:", students[index].course);

  if (newName && newRoll && newCourse) {
    students[index] = { ...students[index], name: newName, roll: newRoll, course: newCourse };
    localStorage.setItem("studentData", JSON.stringify(students));
    loadStudents();
  }
}


function removeStudent(index) {
  let students = JSON.parse(localStorage.getItem("studentData"));
  students.splice(index, 1);
  localStorage.setItem("studentData", JSON.stringify(students));
  loadStudents();
}


function doLogout() {
  document.getElementById("admin-area").style.display = "none";
  document.getElementById("exit-area").style.display = "none";
  document.getElementById("student-area").style.display = "none";
  document.getElementById("auth-area").style.display = "block";
  document.getElementById("auth-msg").innerText = "";
}