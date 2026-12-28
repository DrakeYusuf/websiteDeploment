// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Add animation classes to elements
  const animatedElements = document.querySelectorAll('section');
  animatedElements.forEach(element => {
    element.classList.add('animate-fade-in');
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Form validation, then hand the message to the visitor's email app
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      if (!this.checkValidity()) {
        this.classList.add('was-validated');
        return;
      }

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      const subject = encodeURIComponent('Portfolio message from ' + name);
      const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
      window.location.href = 'mailto:drakeyusuf006@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  // Skill icons hover effect
  const skillIcons = document.querySelectorAll('.skill-icon');
  skillIcons.forEach(icon => {
    icon.addEventListener('mouseover', function() {
      this.style.transform = 'scale(1.2) translateY(-5px)';
    });
    icon.addEventListener('mouseout', function() {
      this.style.transform = 'scale(1) translateY(0)';
    });
  });

  // Portfolio / gallery click handler
  const portfolioCards = document.querySelectorAll('.card, .gallery-item a');
  portfolioCards.forEach(card => {
    card.addEventListener('click', function (e) {
      const link = this.getAttribute('href') || this.querySelector('a')?.getAttribute('href');
      if (link && link !== '#') {
        e.preventDefault();
        window.open(link, '_blank');
      }
    });
  });

  // Add loading attribute to images
  document.querySelectorAll('img').forEach(img => {
    img.setAttribute('loading', 'lazy');
  });

  // Theme toggle functionality (if needed)
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme') || 'light';
  setTheme(savedTheme);

  // Typewriter for hero roles
  const roles = [
    "Data Analyst",
    "Data Modeller",
    "Systems Analyst",
    "Web Developer"
  ];

  const typeTarget = document.getElementById('typewriter-role');
  const typingSpeed = 100;     // ms per character
  const eraseSpeed = 60;       // ms per character when deleting
  const holdTime = 1500;       // time to hold full word before erasing
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typeTarget) return;

    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typeTarget.textContent = current.substring(0, charIndex);

    if (!isDeleting && charIndex === current.length) {
      // finished typing word
      setTimeout(() => {
        isDeleting = true;
        typeLoop();
      }, holdTime);
      return;
    }

    if (isDeleting && charIndex === 0) {
      // finished deleting word -> next word
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    const delay = isDeleting ? eraseSpeed : typingSpeed;
    setTimeout(typeLoop, delay);
  }

  typeLoop();
});

// Intersection Observer for scroll animations
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  document.querySelectorAll('section').forEach((section) => {
    observer.observe(section);
  });
} else {
  // Fallback for older browsers
  document.querySelectorAll('section').forEach((section) => {
    section.classList.add('visible');
  });
}
