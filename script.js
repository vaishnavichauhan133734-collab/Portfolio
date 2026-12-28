// ============================================================================
// Quick Configuration — Update your email here before publishing!
// ============================================================================
const PROFILE_CONFIG = {
  email: "", // e.g. "vaishnavi.chauhan@gmail.com"
  phone: "+91-8459620148",
  github: "https://github.com/vaishnavichauhan133734-collab",
  linkedin: "https://www.linkedin.com/in/vaishnavi-chauhan-9519373a6/",
};

const PROJECT_DETAILS = {
  drape: {
    eyebrow: "Featured Project · Apr 2026",
    title: "DRAPE — Fashion & Apparel E-Commerce Platform",
    summary:
      "A full-stack MERN e-commerce baseline built for men's, women's, and kids' apparel and accessories, deployed live on Vercel.",
    highlights: [
      "Built REST APIs with Express.js and MongoDB (Mongoose) covering /api/auth, /api/products, /api/cart, /api/coupons, /api/orders, and /api/wishlist.",
      "Implemented JWT cookie-based authentication and Cloudinary integration for media handling.",
      "Developed a responsive React + Vite + Tailwind CSS v3 frontend with Zustand cart/wishlist persistence and Framer Motion transitions.",
      "Implemented a working Cash-on-Delivery (COD) checkout flow (reviews, admin panels, and UPI/Card payment gateways are scaffolded for future expansion).",
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Cookies",
      "Cloudinary",
      "Vercel",
    ],
    links: [
      { label: "Open Live App", href: "https://drape-one.vercel.app", primary: true },
      { label: "View GitHub Repo", href: "https://github.com/vaishnavichauhan133734-collab/DRAPE" },
    ],
  },
  medicine: {
    eyebrow: "Java Web Application · Nov 2025",
    title: "Medicine Reminder Application (AJT-mini-project)",
    summary:
      "A structured Java web application built with Apache Ant and clean MVC/DAO separation to manage user accounts and medication reminders.",
    highlights: [
      "Organized backend code cleanly into controller, dao, database, model, and util packages under src/com/medicinemanager/.",
      "Implemented multi-page user flows: landing page, registration, login, dashboard, and add-medicine scheduling interface.",
      "Included dedicated WEB-INF configuration and custom 404 / 500 error pages for robust request handling.",
    ],
    stack: ["Java", "MVC Architecture", "DAO Pattern", "Apache Ant", "HTML", "CSS", "JavaScript"],
    links: [
      { label: "View GitHub Repo", href: "https://github.com/vaishnavichauhan133734-collab/AJT-mini-project", primary: true },
    ],
  },
  aegis: {
    eyebrow: "Full Stack · AI Tool · Dec 2026",
    title: "AegisAI — Recruitment Integrity Shield",
    summary:
      "An AI-assisted technical recruitment integrity and ATS prototype designed to cross-reference resumes, GitHub activity, and coding assessments into an explainable Candidate Trust Score.",
    highlights: [
      "Built with a React + Vite + Tailwind CSS + Recharts frontend (/src) and a Node.js + Express + TypeScript backend (/server, server.ts).",
      "Configured with Google Gemini API integration (GEMINI_API_KEY), optional GitHub verification token, and JSON-backed / SQLite / PostgreSQL storage options.",
      "Organized around four verification engines: Semantic Skill Verification, Portfolio Authenticity, Submission Behaviour, and Temporal Plausibility checks.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express.js",
      "Gemini API",
      "SQLite",
    ],
    links: [
      { label: "View GitHub Repo", href: "https://github.com/vaishnavichauhan133734-collab/Aegis-AI", primary: true },
    ],
  },
  sinuscare: {
    eyebrow: "Python · Research Prototype · Dec 2026",
    title: "SinusCare — Explainable AI Sinus Disease Detection",
    summary:
      "An academic Python machine learning / deep learning prototype and literature synthesis supporting an IEEE conference paper concept on personalized sinusitis risk assessment.",
    highlights: [
      "Synthesized a 20-paper literature review covering CRS clinical ML, AI reviews, active feature acquisition, and explainable AI (Research_content/ and summary notes).",
      "Built a structured Python pipeline (sinus_xai_project/project/) classifying 137 paranasal-sinus CT images (37 Healthy, 100 Unhealthy) with group-aware leakage-safe splitting.",
      "Explored transfer learning embeddings (ResNet50, EfficientNet-B0), classical ML classifiers (LR, RF, SVM, XGBoost, LightGBM), and Grad-CAM, LIME, and SHAP explainability.",
    ],
    stack: [
      "Python",
      "ResNet50 / EfficientNet-B0",
      "Classical ML",
      "XGBoost / LightGBM",
      "Grad-CAM",
      "LIME / SHAP",
    ],
    links: [
      { label: "View GitHub Repo", href: "https://github.com/vaishnavichauhan133734-collab/Sinus-Care", primary: true },
    ],
  },
  ai: {
    eyebrow: "Python · Jupyter Notebook · Nov 2026",
    title: "SPARKERS — AI Disease Prediction System",
    summary:
      "An introductory Python & Jupyter Notebook project exploring a basic disease prediction workflow inside AI_Disease_Prediction_System.ipynb.",
    highlights: [
      "Packaged end-to-end exploratory code and prediction workflow inside a single reproducible notebook suitable for Jupyter or Google Colab.",
      "Built while learning Python fundamentals and introductory data analysis concepts.",
    ],
    stack: ["Python", "Jupyter Notebook", "Google Colab", "Data Analysis (Basics)"],
    links: [
      { label: "View GitHub Repo", href: "https://github.com/vaishnavichauhan133734-collab/SPARKERS-AI-PROJECT", primary: true },
    ],
  },
  srms: {
    eyebrow: "Web Frontend · Nov 2025",
    title: "Student Result Management System",
    summary:
      "A responsive multi-page frontend web app built with vanilla HTML, CSS, and JavaScript for presenting and managing student academic records.",
    highlights: [
      "Separated Student Login and Admin Login entry flows with dedicated dashboard and result lookup pages.",
      "Structured client-side logic cleanly inside main.js and students.js alongside shared styling in styles.css.",
      "Included complete supporting pages (About, Contact, Help) for a cohesive multi-page user experience.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    links: [
      { label: "View GitHub Repo", href: "https://github.com/vaishnavichauhan133734-collab/Student-Result-Management-System1", primary: true },
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Optional email activation from PROFILE_CONFIG
  const emailLink = document.getElementById("email-contact-link");
  const emailValue = document.getElementById("email-contact-value");
  if (PROFILE_CONFIG.email && emailLink && emailValue) {
    emailLink.href = `mailto:${PROFILE_CONFIG.email}`;
    emailValue.textContent = PROFILE_CONFIG.email;
    emailLink.hidden = false;
  }

  // Theme toggle (persisted)
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("vc-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("vc-theme", next);
  });

  // Mobile menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const toggleMenu = (open) => {
    if (!menuBtn || !drawer) return;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  };

  menuBtn?.addEventListener("click", () => {
    toggleMenu(drawer.hidden);
  });

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Active nav link highlight
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  // Skill filter
  const skillBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");
  skillBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-skill-filter");
      skillBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      skillCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Project filter
  const projBtns = document.querySelectorAll("[data-project-filter]");
  const projCards = document.querySelectorAll(".project-card");
  projBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-project-filter");
      projBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projCards.forEach((card) => {
        const cats = (card.getAttribute("data-project-cat") || "").split(/\s+/);
        const match = filter === "all" || cats.includes(filter) || cats.includes("all");
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  // Copy phone
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  copyPhoneBtn?.addEventListener("click", async () => {
    const value = copyPhoneBtn.getAttribute("data-copy") || PROFILE_CONFIG.phone;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${value}`);
    } catch {
      showToast(`Phone: ${value}`);
    }
  });

  // Project details modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalStack = document.getElementById("modal-stack");
  const modalActions = document.getElementById("modal-actions");

  const openModal = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = "";
    data.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tech-tag";
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalActions.innerHTML = "";
    data.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = `btn btn-sm ${link.primary ? "btn-primary" : "btn-secondary"}`;
      a.textContent = link.label;
      modalActions.appendChild(a);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-modal-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-modal-target"));
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
});
