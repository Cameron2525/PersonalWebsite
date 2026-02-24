document.addEventListener('DOMContentLoaded', () => {

  // ===================
  // EMAILJS INIT
  // ===================
  emailjs.init("wQfuIsRPPjKci0eKB"); // ✅ YOUR PUBLIC KEY

  // ===================
  // THEME TOGGLE
  // ===================
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggle.innerHTML =
      currentTheme === 'dark'
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';

    themeToggle.addEventListener('click', () => {
      const newTheme =
        document.documentElement.getAttribute('data-theme') === 'dark'
          ? 'light'
          : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      themeToggle.innerHTML =
        newTheme === 'dark'
          ? '<i class="fas fa-sun"></i>'
          : '<i class="fas fa-moon"></i>';
    });
  }

  // ===================
  // MOBILE NAVIGATION
  // ===================
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = navToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }

  // ===================
  // SMOOTH SCROLL
  // ===================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===================
  // HEADER SCROLL EFFECT
  // ===================
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 100);
    });
  }

  // ===================
  // ACTIVE NAV LINK
  // ===================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 200) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${current}`
      );
    });
  });

  // ===================
  // SKILLS ANIMATION
  // ===================
 function animateSkills() {
  document.querySelectorAll(".skill-item").forEach((item, index) => {
    const value = parseInt(item.dataset.skill, 10);
    const color = item.dataset.color;
    const circle = item.querySelector(".circle-progress");
    const percentage = item.querySelector(".skill-percentage");

    if (!circle || !percentage || item.classList.contains("animated")) return;

    item.classList.add("animated");

    const radius = 45;
    const circumference = 2 * Math.PI * radius;

    // Prepare circle
    circle.style.stroke = color;
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;

    let current = 0;

    setTimeout(() => {
      // Animate ring
      circle.style.strokeDashoffset =
        circumference - (value / 100) * circumference;

      // Animate number
      const timer = setInterval(() => {
        current++;
        percentage.textContent = `${current}%`;

        if (current >= value) {
          percentage.textContent = `${value}%`;
          clearInterval(timer);
        }
      }, 15);
    }, index * 150);
  });
}

/* Optional tech stack animation (cleaned) */
function animateTechStack() {
  document.querySelectorAll(".tech-item").forEach((item, i) => {
    setTimeout(() => {
      item.classList.add("animate");
    }, i * 150);
  });
}

  // ===================
  // INTERSECTION OBSERVER
  // ===================
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      if (entry.target.id === 'skills') setTimeout(() => animateSkills(), 1000);
      if (entry.target.id === 'tech') setTimeout(() => animateTechStack(), 1000);

      entry.target
        .querySelectorAll('.animate-on-scroll')
        .forEach(el => el.classList.add('animated'));
    });
  });

  sections.forEach(section => observer.observe(section));

  // ===================
  // CONTACT FORM (EMAILJS) ✅ FIXED
  // ===================
  const form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      emailjs.sendForm(
        'service_dhr8ii9',      // ✅ YOUR REAL SERVICE ID
        'template_4x1etyb',    // REPLACE WITH REAL TEMPLATE ID
        this
      ).then(() => {
        alert('Message sent successfully ✅');
        form.reset();
      }).catch(error => {
        alert('Failed to send message ❌');
        console.error('EmailJS Error:', error);
      });
    });
  }

  // ===================
  // BACK TO TOP
  // ===================
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () =>
      backToTop.classList.toggle('show', window.scrollY > 500)
    );
    backToTop.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  console.log('Portfolio loaded successfully 🚀');
});
