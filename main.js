// main.js - mobile nav and WhatsApp quick actions
document.addEventListener("DOMContentLoaded", function() {
  // mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("mobile-open");
    });
  }

  // Smooth scroll for anchor links (optional)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", function(e) {
      const href = this.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior:"smooth", block:"start"});
        if (links.classList.contains("mobile-open")) links.classList.remove("mobile-open");
      }
    });
  });

  // attach simple form submit handler to show a message (no back-end)
  document.querySelectorAll("form[data-demo='true']").forEach(form => {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      alert("Thank you — your enquiry was captured. We will contact you soon on WhatsApp or phone.");
      form.reset();
    });
  });
});
