// Carousel functionality for featured clubs

const featuredClubs = [
  { name: "TechNova", category: "Technical", img: "https://via.placeholder.com/300x200/4ecdc4/fff?text=TechNova" },
  { name: "Dramatics Society", category: "Cultural", img: "https://via.placeholder.com/300x200/ff6b6b/fff?text=Drama" },
  { name: "E-Cell BU", category: "Entrepreneurship", img: "https://via.placeholder.com/300x200/ffe66d/333?text=E-Cell" },
  { name: "Music Mania", category: "Cultural", img: "https://via.placeholder.com/300x200/95e1d3/333?text=Music" },
  { name: "NSS BU Jhansi", category: "Social Service", img: "https://via.placeholder.com/300x200/f38181/fff?text=NSS" }
];

// Render carousel cards
function renderCarousel() {
  const carousel = document.getElementById('carousel');
  if (!carousel) return;

  carousel.innerHTML = ''; // Clear existing content

  featuredClubs.forEach((club, index) => {
    const card = document.createElement('div');
    card.className = 'carousel-card hover-lift staggered';
    card.style.animationDelay = `${index * 0.1}s`; // Staggered animation

    card.innerHTML = `
      <img src="${club.img}" alt="${club.name}" loading="lazy">
      <h3>${club.name}</h3>
      <p>${club.category}</p>
      <button onclick="joinClub('${club.name}')" class="btn-primary" style="margin-top:1rem;">
        ${currentUser?.joinedClubs?.includes(club.name) ? 'Joined ✓' : 'Join Club'}
      </button>
    `;

    carousel.appendChild(card);
  });
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', renderCarousel);
