const events = [
  { name: "TechFest 2025", date: "2025-12-10", venue: "Main Auditorium", type: "Technical" },
  { name: "Diwali Celebration", date: "2025-11-25", venue: "Central Lawn", type: "Cultural" },
  { name: "Startup Summit", date: "2025-12-05", venue: "E-Cell Hall", type: "Entrepreneurship" },
  { name: "Annual Sports Meet", date: "2026-01-15", venue: "Sports Ground", type: "Sports" },
  { name: "Fresher's Party", date: "2025-12-20", venue: "Open Air Theatre", type: "Cultural" }
];

const eventsGrid = document.getElementById('eventsGrid');
if (eventsGrid) {
  events.forEach(event => {
    eventsGrid.innerHTML += `
      <div class="event-card">
        <h3>${event.name}</h3>
        <p>📍 ${event.venue} | ${event.type}</p>
        <div class="countdown" data-date="${event.date}"></div>
        <a href="../events/event-detail.html" class="btn-small">View Details →</a>
      </div>
    `;
  });

  // Countdown logic
  document.querySelectorAll('.countdown').forEach(cd => {
    const target = new Date(cd.dataset.date).getTime();
    const update = () => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff < 0) {
        cd.innerHTML = "<span style='color:#ff6b6b'>Event Passed</span>";
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      cd.innerHTML = `<strong>${days}d ${hours}h</strong> left`;
    };
    update();
    setInterval(update, 3600000); // Update every hour
  });
}