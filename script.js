/* ================================================================
   PORTFOLIO — script.js
   Handles: navbar scroll, mobile menu, scroll reveal,
            active nav link, contact form, back-to-top
================================================================ */

/* ── 1. Wait for DOM to be ready ── */
document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     NAVBAR — add "scrolled" class after user scrolls 50px
  ============================================================ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load in case page is already scrolled


  /* ============================================================
     MOBILE HAMBURGER MENU — toggle open/close
  ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    // Accessibility: update aria-expanded
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });


  /* ============================================================
     ACTIVE NAV LINK — highlight link matching current section
  ============================================================ */
  const sections  = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    let currentId = '';
    const scrollPos = window.scrollY + 120; // offset for fixed nav

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute('id');
      }
    });

    allLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${currentId}`
      );
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink(); // run once on load


  /* ============================================================
     SCROLL REVEAL — animate elements into view using
     IntersectionObserver (no external library needed)
  ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once visible, no need to keep observing
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,   // trigger when 12% of element is visible
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach(el => revealObserver.observe(el));


  /* ============================================================
     BACK-TO-TOP BUTTON — show after scrolling 400px
  ============================================================ */
  const backToTop = document.getElementById('backToTop');

  function handleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ============================================================
     CONTACT FORM — basic client-side validation + feedback
     (No backend; shows a success message on valid submission)
  ============================================================ */
  const contactForm  = document.getElementById('contactForm');
  const submitBtn    = document.getElementById('submitBtn');
  const formFeedback = document.getElementById('formFeedback');

  // Helper: show feedback message
  function showFeedback(type, message) {
    formFeedback.textContent = message;
    formFeedback.className   = `form-feedback ${type}`;
  }

  // Helper: validate a single input field
  function validateField(field) {
    const value = field.value.trim();
    if (field.required && !value) return false;
    if (field.type === 'email' && value) {
      // Simple email regex
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    return true;
  }

  // Live validation — add/remove error highlight
  contactForm.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => {
      if (!validateField(field)) {
        field.style.borderColor = '#ef4444';
      } else {
        field.style.borderColor = '';
      }
    });
    field.addEventListener('input', () => {
      field.style.borderColor = '';
    });
  });

  // Form submit handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // prevent real form submission

    // Clear previous feedback
    formFeedback.className = 'form-feedback';

    // Validate all required fields
    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');
    let   valid   = true;

    [name, email, message].forEach(field => {
      if (!validateField(field)) {
        valid = false;
        field.style.borderColor = '#ef4444';
      }
    });

    if (!valid) {
      showFeedback('error', '⚠️ Please fill in all required fields correctly.');
      return;
    }

    // Simulate sending (loading state)
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending…';

    // Fake async delay (replace with real fetch/API call if needed)
    setTimeout(() => {
      // Reset button
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Send Message';

      // Show success message
      showFeedback(
        'success',
        `✅ Thanks, ${name.value.trim()}! Your message has been received. I'll be in touch soon.`
      );

      // Reset form fields
      contactForm.reset();

      // Scroll feedback into view
      formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1400);
  });


  /* ============================================================
     SMOOTH SCROLL POLYFILL
     Ensures smooth scrolling works in older browsers that
     don't support CSS scroll-behavior
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });

}); // end DOMContentLoaded
