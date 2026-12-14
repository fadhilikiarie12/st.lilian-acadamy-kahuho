document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    // Close mobile menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // 2. Smooth Scrolling for Navigation & Buttons
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 3. Admissions Form Handling
  const admissionForm = document.getElementById("admission-form");
  const formStatus = document.getElementById("form-status");

  if (admissionForm && formStatus) {
    admissionForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const parentName = document.getElementById("parent-name").value.trim();
      const email = document.getElementById("email").value.trim();
      const level = document.getElementById("level").value;

      if (!parentName || !email) {
        formStatus.textContent = "Please fill in your name and email address.";
        return;
      }

      formStatus.textContent = `Thank you, ${parentName}! Your ${level} admission inquiry for St. Lilian Kahuho Academy has been received. We will reach out to ${email} shortly.`;
      admissionForm.reset();
    });
  }

});