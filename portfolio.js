document.addEventListener("DOMContentLoaded", () => {
  // year
  document.getElementById("year").textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    if (mainNav.classList.contains("open")) {
      mainNav.style.display = "block";
    } else {
      mainNav.style.display = "";
    }
  });

  // contact form (no backend) — simulate sending
  const contactForm = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    status.textContent = "Sending message...";
    setTimeout(() => {
      status.textContent = `Thanks ${name}! Message received (demo).`;
      contactForm.reset();
    }, 900);
  });

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:"smooth"});
      }
    });
  });
});
