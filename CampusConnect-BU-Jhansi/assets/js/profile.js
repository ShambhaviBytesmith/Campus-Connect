// profile.js
// Handles profile data loading, editing, and logout functionality

// Load user data from localStorage
function loadUserProfile() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    alert("You must be logged in to view your profile.");
    window.location.href = "auth/login.html";
    return;
  }

  // Fill profile fields
  document.getElementById("profileName").value = user.name || "";
  document.getElementById("profileEmail").value = user.email || "";
  document.getElementById("profileCourse").value = user.course || "";
  document.getElementById("profileYear").value = user.year || "";
}

// Save Profile Changes
function saveProfile() {
  const updatedUser = {
    name: document.getElementById("profileName").value,
    email: document.getElementById("profileEmail").value,
    course: document.getElementById("profileCourse").value,
    year: document.getElementById("profileYear").value,
  };

  localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
  alert("Profile updated successfully!");
}

// Logout Function
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// Initialize profile when page loads
document.addEventListener("DOMContentLoaded", loadUserProfile);
