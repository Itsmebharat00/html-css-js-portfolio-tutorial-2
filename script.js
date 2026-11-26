function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

/* DARK MODE */
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) {
    document.documentElement.setAttribute("data-theme", saved);
  }
}

/* ACTIVE NAV LINK ON SCROLL (scroll spy) */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a, .menu-links a");

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0% -65% 0%",
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

/* CONTACT FORM */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const messageEl = document.getElementById("form-message");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    messageEl.textContent = "";

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    // Mailto fallback (no backend required) — opens the user's email client
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const mailtoLink = `mailto:bharatsingh@gmail.com?subject=${subject}&body=${body}`;

    messageEl.style.color = "#353535";
    messageEl.textContent = "Opening your email client…";

    setTimeout(() => {
      window.location.href = mailtoLink;
      messageEl.textContent =
        "If your email client didn't open, copy: bharatsingh@gmail.com";
      form.reset();
    }, 600);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initScrollSpy();
  initContactForm();
});
