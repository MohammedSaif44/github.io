// DOM Elements
const darkModeToggle = document.getElementById("darkModeToggle");
const darkModeToggleSide = document.getElementById("darkModeToggleSide");
const body = document.body;
const hamburger = document.getElementById("hamburger");
const sideMenu = document.getElementById("sideMenu");
const closeMenuBtn = document.getElementById("closeMenu");

// =======================
// 1. Dark Mode Toggle (Both Buttons)
// =======================
function setupDarkMode(button) {
  if (!button) return;

  // Sync both buttons
  function updateButton() {
    const isDark = localStorage.getItem("darkMode") !== "disabled";
    const icon = button.querySelector("i");
    const text = button.querySelector("span");

    if (isDark) {
      icon.className = "fas fa-moon";
      text.textContent = "Dark Mode";
    } else {
      icon.className = "fas fa-sun";
      text.textContent = "Light Mode";
    }
  }

  // Set initial state
  updateButton();

  // Toggle on click
  button.addEventListener("click", () => {
    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
      localStorage.setItem("darkMode", "disabled");
    } else {
      localStorage.setItem("darkMode", "enabled");
    }

    // Update both buttons
    document.querySelectorAll("#darkModeToggle, #darkModeToggleSide").forEach(btn => {
      const icon = btn.querySelector("i");
      const text = btn.querySelector("span");
      if (body.classList.contains("light-mode")) {
        icon.className = "fas fa-sun";
        text.textContent = "Light Mode";
      } else {
        icon.className = "fas fa-moon";
        text.textContent = "Dark Mode";
      }
    });
  });
}

// Initialize both buttons
setupDarkMode(darkModeToggle);
setupDarkMode(darkModeToggleSide);

// =======================
// 2. Side Menu Toggle
// =======================
hamburger.addEventListener("click", () => {
  sideMenu.classList.add("active");
});

closeMenuBtn.addEventListener("click", () => {
  sideMenu.classList.remove("active");
});

// Close menu when clicking a link
function closeMenu() {
  sideMenu.classList.remove("active");
}

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!sideMenu.contains(e.target) && !hamburger.contains(e.target)) {
    sideMenu.classList.remove("active");
  }
});

// =======================
// 3. Scroll Animations
// =======================
const animateOnScroll = () => {
  document.querySelectorAll('[data-animation="fade-in-up"]').forEach(el => {
    const pos = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (pos < windowHeight - 100 && !el.style.opacity) {
      el.style.opacity = 1;
    }
  });

  document.querySelectorAll('.skill-card').forEach(card => {
    const pos = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (pos < windowHeight - 120 && !card.classList.contains('animated')) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
      card.classList.add('animated');

      const skillLevel = card.getAttribute('data-skill');
      const progressBar = card.querySelector('.progress-fill');
      progressBar.style.width = skillLevel + '%';
    }
  });
};

window.addEventListener("load", animateOnScroll);
window.addEventListener("scroll", animateOnScroll);

// =======================
// 4. Smooth Scrolling
// =======================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth"
      });
      // Close side menu if open
      sideMenu.classList.remove("active");
    }
  });
});