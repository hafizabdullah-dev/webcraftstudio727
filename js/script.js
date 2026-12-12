/* WebCraftStudio727 | Interactions */
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const progress = document.getElementById("scrollProgress");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  // Navbar state and reading progress.
  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle("scrolled", scrollTop > 30);
    if (progress) {
      const pct = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;
      progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
  };
  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" },
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Close the mobile navigation after a section link is selected.
  const navCollapse = document.getElementById("mainNav");
  document.querySelectorAll('#mainNav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (
        window.bootstrap &&
        navCollapse &&
        navCollapse.classList.contains("show")
      ) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Front-end validation and mailto enquiry launch.
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form || !feedback) return;

  const recipient = "hafizabdullah.webdev@gmail.com";
  const fields = {
    name: form.elements.namedItem("name"),
    email: form.elements.namedItem("email"),
    service: form.elements.namedItem("service"),
    budget: form.elements.namedItem("budget"),
    message: form.elements.namedItem("message"),
  };

  const showError = (field, message) => {
    if (!field) return;
    const hasError = Boolean(message);
    field.classList.toggle("is-invalid", hasError);
    field.setAttribute("aria-invalid", hasError ? "true" : "false");
    const error = field.parentElement
      ? field.parentElement.querySelector(".field-error")
      : null;
    if (error) error.textContent = message;
  };

  const validate = () => {
    let valid = true;
    const name = fields.name ? fields.name.value.trim() : "";
    const email = fields.email ? fields.email.value.trim() : "";
    const service = fields.service ? fields.service.value : "";
    const message = fields.message ? fields.message.value.trim() : "";

    const checks = [
      [
        fields.name,
        name.length >= 2 ? "" : "Please enter at least 2 characters.",
      ],
      [
        fields.email,
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? ""
          : "Please enter a valid email address.",
      ],
      [fields.service, service ? "" : "Please choose a service."],
      [
        fields.message,
        message.length >= 10
          ? ""
          : "Please add at least 10 characters about your project.",
      ],
    ];
    checks.forEach(([field, error]) => {
      showError(field, error);
      if (error) valid = false;
    });
    return valid;
  };

  Object.values(fields).forEach((field) => {
    if (!field) return;
    field.addEventListener("input", () => showError(field, ""));
    field.addEventListener("change", () => showError(field, ""));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("show");

    if (!validate()) {
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const service = fields.service.value;
    const budget = fields.budget && fields.budget.value ? fields.budget.value : "Not specified";
    const message = fields.message.value.trim();

    const subject = encodeURIComponent(
      `New Website Enquiry (${service}) - ${name}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Service Needed: ${service}\n` +
        `Estimated Budget: ${budget}\n\n` +
        `Project Details:\n${message}`,
    );

    feedback.textContent = `Opening your email app to send this enquiry to ${recipient}...`;
    feedback.classList.add("show");

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
});