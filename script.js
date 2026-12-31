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
    "Data Officer",
    "Systems Analyst"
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

// Fill the proficiency meters and count up when they scroll into view
(function () {
  const meters = document.querySelectorAll('.meter');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const fill = entry.target.querySelector('.meter-fill');
      const value = entry.target.querySelector('.meter-value');
      const target = Number(entry.target.querySelector('.meter-track').getAttribute('aria-valuenow'));
      fill.style.width = target + '%';
      const start = performance.now();
      (function count(now) {
        const progress = Math.max(0, Math.min((now - start) / 1400, 1));
        value.textContent = Math.round(target * progress);
        if (progress < 1) requestAnimationFrame(count);
      })(start);
    });
  }, { threshold: 0.6 });

  meters.forEach(function (meter) {
    meter.querySelector('.meter-fill').style.width = '0';
    meter.querySelector('.meter-value').textContent = '0';
    observer.observe(meter);
  });
})();

// Keep the footer year current and close the phone menu after a link is chosen
(function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.getElementById('navbarNav');
  document.querySelectorAll('#navbarNav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (!menu.classList.contains('show')) return;
      // Closing the menu moves the page up, so scroll again once it has closed
      menu.addEventListener('hidden.bs.collapse', function () {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, { once: true });
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });
})();

// Drifting data network behind the home section
(function () {
  const canvas = document.getElementById('hero-network');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = { x: -999, y: -999 };
  let dots = [], width = 0, height = 0, frame = null, visible = true;

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(80, Math.round(width * height / 14000));
    dots = Array.from({ length: count }, function () {
      return { x: Math.random() * width, y: Math.random() * height,
               vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 };
    });
    draw();
  }

  function line(a, b, reach, strength) {
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (distance > reach) return;
    ctx.strokeStyle = 'rgba(90, 209, 238,' + (1 - distance / reach) * strength + ')';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    dots.forEach(function (dot, i) {
      for (let j = i + 1; j < dots.length; j++) line(dot, dots[j], 130, 0.25);
      line(dot, mouse, 170, 0.6);
      ctx.fillStyle = 'rgba(90, 209, 238, 0.55)';
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function step() {
    dots.forEach(function (dot) {
      dot.x += dot.vx;
      dot.y += dot.vy;
      if (dot.x < 0 || dot.x > width) dot.vx *= -1;
      if (dot.y < 0 || dot.y > height) dot.vy *= -1;
    });
    draw();
    frame = visible ? requestAnimationFrame(step) : null;
  }

  hero.addEventListener('pointermove', function (e) {
    const box = hero.getBoundingClientRect();
    mouse.x = e.clientX - box.left;
    mouse.y = e.clientY - box.top;
  });
  hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
  window.addEventListener('resize', resize);
  resize();

  if (still) return;
  // Pause the animation while the section is off screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(step);
    }).observe(hero);
  }
  frame = requestAnimationFrame(step);
})();

// Fade cards and headings in as they are scrolled to
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.filter(function (entry) { return entry.isIntersecting; }).forEach(function (entry, order) {
      const item = entry.target;
      observer.unobserve(item);
      setTimeout(function () {
        item.classList.add('reveal-in');
        // Hand the element back to its normal hover styles afterwards
        setTimeout(function () { item.classList.remove('reveal', 'reveal-in'); }, 700);
      }, order * 100);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('section:not(#home) h2, .skills-section h3, .skill-item, .skill-card, .cert-list li, .project-row, #about p').forEach(function (item) {
    item.classList.add('reveal');
    observer.observe(item);
  });
})();
