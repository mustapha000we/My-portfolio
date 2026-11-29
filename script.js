// Mobile menu toggle
const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Highlight the nav link of the section currently in view
const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section[id]");
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

// Scroll reveal for cards and project tiles
const revealEls = document.querySelectorAll(".card, .project, .about-photo");
revealEls.forEach(el => el.classList.add("reveal"));
const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      reveal.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => reveal.observe(el));

// Contact form: validates and opens the visitor's email app.
// REPLACE the address below with your real email.
const MY_EMAIL = "your-email@example.com";
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    status.textContent = "Please fill in your name, a valid email and a message.";
    status.className = "status err";
    return;
  }

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:" + MY_EMAIL + "?subject=" + subject + "&body=" + body;

  status.textContent = "Opening your email app...";
  status.className = "status ok";
  form.reset();
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
