// MAIN.JS — Handles homepage login state, dashboard, counts & recommendations

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const profileBtn = document.getElementById("profileBtn");

  const dashboard = document.getElementById("userDashboard");
  const dashboardName = document.getElementById("dashboardName");
  const joinedClubsCount = document.getElementById("joinedClubsCount");
  const joinedEventsCount = document.getElementById("joinedEventsCount");
  const recommendedBox = document.getElementById("recommendedClubs");

  // Simple directory of recommended clubs
  const allClubs = [
    { name: "TechNova Club", category: "Technical" },
    { name: "Dance Fusion Club", category: "Dance" },
    { name: "EcoGreen Club", category: "Environment" },
    { name: "Robotics Club", category: "Technical" },
    { name: "Sports Warriors", category: "Sports" }
  ];

  // ---------- If User Logged In ----------
  if (user) {
    // Show dashboard
    dashboard.style.display = "block";
    dashboardName.textContent = user.name;

    // Update counts
    joinedClubsCount.textContent = user.joinedClubs?.length || 0;
    joinedEventsCount.textContent = user.joinedEvents?.length || 0;

    // Generate personalized recommended clubs
    recommendedBox.innerHTML = "";
    allClubs.slice(0, 3).forEach(club => {
      const div = document.createElement("div");
      div.className = "mini-card";
      div.textContent = club.name;
      recommendedBox.appendChild(div);
    });

    // Navbar buttons
    if (loginBtn) loginBtn.style.display = "none";
    if (profileBtn) profileBtn.style.display = "inline-block";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
  }

  // ---------- Logout ----------
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.reload();
    });
  }
});
