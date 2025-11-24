// auth.js
// Handles signup, login, logout using localStorage

// ================================
// SIGNUP FUNCTIONALITY
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");

  if (signupForm) signupForm.addEventListener("submit", signupUser);
  if (loginForm) loginForm.addEventListener("submit", loginUser);
});

function signupUser(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const course = document.getElementById("signupCourse").value;
  const year = document.getElementById("signupYear").value;

  if (!name || !email || !password) {
    alert("Please fill all required fields!");
    return;
  }

  // Check if user already exists
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find(u => u.email === email);

  if (exists) {
    alert("User already exists! Please login instead.");
    return;
  }

  const newUser = { name, email, password, course, year };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful! You can now login.");
  window.location.href = "login.html";
}

// ================================
// LOGIN FUNCTIONALITY
// ================================

function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(u => u.email === email && u.password === password);

  if (!validUser) {
    alert("Invalid email or password!");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(validUser));

  alert("Login successful!");
  window.location.href = "../index.html";
}

// ================================
// LOGOUT FUNCTION
// ================================

function logout() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out successfully!");
  window.location.href = "index.html";
}

// ================================
// UPDATE NAVBAR AUTH STATE
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const authSection = document.getElementById("authSection");
  if (!authSection) return;

  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const guestLinks = document.getElementById("guestLinks");
  const userLinks = document.getElementById("userLinks");
  const userNameLink = document.getElementById("userNameLink");

  if (user) {
    guestLinks.style.display = "none";
    userLinks.style.display = "inline";
    if (userNameLink) userNameLink.innerText = user.name.split(" ")[0];
  } else {
    guestLinks.style.display = "inline";
    userLinks.style.display = "none";
  }
});
