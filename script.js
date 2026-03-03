const defaultUser = "admin";
const defaultPass = "1234";

// Predefined Good Habits
const goodHabits = [
    "Wake up early",
    "Drink 2L water",
    "Exercise 30 minutes",
    "Read 20 minutes",
    "Meditate 10 minutes",
    "No junk food",
    "Practice coding",
    "Sleep before 11 PM"
];

// LOGIN
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === defaultUser && pass === defaultPass) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid Credentials";
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

// PROTECT DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

// LOAD PAGE
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("habitOptions")) {
        loadHabitOptions();
        loadSelectedHabits();
    }
});

// SHOW GOOD HABITS
function loadHabitOptions() {
    const container = document.getElementById("habitOptions");

    goodHabits.forEach((habit, index) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerHTML = `
            <input type="checkbox" onchange="selectHabit(${index})">
            ${habit}
        `;
        container.appendChild(div);
    });
}

// SELECT HABIT
function selectHabit(index) {
    let selected = JSON.parse(localStorage.getItem("selectedHabits")) || [];

    const habitName = goodHabits[index];

    if (selected.find(h => h.name === habitName)) {
        selected = selected.filter(h => h.name !== habitName);
    } else {
        selected.push({ name: habitName, streak: 0, completed: false });
    }

    localStorage.setItem("selectedHabits", JSON.stringify(selected));
    loadSelectedHabits();
}

// SHOW SELECTED HABITS
function loadSelectedHabits() {
    const list = document.getElementById("habitList");
    list.innerHTML = "";

    let selected = JSON.parse(localStorage.getItem("selectedHabits")) || [];

    selected.forEach((habit, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <input type="checkbox" ${habit.completed ? "checked" : ""}
                onchange="toggleComplete(${index})">
                ${habit.name} 🔥 Streak: ${habit.streak}
            </div>
        `;

        list.appendChild(li);
    });
}

// TOGGLE COMPLETE
function toggleComplete(index) {
    let selected = JSON.parse(localStorage.getItem("selectedHabits")) || [];

    selected[index].completed = !selected[index].completed;

    if (selected[index].completed) {
        selected[index].streak++;
    }

    localStorage.setItem("selectedHabits", JSON.stringify(selected));
    loadSelectedHabits();
}
function addHabit(name) {
    let li = document.createElement("li");
    li.innerText = name;
    document.getElementById("selectedHabits").appendChild(li);
}

function goToNextPage() {

    let habits = document.querySelectorAll("#selectedHabits li");

    if (habits.length === 0) {
        alert("Select at least one habit");
        return;
    }

    let habitArray = [];
    habits.forEach(h => habitArray.push(h.innerText));

    localStorage.setItem("userHabits", JSON.stringify(habitArray));

    window.location.href = "weekly.html";
}
// SUBMIT BUTTON FUNCTION
function submitHabits() {

    let selected = JSON.parse(localStorage.getItem("selectedHabits")) || [];

    if (selected.length === 0) {
        alert("Please select at least one habit before submitting.");
        return;
    }

    // Save submitted habits separately if needed
    localStorage.setItem("submittedHabits", JSON.stringify(selected));

    // Go to weekly page
    window.location.href = "weekly.html";
    
}