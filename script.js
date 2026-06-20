

document.addEventListener("DOMContentLoaded", function () {


  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the mobile menu after a link is clicked
  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });



  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(function (el) { revealObserver.observe(el); });



  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach(function (a) {
          a.classList.toggle("active", a.dataset.section === id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

  sections.forEach(function (sec) { sectionObserver.observe(sec); });



  const skillBars = document.querySelectorAll(".skill-bar");

  const skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateSkillBar(entry.target);
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach(function (bar) { skillObserver.observe(bar); });

  function animateSkillBar(bar) {
    const percent = parseInt(bar.dataset.percent, 10);
    const fill = bar.querySelector(".skill-fill");
    const label = bar.querySelector(".skill-percent");
    fill.style.width = percent + "%";

    let current = 0;
    const step = Math.max(1, Math.round(percent / 40));
    const interval = setInterval(function () {
      current += step;
      if (current >= percent) {
        current = percent;
        clearInterval(interval);
      }
      label.textContent = current + "%";
    }, 25);
  }


 
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", function () {
    scrollTopBtn.classList.toggle("show", window.scrollY > 500);
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  
  const contactForm = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
      showError(nameInput, nameError, "Please enter your full name.");
      isValid = false;
    } else {
      clearError(nameInput, nameError);
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    if (messageInput.value.trim().length < 10) {
      showError(messageInput, messageError, "Your message should be at least 10 characters.");
      isValid = false;
    } else {
      clearError(messageInput, messageError);
    }

    if (!isValid) return;

    alert("Thank you for contacting me!");
    contactForm.reset();
  });

  function showError(input, errorEl, message) {
    errorEl.textContent = message;
    input.closest(".form-group").classList.add("invalid");
  }

  function clearError(input, errorEl) {
    errorEl.textContent = "";
    input.closest(".form-group").classList.remove("invalid");
  }

  [nameInput, emailInput, messageInput].forEach(function (input) {
    input.addEventListener("input", function () {
      const errorEl = input.closest(".form-group").querySelector(".form-error");
      clearError(input, errorEl);
    });
  });

});
