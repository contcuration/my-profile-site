// Typing Animation
function initTypingAnimation() {
  const text = 'Frontend Developer';
  const element = document.getElementById('typing-text');
  let index = 0;

  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, 80);
    }
  }

  type();
}

// Intersection Observer for Fade In Animation
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  document.querySelectorAll('.fade-in').forEach((el) => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// Navigation Active Link Highlight
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const navLinksArray = Array.from(navLinks);

  const scrollPosition = window.scrollY + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinksArray.forEach((link) => {
        link.classList.remove('active');
      });

      const activeLink = navLinksArray.find(
        (link) => link.getAttribute('href') === `#${section.id}`
      );
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}

// Navbar Scroll Effect
function initNavbarScrollEffect() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Mobile Menu Toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Smooth Scroll for Navigation Links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Only prevent default for section links, not external links
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        updateActiveNavLink();
      }
    });
  });
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', () => {
  initTypingAnimation();
  initScrollAnimations();
  initNavbarScrollEffect();
  initMobileMenu();
  initSmoothScroll();

  // Update active nav link on scroll
  window.addEventListener('scroll', updateActiveNavLink);
});

// Handle page visibility to restart animations if needed
document.addEventListener('visibilitychange', () => {
  if (document.hidden === false) {
    // Page is now visible
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});
