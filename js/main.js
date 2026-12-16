/**
 * Sahil Singh - Portfolio Main JavaScript
 * Handles typing animation, skill filters, CV modal, theme toggle, copy-to-clipboard,
 * scroll observers, and interactive micro-interactions.
 */
document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initRainbowBackgroundCycle();
  initThemeToggle();
  initNavbarScroll();
  initSkillsFilter();
  initCvModal();
  initCopyButtons();
  initStatsObserver();
  initContactForm();
  initBackToTop();
  initMobileMenu();
  updateCurrentYear();
});

/* ==========================================================================
   1. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const typewriterElem = document.getElementById('typewriter');
  if (!typewriterElem) return;

  const roles = [
    'AI/ML Engineer',
    'Competitive Coder (70+ DSA)',
    'Problem Solver & Builder',
    'AI & Machine Learning Developer'
  ];

  const roleColors = [
    '#6ee7b7',
    '#67e8f9',
    '#fde047',
    '#f0abfc'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  typewriterElem.style.color = roleColors[0];

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElem.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typewriterElem.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typewriterElem.style.color = roleColors[roleIndex];
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   2. THEME SWITCHER (DARK / LIGHT)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('theme-icon-sun');
  const moonIcon = document.getElementById('theme-icon-moon');
  const htmlDoc = document.documentElement;

  // Retrieve saved theme or default to dark
  const savedTheme = localStorage.getItem('mk_portfolio_theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlDoc.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }

  function setTheme(theme) {
    htmlDoc.setAttribute('data-theme', theme);
    localStorage.setItem('mk_portfolio_theme', theme);

    if (theme === 'light') {
      if (sunIcon) sunIcon.style.display = 'block';
      if (moonIcon) moonIcon.style.display = 'none';
    } else {
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'block';
    }
  }
}

/* ==========================================================================
   3. NAVBAR & SCROLL SPY
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar background blur elevation
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Scroll spy active link updater
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Smooth scroll and close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const menu = document.getElementById('nav-links');
      if (menu && menu.classList.contains('mobile-open')) {
        menu.classList.remove('mobile-open');
      }
    });
  });
}

/* ==========================================================================
   4. SKILLS CATEGORY FILTER
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}

/* ==========================================================================
   5. INTERACTIVE CV / RESUME MODAL
   ========================================================================== */
function initCvModal() {
  const modal = document.getElementById('cv-modal');
  const openButtons = [
    document.getElementById('open-cv-modal-nav'),
    document.getElementById('hero-cv-btn'),
    document.getElementById('social-cv-trigger'),
    document.getElementById('footer-cv-link')
  ].filter(Boolean);
  const closeBtn = document.getElementById('close-cv-modal');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  function openModal() {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   6. CLICK TO COPY TO CLIPBOARD
   ========================================================================== */
function initCopyButtons() {
  const copyElements = document.querySelectorAll('.copyable-pill');

  copyElements.forEach(el => {
    el.addEventListener('click', async () => {
      const textToCopy = el.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback
          const textArea = document.createElement('textarea');
          textArea.value = textToCopy;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          textArea.remove();
        }

        showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
      } catch (err) {
        console.error('Failed to copy: ', err);
        showToast(`Unable to copy automatically. Text: ${textToCopy}`, 'info');
      }
    });
  });
}

/* ==========================================================================
   7. STATS COUNTER ANIMATION
   ========================================================================== */
function initStatsObserver() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'), 10);
        animateCount(entry.target, target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => observer.observe(stat));

  function animateCount(elem, target) {
    let current = 0;
    const duration = 1500;
    const stepTime = Math.abs(Math.floor(duration / target)) || 30;

    const timer = setInterval(() => {
      current += Math.ceil(target / 40) || 1;
      if (current >= target) {
        current = target;
        elem.textContent = target === 70 ? `${target}+` : `${target}+`;
        clearInterval(timer);
      } else {
        elem.textContent = target === 70 ? `${current}+` : `${current}`;
      }
    }, stepTime);
  }
}

/* ==========================================================================
   8. CONTACT FORM INTERACTION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-contact-btn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name')?.value || 'Friend';
    const email = document.getElementById('contact-email')?.value || '';
    const message = document.getElementById('contact-message')?.value || '';

    if (!email || !message) {
      showToast('Please fill out all required fields.', 'info');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
          <line x1="12" y1="2" x2="12" y2="6"></line>
          <line x1="12" y1="18" x2="12" y2="22"></line>
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
          <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
          <line x1="2" y1="12" x2="6" y2="12"></line>
          <line x1="18" y1="12" x2="22" y2="12"></line>
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
          <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
        </svg>
        <span>Sending...</span>
      `;
    }

    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
          <span>Send Message</span>
        `;
      }
      form.reset();
      showToast(`Thank you, ${name}! Your message has been noted. Sahil will reply soon.`, 'success');
    }, 1000);
  });
}

/* ==========================================================================
   9. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   10. MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
  }
}
/* ==========================================================================
   11. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
  
  const icon = type === 'success' 
    ? `<svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
    : `<svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function updateCurrentYear() {
  const yearSpan = document.getElementById('year-span');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/* ==========================================================================
   12. AUTOMATIC RAINBOW BACKGROUND CYCLER (EVERY 3 SECONDS)
   ========================================================================== */
function initRainbowBackgroundCycle() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const vividColors = [
    '#450a0a',
    '#7c2d12',
    '#713f12',
    '#064e3b',
    '#164e63',
    '#1e3a8a',
    '#3b0764',
    '#701a75'
  ];

  const lightColors = [
    '#7f1d1d',
    '#9a3412',
    '#854d0e',
    '#065f46',
    '#155e75',
    '#1e40af',
    '#581c87',
    '#831843'
  ];

  const positions = [
    '0% 0%',
    '50% 25%',
    '100% 50%',
    '50% 100%',
    '0% 75%',
    '25% 50%',
    '75% 25%',
    '100% 100%'
  ];

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  let stepIndex = 0;

  function applyBackgroundStep() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const palette = isLight ? lightColors : vividColors;
    const nextColor = palette[stepIndex];

    document.body.style.backgroundColor = nextColor;
    document.body.style.backgroundPosition = positions[stepIndex];
    if (themeMeta) {
      themeMeta.setAttribute('content', nextColor);
    }
  }

  applyBackgroundStep();

  setInterval(() => {
    stepIndex = (stepIndex + 1) % vividColors.length;
    applyBackgroundStep();
  }, 3000);
}