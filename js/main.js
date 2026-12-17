const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const dropdownToggles = document.querySelectorAll(".nav-dropdown-toggle");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

function closeNavigation() {
  navLinks.classList.remove("open");
  header.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.querySelector(".menu-label").textContent = "Menu";
  closeDropdowns();
}

function closeDropdowns(exceptToggle) {
  dropdownToggles.forEach((toggle) => {
    if (toggle !== exceptToggle) {
      toggle.closest(".nav-dropdown").classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initializeNavigation() {
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const dropdown = toggle.closest(".nav-dropdown");
      const isOpen = dropdown.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      closeDropdowns(toggle);
    });
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    header.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    menuToggle.querySelector(".menu-label").textContent = isOpen ? "Close" : "Menu";
    if (!isOpen) {
      closeDropdowns();
    }
  });

  header.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeNavigation();
    }
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) {
      closeNavigation();
    }
    if (!event.target.closest(".nav-dropdown")) {
      closeDropdowns();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavigation();
    }
  });
}

function initializeRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealItems.forEach((item) => observer.observe(item));
    return;
  }

  revealItems.forEach((item) => item.classList.add("visible"));
}

function initializeHeroInteraction() {
  const hero = document.querySelector(".hero");
  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    hero.style.setProperty("--pointer-x", `${x}%`);
    hero.style.setProperty("--pointer-y", `${y}%`);
  });

  hero.addEventListener("pointerleave", () => {
    hero.style.removeProperty("--pointer-x");
    hero.style.removeProperty("--pointer-y");
  });
}

function initializeTechnologySelector() {
  const options = document.querySelectorAll(".technology-option");
  const display = document.getElementById("technologyDisplay");
  const count = document.getElementById("technologyCount");
  const visualCount = document.getElementById("technologyVisualCount");
  const brand = document.getElementById("technologyBrand");
  const detailBrand = document.getElementById("technologyDetailBrand");
  const title = document.getElementById("technologyDetailTitle");
  const description = document.getElementById("technologyDescription");
  const link = document.getElementById("technologyLink");
  const linkLabel = document.getElementById("technologyLinkLabel");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((item) => {
        const isSelected = item === option;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });

      const { index, theme, brand: selectedBrand, title: selectedTitle } = option.dataset;
      const itemCount = `${index} / 04`;
      display.dataset.theme = theme;
      count.textContent = itemCount;
      visualCount.textContent = itemCount;
      brand.textContent = selectedBrand;
      detailBrand.textContent = selectedBrand;
      title.textContent = selectedTitle;
      description.textContent = option.dataset.description;
      link.href = option.dataset.link;
      linkLabel.textContent = option.dataset.linkLabel;
    });
  });
}

function initializePartnersCarousel() {
  const slides = Array.from(document.querySelectorAll("[data-partner-slide]"));
  const previous = document.querySelector("[data-partner-prev]");
  const next = document.querySelector("[data-partner-next]");

  if (!slides.length || !previous || !next) {
    return;
  }

  let activeIndex = 0;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.hidden = !isActive;
      slide.classList.toggle("is-active", isActive);
    });
  }

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
}

function initializeServicesCarousel() {
  const carousel = document.querySelector("[data-services-carousel]");
  const previous = document.querySelector("[data-services-prev]");
  const next = document.querySelector("[data-services-next]");

  if (!carousel || !previous || !next) {
    return;
  }

  const cards = Array.from(carousel.querySelectorAll("[data-service-card]"));
  if (cards.length < 2) {
    previous.hidden = true;
    next.hidden = true;
    return;
  }

  function move(direction) {
    if (direction === "next") {
      carousel.appendChild(cards.shift());
    } else {
      carousel.insertBefore(cards[cards.length - 1], carousel.firstElementChild);
    }

    cards.splice(0, cards.length, ...Array.from(carousel.querySelectorAll("[data-service-card]")));

    cards.forEach((card) => {
      card.classList.remove("is-changing", "slide-next", "slide-previous");
      void card.offsetWidth;
      card.classList.add("is-changing", `slide-${direction}`);
    });
  }

  previous.addEventListener("click", () => move("previous"));
  next.addEventListener("click", () => move("next"));
}

function initializeFaq() {
  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", () => {
      const item = question.closest(".faq-item");
      const isOpen = item.classList.toggle("is-open");
      const answer = item.querySelector(".faq-answer");
      question.setAttribute("aria-expanded", String(isOpen));
      question.querySelector(".faq-toggle").textContent = isOpen ? "−" : "+";
      answer.setAttribute("aria-hidden", String(!isOpen));
    });
  });
}

function initializeCaseStudies() {
  const previous = document.querySelector("[data-case-prev]");
  const next = document.querySelector("[data-case-next]");
  const page = document.querySelector("[data-case-page]");
  const cards = Array.from(document.querySelectorAll("[data-case-card]"));

  if (!previous || !next || !page || !cards.length) {
    return;
  }

  const pages = [
    [
      ["Commodity Price Forecasting for a Leading CPG Company", "Improved market visibility and scenario planning with predictive analytics and a more responsive forecasting workflow."],
      ["Media Optimization for a Leading CPG Company", "Brought data from multiple channels together to support faster decisions and more efficient campaign planning."],
      ["Pricing Optimization for a Leading CPG Company", "Evaluated pricing scenarios across key segments to improve margin, demand response, and commercial decision-making."]
    ],
    [
      ["Digital Twin Simulation for an Automotive Manufacturer", "Created a connected simulation workflow to test engineering scenarios earlier and reduce physical validation time."],
      ["Supply Chain Resilience for a Global Industrial Business", "Improved supply risk visibility and planning with connected data models and scenario-based decision support."],
      ["Product Lifecycle Automation for an Engineering Team", "Reduced manual handoffs across design and documentation by standardizing product data and approval workflows."]
    ],
    [
      ["Structural Analysis Optimization for a Heavy Equipment OEM", "Used advanced simulation to validate load cases and optimize critical components without unnecessary physical prototypes."],
      ["Fluid Dynamics Improvement for a Process Engineering Company", "Identified flow inefficiencies and tested design alternatives with simulation-led performance analysis."],
      ["Electronics Reliability Testing for a Technology Manufacturer", "Combined thermal and reliability analysis to improve design robustness and shorten validation cycles."]
    ],
    [
      ["Engineering Content Modernization for a Manufacturing Enterprise", "Standardized technical publications and reusable engineering content across products and regions."],
      ["PLM Deployment for a Product Development Organization", "Connected product data and engineering processes to improve collaboration, traceability, and release control."],
      ["Training and Adoption Program for a Multi-Site Engineering Team", "Accelerated software adoption with role-based training, implementation support, and practical working guidance."]
    ]
  ];

  let activePage = 1;

  function showPage(value) {
    const requestedPage = Math.min(4, Math.max(1, value));
    if (requestedPage === activePage) {
      return;
    }

    const direction = requestedPage > activePage ? "next" : "previous";
    activePage = Math.min(4, Math.max(1, value));
    page.textContent = String(activePage);
    previous.disabled = activePage === 1;
    next.disabled = activePage === 4;

    cards.forEach((card, index) => {
      const [title, copy] = pages[activePage - 1][index];
      card.querySelector("[data-case-title]").textContent = title;
      card.querySelector("[data-case-copy]").textContent = copy;
      card.querySelector("[data-case-meta]").innerHTML =
        `3 min read <span>·</span> 2026-02-${String(12 + activePage).padStart(2, "0")}`;
      card.classList.remove("is-changing", "slide-next", "slide-previous");
      void card.offsetWidth;
      card.classList.add("is-changing", `slide-${direction}`);
    });
  }

  previous.addEventListener("click", () => showPage(activePage - 1));
  next.addEventListener("click", () => showPage(activePage + 1));
  previous.disabled = true;
  next.disabled = false;
  showPage(1);
}

function initializeContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const company = data.get("company");
    const message = data.get("message");
    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nCompany: ${company || "Not provided"}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:info@unosimtech.com?subject=${subject}&body=${body}`;
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
initializeNavigation();
initializeRevealAnimations();
initializeHeroInteraction();
initializeTechnologySelector();
initializePartnersCarousel();
initializeServicesCarousel();
initializeFaq();
initializeCaseStudies();
initializeContactForm();
