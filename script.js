/* ==========================================================================
   SYNTHETIC VANGUARD — INTERACTIVE RUNTIME
   ========================================================================== */

function updateISTClock() {
  const el = document.getElementById("current-ist-time");
  if (!el) return;
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
  el.textContent = `IST ${formatted} (UTC+5:30)`;
}

function initScrollProgress() {
  let ticking = false;
  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link, .mobile-nav-drawer a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { root: null, rootMargin: "-20% 0% -65% 0%", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-nav-drawer");
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    if (open) {
      drawer.removeAttribute("hidden");
    } else {
      drawer.setAttribute("hidden", "");
    }
  };

  btn.addEventListener("click", () => {
    setOpen(drawer.hasAttribute("hidden"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function initCommandPalette() {
  const openBtn = document.getElementById("cmd-open-btn");
  const closeBtn = document.getElementById("cmd-close-btn");
  const modal = document.getElementById("cmd-modal");
  if (!modal) return;

  const openModal = () => {
    modal.removeAttribute("hidden");
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.setAttribute("hidden", "");
    openBtn?.focus();
  };

  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);

  modal.querySelectorAll("[data-close-cmd]").forEach((el) => {
    el.addEventListener("click", () => modal.setAttribute("hidden", ""));
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.hasAttribute("hidden")) {
        openModal();
      } else {
        closeModal();
      }
    } else if (e.key === "Escape" && !modal.hasAttribute("hidden")) {
      closeModal();
    }
  });
}

function initCliPrompt() {
  const cliInput = document.getElementById("cli-input");
  const cliResponse = document.getElementById("cli-response");
  if (!cliInput || !cliResponse) return;

  const responses = {
    help: "COMMANDS: contact, stack, neog, status, clear",
    contact: "EMAIL: bharats3880@gmail.com | GITHUB: github.com/Itsmebharat00",
    stack: "STACK: React, Node.js, Express, MongoDB, Tailwind, Git",
    neog: "ALUMNI: Neog Camp 2022 batch, intensive full-stack engineering.",
    status: "STATUS: Available for full-time engineering roles and contracts.",
  };

  cliInput.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const cmd = cliInput.value.trim().toLowerCase();
    cliInput.value = "";
    if (cmd === "clear") {
      cliResponse.textContent = "";
      return;
    }
    cliResponse.textContent =
      responses[cmd] || `Command '${cmd}' not recognized. Type 'help' for options.`;
  });
}

function initProjectFilters() {
  const pills = document.querySelectorAll(".project-filter-pill");
  const cards = document.querySelectorAll(".project-card");
  const counterBadge = document.getElementById("project-counter-badge");
  const total = cards.length;
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.getAttribute("data-filter") || "all";
      pills.forEach((p) => p.classList.toggle("active", p === pill));

      let visibleCount = 0;
      cards.forEach((card) => {
        const tags = (card.getAttribute("data-tags") || "").split(/\s+/);
        const match = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) visibleCount += 1;
      });

      if (counterBadge) {
        counterBadge.textContent = `Showing ${visibleCount} of ${total} Projects`;
      }
    });
  });
}

function initScrollReveal() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".reveal");

  if (prefersReduced) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.querySelectorAll(".three-col-bento, .projects-grid, .journey-grid").forEach((group) => {
    group.querySelectorAll(":scope > .reveal").forEach((child, idx) => {
      child.style.setProperty("--reveal-delay", `${idx * 70}ms`);
    });
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initCardSpotlight() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (prefersReduced || isTouch) return;

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const html = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const sync = (theme) => {
    const nextLabel =
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    btn?.setAttribute("aria-label", nextLabel);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#131319" : "#f5f3ee");
    }
  };

  sync(html.getAttribute("data-theme") || "dark");

  btn?.addEventListener("click", () => {
    const current = html.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    sync(next);
  });
}

function initCodeCopy() {
  const btn = document.getElementById("copy-code-btn");
  const codeEl = document.getElementById("stack-code-snippet");
  if (!btn || !codeEl) return;

  let resetTimer = null;
  btn.addEventListener("click", async () => {
    const text = codeEl.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("is-copied");
    }, 1800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  updateISTClock();
  setInterval(updateISTClock, 1000);
  initScrollProgress();
  initScrollSpy();
  initMobileMenu();
  initCommandPalette();
  initCliPrompt();
  initProjectFilters();
  initScrollReveal();
  initCardSpotlight();
  initCodeCopy();
});
