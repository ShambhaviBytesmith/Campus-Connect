// event.js

import { getUser, requireLogin } from "../js/auth.js";

// Protect page
requireLogin();

// Load event details from URL param
const params = new URLSearchParams(window.location.search);
const eventId = params.get("id");

const eventTitle = document.getElementById("event-title");
const registerBtn = document.getElementById("register-btn");

// Dummy events database (replace with backend later)
const events = {
    "1": { id: "1", name: "GDG Workshop" },
    "2": { id: "2", name: "Hackathon 2025" },
    "3": { id: "3", name: "Coding Challenge" }
};

// Load event info
function loadEvent() {
    if (!eventId || !events[eventId]) {
        eventTitle.innerText = "Event Not Found";
        registerBtn.style.display = "none";
        return;
    }

    const eventData = events[eventId];
    eventTitle.innerText = eventData.name;

    updateButtonState();
}

// Register user for event
function registerForEvent() {
    let user = getUser();

    if (!user.registeredEvents) user.registeredEvents = [];

    if (!user.registeredEvents.includes(eventId)) {
        user.registeredEvents.push(eventId);
        localStorage.setItem("user", JSON.stringify(user));
    }

    updateButtonState();
}

// Disable/Change button if already registered
function updateButtonState() {
    const user = getUser();

    if (user.registeredEvents && user.registeredEvents.includes(eventId)) {
        registerBtn.innerText = "Registered ✔";
        registerBtn.disabled = true;
    }
}

registerBtn.addEventListener("click", registerForEvent);

// Load event
loadEvent();
