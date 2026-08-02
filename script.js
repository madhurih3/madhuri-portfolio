/* ==========================================================================
   MADHURI H — PORTFOLIO SCRIPT
   Vanilla JS: loader, typing effect, scroll reveal, navbar, counters,
   skill bars, mobile nav, contact form, scroll-to-top, cursor glow.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     1. LOADER
     Small boot-sequence style loader, then fade out.
     ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loaderText');
  const bootMessage = 'booting portfolio...';
  let bootIndex = 0;

  function typeBootMessage() {
    if (bootIndex <= bootMessage.length) {
      loaderText.textContent = bootMessage.slice(0, bootIndex);
      bootIndex++;
      setTimeout(typeBootMessage, 35);
    } else {
      setTimeout(() => {
        loader.classList.add('loader-hidden');
        document.body.classList.remove('is-loading');
      }, 350);
    }
  }
  typeBootMessage();

  /* ------------------------------------------------------------------
     2. NAVBAR: scroll state + mobile toggle + active link tracking
     ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  function handleNavbarScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a link is clicked
  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Highlight active nav link based on section in view
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinkItems.forEach((link) => {
      link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ------------------------------------------------------------------
     3. TYPING ANIMATION (hero tagline)
     ------------------------------------------------------------------ */
  const typedTextEl = document.getElementById('typed-text');
  const typingPhrases = [
    'Aspiring Software Engineer',
    'Java Developer',
    'Problem Solver',
    'DSA Enthusiast'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = typingPhrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      typedTextEl.textContent = currentPhrase.slice(0, charIndex);
      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      charIndex--;
      typedTextEl.textContent = currentPhrase.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      }
    }

    const speed = isDeleting ? 35 : 65;
    setTimeout(typeLoop, speed);
  }
  typeLoop();

  /* ------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATION (IntersectionObserver)
     ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------
     5. ANIMATED STAT COUNTERS (About section)
     ------------------------------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = target * eased;
      el.textContent = isDecimal ? value.toFixed(2) : Math.round(value);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(2) : target;
      }
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach((el) => counterObserver.observe(el));

  /* ------------------------------------------------------------------
     6. ANIMATED SKILL PROGRESS BARS
     ------------------------------------------------------------------ */
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = `${bar.dataset.width}%`;
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach((bar) => skillObserver.observe(bar));

  /* ------------------------------------------------------------------
     7. SCROLL TO TOP BUTTON
     ------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------
     8. AMBIENT CURSOR GLOW (desktop hover only)
     ------------------------------------------------------------------ */
  const cursorGlow = document.getElementById('cursorGlow');
  const supportsHover = window.matchMedia('(hover: hover)').matches;

  if (supportsHover && cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  /* ------------------------------------------------------------------
     9. CONTACT FORM (front-end only demo handling)
     Note: this does not send real emails. To make it functional, wire
     it up to a backend endpoint or a service like Formspree/EmailJS.
     ------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();

      formStatus.textContent = `Thanks${name ? ', ' + name : ''}! Your message has been captured locally — connect a backend or Formspree/EmailJS to send it for real.`;
      contactForm.reset();

      setTimeout(() => {
        formStatus.textContent = '';
      }, 6000);
    });
  }

  /* ------------------------------------------------------------------
     10. FOOTER YEAR
     ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
