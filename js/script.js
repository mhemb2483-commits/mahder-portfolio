/* =========================================================
   script.js - Portfolio interactivity
   1) Contact form validation (mandatory)
   2) Dark / Light mode toggle
   3) Time-based greeting in the Hero section
   4) Project category filter buttons
   5) Auto-updating footer year
   ========================================================= */

// Wait until the whole page is loaded before touching the DOM
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. CONTACT FORM VALIDATION ---------- */
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  // Simple email pattern: text@text.text (no spaces)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Show a red (error) or green (success) message in the feedback paragraph
  function showFeedback(text, isError) {
    feedback.textContent = text;
    feedback.classList.remove("error", "success");
    feedback.classList.add(isError ? "error" : "success");
  }

  // Mark an input as valid (green) or invalid (red) using Bootstrap classes
  function markField(input, isValid) {
    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-invalid", !isValid);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    // trim() removes spaces so "   " counts as empty
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Check each field and colour it
    markField(nameInput, name !== "");
    markField(emailInput, emailPattern.test(email));
    markField(messageInput, message !== "");

    // Rule 1: no field may be empty
    if (name === "" || email === "" || message === "") {
      showFeedback("Please fill in all fields before submitting.", true);
      return;
    }

    // Rule 2: email must have a valid format
    if (!emailPattern.test(email)) {
      showFeedback("Please enter a valid email address (e.g. name@example.com).", true);
      return;
    }

    // All good: show confirmation and reset the form
    showFeedback("Thank you, " + name + "! Your message has been sent successfully.", false);
    form.reset();
    [nameInput, emailInput, messageInput].forEach(function (f) {
      f.classList.remove("is-valid", "is-invalid");
    });
  });

  /* ---------- 2. DARK / LIGHT MODE TOGGLE ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = themeToggle.querySelector("i");

  // Update button text and icon to match the current theme
  function updateThemeButton() {
    const dark = document.body.classList.contains("dark-mode");
    themeLabel.textContent = dark ? "Light" : "Dark";
    themeIcon.className = dark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }

  // Remember the visitor's choice (wrapped in try/catch in case storage is blocked)
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-mode");
    }
  } catch (e) { /* ignore */ }
  updateThemeButton();

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode"); // add/remove the class
    try {
      localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
    } catch (e) { /* ignore */ }
    updateThemeButton();
  });

  /* ---------- 3. TIME-BASED GREETING ---------- */
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours(); // 0 - 23
  let message;
  if (hour < 12) {
    message = "Good morning, welcome!";
  } else if (hour < 18) {
    message = "Good afternoon, welcome!";
  } else {
    message = "Good evening, welcome!";
  }
  greeting.textContent = message;

  /* ---------- 4. PROJECT CATEGORY FILTER ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");

      // Highlight only the clicked button
      filterButtons.forEach(function (b) {
        b.classList.remove("active", "btn-accent");
        b.classList.add("btn-outline-accent");
      });
      button.classList.add("active", "btn-accent");
      button.classList.remove("btn-outline-accent");

      // Show matching cards, hide the others
      projectItems.forEach(function (item) {
        const match = filter === "all" || item.getAttribute("data-category") === filter;
        item.classList.toggle("d-none", !match);
      });
    });
  });

  /* ---------- 5. FOOTER YEAR + CLOSE MOBILE MENU ON CLICK ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  const navMenu = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });
});
