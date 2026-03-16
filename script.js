document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const isActive = button.classList.contains("active");

    // Close all open answers
    document.querySelectorAll(".faq-answer").forEach((el) => {
      el.style.maxHeight = null;
    });

    // Remove active class from all
    document.querySelectorAll(".faq-question").forEach((el) => {
      el.classList.remove("active");
    });

    // Toggle current answer
    if (!isActive) {
      button.classList.add("active");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// Mobile Navbar Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}


