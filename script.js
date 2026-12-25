
/* ==========================================
   CLASS X-B — THE LEGACY
   BATCH 2026–2027
   CREATED & DEVELOPED BY ADITYA SINGH
========================================== */


/* ==========================================
   1. CLASSMATES DATABASE (36 STUDENTS)
========================================== */

const students = [
    "Student 01",
    "Student 02",
    "Student 03",
    "Student 04",
    "Student 05",
    "Student 06",
    "Student 07",
    "Student 08",
    "Student 09",
    "Student 10",
    "Student 11",
    "Student 12",
    "Student 13",
    "Student 14",
    "Student 15",
    "Student 16",
    "Student 17",
    "Student 18",
    "Student 19",
    "Student 20",
    "Student 21",
    "Student 22",
    "Student 23",
    "Student 24",
    "Student 25",
    "Student 26",
    "Student 27",
    "Student 28",
    "Student 29",
    "Student 30",
    "Student 31",
    "Student 32",
    "Student 33",
    "Student 34",
    "Student 35",
    "Student 36"
];


/* ==========================================
   2. DISPLAY CLASSMATES
========================================== */

const studentGrid = document.getElementById("studentGrid");

function displayStudents(list) {

    studentGrid.innerHTML = "";

    list.forEach((name) => {

        const originalIndex = students.indexOf(name);

        const card = document.createElement("div");
        card.className = "student-card";

        const number = document.createElement("span");
        number.className = "number";

        number.textContent =
            `STUDENT / ${String(originalIndex + 1).padStart(2, "0")}`;

        const heading = document.createElement("h3");
        heading.textContent = name;

        const description = document.createElement("p");
        description.textContent = "Class X-B • 2026–27";

        card.append(number, heading, description);

        studentGrid.appendChild(card);

    });

    if (list.length === 0) {
        studentGrid.textContent = "No classmates found.";
    }

}


/* ==========================================
   3. CLASSMATES SEARCH
========================================== */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const query = this.value.toLowerCase().trim();

    const filteredStudents = students.filter(name =>
        name.toLowerCase().includes(query)
    );

    displayStudents(filteredStudents);

});


/* ==========================================
   4. AUTOMATIC STUDENT COUNT
========================================== */

document.getElementById("studentCount").textContent =
    students.length;


/* ==========================================
   5. MOBILE NAVIGATION MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* ==========================================
   6. MESSAGES DATABASE
========================================== */

let messages = [];

try {

    messages = JSON.parse(
        localStorage.getItem("classXBMessages") || "[]"
    );

    if (!Array.isArray(messages)) {
        messages = [];
    }

} catch (error) {

    messages = [];

}


/* ==========================================
   7. DISPLAY SAVED MESSAGES
========================================== */

function displayMessages() {

    const list = document.getElementById("messageList");

    list.innerHTML = "";

    messages.forEach(message => {

        const card = document.createElement("div");
        card.className = "message-card";

        const author = document.createElement("strong");
        author.textContent = message.author;

        const content = document.createElement("p");
        content.textContent = message.text;

        card.append(author, content);

        list.appendChild(card);

    });

}


/* ==========================================
   8. ADD NEW MESSAGE
========================================== */

const saveMessageBtn =
    document.getElementById("saveMessageBtn");

saveMessageBtn.addEventListener("click", () => {

    const authorInput =
        document.getElementById("authorInput");

    const messageInput =
        document.getElementById("messageInput");

    const author = authorInput.value.trim();
    const message = messageInput.value.trim();

    if (!author || !message) {

        alert("Please enter your name and message!");

        return;

    }

    const newMessage = {

        author: author,
        text: message

    };

    messages.push(newMessage);

    try {

        localStorage.setItem(
            "classXBMessages",
            JSON.stringify(messages)
        );

    } catch (error) {

        messages.pop();

        alert("Could not save message in this browser.");

        return;

    }

    authorInput.value = "";
    messageInput.value = "";

    displayMessages();

    alert("Your message has been saved!");

});


/* ==========================================
   9. BACK TO TOP BUTTON
========================================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* ==========================================
   10. INITIALIZE WEBSITE
========================================== */

displayStudents(students);

displayMessages();

console.log("CLASS X-B WEBSITE INITIALIZED");
console.log("Total Classmates:", students.length);
console.log("Created by Aditya Singh");
