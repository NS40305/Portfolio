/* ==========================================================================
   MAIN.JS — Portfolio Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. CURSOR GLOW
     ------------------------------------------------------------------ */
  const glow = document.getElementById('cursorGlow');

  if (glow && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      if (!glow.classList.contains('visible')) glow.classList.add('visible');
    });

    document.addEventListener('mouseleave', () => {
      glow.classList.remove('visible');
    });
  }

  /* ------------------------------------------------------------------
     2. NAVIGATION — Scroll Effect
     ------------------------------------------------------------------ */
  const nav = document.getElementById('nav');

  function updateNav() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ------------------------------------------------------------------
     3. NAVIGATION — Mobile Hamburger
     ------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ------------------------------------------------------------------
     4. ACTIVE NAV LINK HIGHLIGHT
     ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link');

  function highlightNav() {
    const scrollY = window.scrollY + window.innerHeight / 3;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinkEls.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

  /* ------------------------------------------------------------------
     5. SCROLL ANIMATIONS — Intersection Observer
     ------------------------------------------------------------------ */
  const animatedEls = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything
    animatedEls.forEach((el) => el.classList.add('animated'));
  }

  /* ------------------------------------------------------------------
     6. TYPING ANIMATION — Looping Multi-Text
     ------------------------------------------------------------------ */
  const taglineEl = document.getElementById('tagline');
  const phrases = [
    'Designer. Animator. Creative Thinker.',
    'Bringing Ideas to Life Through Motion.',
    'Interactive Design & Animation.',
    'Building Digital Experiences.',
    'TypeScript · Next.js · HTML/CSS'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 60;
  const deleteSpeed = 35;
  const pauseAfterType = 2000;
  const pauseAfterDelete = 500;

  function typeLoop() {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      // Typing
      taglineEl.innerHTML =
        current.slice(0, charIndex) + '<span class="cursor"></span>';
      charIndex++;

      if (charIndex > current.length) {
        // Finished typing — pause then start deleting
        isDeleting = true;
        setTimeout(typeLoop, pauseAfterType);
        return;
      }
      setTimeout(typeLoop, typeSpeed);
    } else {
      // Deleting
      charIndex--;
      taglineEl.innerHTML =
        current.slice(0, charIndex) + '<span class="cursor"></span>';

      if (charIndex === 0) {
        // Finished deleting — move to next phrase
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeLoop, pauseAfterDelete);
        return;
      }
      setTimeout(typeLoop, deleteSpeed);
    }
  }

  // Start typing after a short delay
  setTimeout(typeLoop, 800);
})();
