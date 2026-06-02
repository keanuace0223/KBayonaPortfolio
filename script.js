// ============================================
// Director Portfolio – Main Script
// Vanilla JS · No frameworks · No dependencies
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────────
  // 1. MOBILE NAV TOGGLE
  // ──────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    // Toggle mobile menu open / close
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when any nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ──────────────────────────────────────────
  // 2. STICKY NAVBAR ACTIVE STATE
  // ──────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navbar   = document.querySelector('nav') || document.querySelector('.navbar');

  const highlightNavOnScroll = () => {
    const scrollY = window.scrollY;

    // Add 'scrolled' class to navbar when user scrolls past 50px
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 50);
    }

    // Determine which section is currently in view
    sections.forEach(section => {
      const sectionTop    = section.offsetTop - 200; // 200px offset
      const sectionHeight = section.offsetHeight;
      const sectionId     = section.getAttribute('id');

      // Find matching nav link
      const correspondingLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

      if (correspondingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          correspondingLink.classList.add('active');
        } else {
          correspondingLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll);
  highlightNavOnScroll(); // Run once on load

  // ──────────────────────────────────────────
  // 3. SMOOTH SCROLL
  // ──────────────────────────────────────────
  const NAVBAR_HEIGHT = 70;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return; // Ignore bare "#" links

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const targetPosition = targetEl.offsetTop - NAVBAR_HEIGHT;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  // ──────────────────────────────────────────
  // 4. TYPING EFFECT
  // ──────────────────────────────────────────
  const typedTextEl = document.getElementById('typed-text');

  if (typedTextEl) {
    const words    = ['OBS Operator', 'Live Director', 'Esports Caster', 'IT Developer'];
    let wordIndex  = 0;
    let charIndex  = 0;
    let isDeleting = false;

    const TYPE_SPEED   = 80;   // ms per character when typing
    const DELETE_SPEED = 40;   // ms per character when deleting
    const PAUSE_AFTER  = 2000; // ms pause after word is fully typed
    const PAUSE_BEFORE = 500;  // ms pause before typing next word

    const type = () => {
      const currentWord = words[wordIndex];

      if (!isDeleting) {
        // Typing forward
        typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
          // Word fully typed – pause then start deleting
          isDeleting = true;
          setTimeout(type, PAUSE_AFTER);
          return;
        }

        setTimeout(type, TYPE_SPEED);
      } else {
        // Deleting backward
        typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          // Word fully deleted – move to next word
          isDeleting = false;
          wordIndex  = (wordIndex + 1) % words.length;
          setTimeout(type, PAUSE_BEFORE);
          return;
        }

        setTimeout(type, DELETE_SPEED);
      }
    };

    // Kick off the typing loop
    type();
  }

  // ──────────────────────────────────────────
  // 5. PARTICLES BACKGROUND
  // ──────────────────────────────────────────
  const canvas = document.getElementById('particles-canvas');

  if (canvas) {
    const ctx = canvas.getContext('2d');

    // Resize canvas to fill window
    const resizeCanvas = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle configuration
    const PARTICLE_COUNT  = 80;
    const CONNECTION_DIST = 120;
    const particles       = [];

    // Particle colors (low-opacity purple / cyan)
    const particleColors = [
      'rgba(108, 99, 255, 0.3)',
      'rgba(0, 212, 255, 0.3)'
    ];

    // Create particles with random properties
    const createParticles = () => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x:      Math.random() * canvas.width,
          y:      Math.random() * canvas.height,
          radius: Math.random() * 2 + 1,          // 1–3px
          vx:     (Math.random() - 0.5) * 0.6,    // slow random velocity
          vy:     (Math.random() - 0.5) * 0.6,
          color:  particleColors[Math.floor(Math.random() * particleColors.length)]
        });
      }
    };

    createParticles();

    // Animation loop
    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0)             p.x = canvas.width;
        if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0)             p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Draw lines to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx    = p.x - other.x;
          const dy    = p.y - other.y;
          const dist  = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            // Opacity fades with distance
            const opacity = 1 - dist / CONNECTION_DIST;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${opacity * 0.15})`;
            ctx.lineWidth   = 0.5;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animateParticles);
    };

    animateParticles();
  }

  // ──────────────────────────────────────────
  // 6. SCROLL REVEAL (IntersectionObserver)
  // ──────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal-element');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Unobserve for performance
        }
      });
    }, {
      threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ──────────────────────────────────────────
  // 7. CONTACT FORM MAILTO
  // ──────────────────────────────────────────
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect field values
      const name    = contactForm.querySelector('[name="name"]')?.value    || '';
      const email   = contactForm.querySelector('[name="email"]')?.value   || '';
      const message = contactForm.querySelector('[name="message"]')?.value || '';

      // Build mailto link
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body    = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      window.location.href = `mailto:keanuacebayona@gmail.com?subject=${subject}&body=${body}`;
    });
  }

}); // end DOMContentLoaded
