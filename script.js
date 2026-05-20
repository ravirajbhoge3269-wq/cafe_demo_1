// Scroll reveal animations
const revealElements = document.querySelectorAll(".animate-on-scroll");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback for very old browsers
  revealElements.forEach((el) => el.classList.add("visible"));
}

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
    }
  });
}

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Optional: adjust status text based on the day
const statusText = document.getElementById("open-status-text");
if (statusText) {
  const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, ...
  if (today === 1) {
    statusText.textContent = "Closed today (Monday)";
  } else {
    statusText.textContent = "Open today";
  }
}

