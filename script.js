// Animated role text
const roles = ["Software Developer", "Java Programmer", "Web Developer", "AI Enthusiast"];
const typedText = document.getElementById("typedText");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const current = roles[roleIndex];
  typedText.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++; setTimeout(typeRole, 85);
  } else if (deleting && charIndex > 0) {
    charIndex--; setTimeout(typeRole, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1300 : 300);
  }
}
typeRole();

// Reveal sections as they enter the screen
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form connected to Node.js + Nodemailer.
// Local: run backend/server.js and open the site with Live Server.
// Deployed: replace this with your deployed backend URL.
const API_BASE_URL = "http://localhost:5000";

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const sendButton = contactForm.querySelector('button[type="submit"]');
  const originalButtonHTML = sendButton.innerHTML;
  sendButton.disabled = true;
  sendButton.textContent = "Sending...";

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    subject: document.getElementById("subject").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to send message.");
    }

    formMessage.textContent = result.message || "Message sent successfully!";
    formMessage.style.color = "#86efac";
    contactForm.reset();
  } catch (error) {
    console.error("Contact form error:", error);
    formMessage.textContent = error.message === "Failed to fetch"
      ? "Cannot connect to email server. Make sure the backend is running."
      : error.message;
    formMessage.style.color = "#fca5a5";
  } finally {
    sendButton.disabled = false;
    sendButton.innerHTML = originalButtonHTML;
  }
});
