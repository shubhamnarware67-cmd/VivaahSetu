/* =========================================
   VivaahSetu - Main JavaScript
   Premium Matrimonial Platform
   ========================================= */

'use strict';

// =========================================
// PAGE LOADER
// =========================================
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => { loader.style.display = 'none'; }, 600);
    }, 800);
  }
});

// =========================================
// AOS INITIALIZATION
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      delay: 0
    });
  }
});

// =========================================
// DARK MODE TOGGLE
// =========================================
const initDarkMode = () => {
  const toggleBtns = document.querySelectorAll('.dark-mode-toggle');
  const savedTheme = localStorage.getItem('vivaahsetu-theme') || 'light';
  
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('vivaahsetu-theme', theme);
    toggleBtns.forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
    });
  };

  applyTheme(savedTheme);

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });
};

// =========================================
// NAVBAR SCROLL BEHAVIOR
// =========================================
const initNavbar = () => {
  const navbar = document.querySelector('.navbar-main');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
};

// =========================================
// SCROLL PROGRESS INDICATOR
// =========================================
const initScrollProgress = () => {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
};

// =========================================
// BACK TO TOP BUTTON
// =========================================
const initBackToTop = () => {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

// =========================================
// ANIMATED COUNTERS
// =========================================
const initCounters = () => {
  const counters = document.querySelectorAll('.counter-num[data-target]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 16);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
};

// =========================================
// TYPING TEXT ANIMATION
// =========================================
const initTypingAnimation = () => {
  const el = document.querySelector('.typing-text');
  if (!el) return;

  const texts = ['Life Partner', 'Soulmate', 'Forever Bond', 'Love Story'];
  let textIdx = 0, charIdx = 0, isDeleting = false;

  const type = () => {
    const current = texts[textIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) { isDeleting = false; textIdx = (textIdx + 1) % texts.length; charIdx = 0; setTimeout(type, 500); return; }
      setTimeout(type, 60);
    } else {
      el.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) { isDeleting = true; setTimeout(type, 1800); return; }
      setTimeout(type, 100);
    }
  };
  setTimeout(type, 1000);
};

// =========================================
// FAQ ACCORDION
// =========================================
const initFAQ = () => {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
};

// =========================================
// GALLERY LIGHTBOX
// =========================================
const initLightbox = () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  if (!lightbox || !lightboxImg) return;

  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
};

// =========================================
// PROFILE CARD FAVORITES
// =========================================
const initFavorites = () => {
  document.querySelectorAll('.profile-fav').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      this.classList.toggle('active');
      const icon = this.querySelector('i');
      if (icon) {
        icon.className = this.classList.contains('active') ? 'fas fa-heart' : 'far fa-heart';
      }
    });
  });
};

// =========================================
// PROFILE VIEW TOGGLE (Grid/List)
// =========================================
const initViewToggle = () => {
  const gridBtn = document.getElementById('view-grid');
  const listBtn = document.getElementById('view-list');
  const profilesGrid = document.getElementById('profiles-grid');
  if (!gridBtn || !listBtn || !profilesGrid) return;

  gridBtn.addEventListener('click', () => {
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
    profilesGrid.classList.remove('list-view');
  });

  listBtn.addEventListener('click', () => {
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
    profilesGrid.classList.add('list-view');
  });
};

// =========================================
// BILLING TOGGLE (Monthly/Yearly)
// =========================================
const initBillingToggle = () => {
  const monthlyBtn = document.getElementById('billing-monthly');
  const yearlyBtn = document.getElementById('billing-yearly');
  if (!monthlyBtn || !yearlyBtn) return;

  const prices = {
    monthly: { gold: '999', premium: '1,999' },
    yearly: { gold: '749', premium: '1,499' }
  };

  const update = (type) => {
    const goldPrice = document.getElementById('price-gold');
    const premiumPrice = document.getElementById('price-premium');
    if (goldPrice) goldPrice.textContent = prices[type].gold;
    if (premiumPrice) premiumPrice.textContent = prices[type].premium;
    
    document.querySelectorAll('.price-period').forEach(el => {
      el.textContent = type === 'monthly' ? '/month' : '/month (billed yearly)';
    });
  };

  monthlyBtn.addEventListener('click', () => {
    monthlyBtn.classList.add('active');
    yearlyBtn.classList.remove('active');
    update('monthly');
  });

  yearlyBtn.addEventListener('click', () => {
    yearlyBtn.classList.add('active');
    monthlyBtn.classList.remove('active');
    update('yearly');
  });
};

// =========================================
// FORM VALIDATION
// =========================================
const initFormValidation = () => {
  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
      let valid = true;

      inputs.forEach(input => {
        const val = input.value.trim();
        if (!val) {
          valid = false;
          input.style.borderColor = '#dc3545';
        } else if (input.type === 'email' && !/\S+@\S+\.\S+/.test(val)) {
          valid = false;
          input.style.borderColor = '#dc3545';
        } else {
          input.style.borderColor = '';
        }
      });

      if (valid) {
        showToast('Message sent successfully! We\'ll respond within 24 hours.', 'success');
        contactForm.reset();
      } else {
        showToast('Please fill in all required fields correctly.', 'error');
      }
    });
  }

  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Login functionality coming soon!', 'info');
    });
  }

  // Register form
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('reg-password')?.value;
      const confirm = document.getElementById('reg-confirm')?.value;
      if (pass && confirm && pass !== confirm) {
        showToast('Passwords do not match!', 'error');
        return;
      }
      showToast('Registration successful! Welcome to VivaahSetu!', 'success');
    });
  }

  // Newsletter
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]')?.value;
      if (email && /\S+@\S+\.\S+/.test(email)) {
        showToast('Subscribed! Thank you for joining VivaahSetu newsletter.', 'success');
        newsletterForm.reset();
      } else {
        showToast('Please enter a valid email address.', 'error');
      }
    });
  }
};

// =========================================
// TOAST NOTIFICATION
// =========================================
const showToast = (message, type = 'success') => {
  const existing = document.querySelector('.vs-toast');
  if (existing) existing.remove();

  const colors = { success: '#28a745', error: '#dc3545', info: '#D4AF37' };
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };

  const toast = document.createElement('div');
  toast.className = 'vs-toast';
  toast.style.cssText = `
    position: fixed; top: 1.5rem; right: 1.5rem; z-index: 99999;
    background: #fff; border-left: 4px solid ${colors[type]};
    border-radius: 10px; padding: 1rem 1.5rem; min-width: 280px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.15); display: flex; align-items: center;
    gap: 0.75rem; font-family: Poppins, sans-serif; font-size: 0.875rem;
    animation: slideIn 0.3s ease; color: #2B2B2B;
  `;
  toast.innerHTML = `<i class="fas ${icons[type]}" style="color:${colors[type]};font-size:1.1rem;"></i><span>${message}</span>`;

  const style = document.createElement('style');
  style.textContent = '@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}';
  document.head.appendChild(style);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s, transform 0.3s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

// =========================================
// PASSWORD VISIBILITY TOGGLE
// =========================================
const initPasswordToggle = () => {
  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.auth-input-group')?.querySelector('input');
      if (!input) return;
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      const icon = btn.querySelector('i');
      if (icon) icon.className = isPass ? 'fas fa-eye-slash' : 'fas fa-eye';
    });
  });
};

// =========================================
// SWIPER CAROUSELS
// =========================================
const initSwipers = () => {
  if (typeof Swiper === 'undefined') return;

  // Profile Slider
  const profileSwiper = document.querySelector('.profile-swiper');
  if (profileSwiper) {
    new Swiper('.profile-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: '.profile-pagination', clickable: true },
      navigation: { nextEl: '.profile-next', prevEl: '.profile-prev' },
      breakpoints: {
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 }
      }
    });
  }

  // Stories Swiper
  const storiesSwiper = document.querySelector('.stories-swiper');
  if (storiesSwiper) {
    new Swiper('.stories-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.stories-pagination', clickable: true },
      navigation: { nextEl: '.stories-next', prevEl: '.stories-prev' },
      breakpoints: {
        768: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }
    });
  }

  // Testimonials Swiper
  const testimonialsSwiper = document.querySelector('.testimonials-swiper');
  if (testimonialsSwiper) {
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: '.testimonials-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
  }
};

// =========================================
// SMOOTH ACTIVE NAV LINK
// =========================================
const initActiveNav = () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
};

// =========================================
// SEARCH FILTER INTERACTIONS
// =========================================
const initSearchFilter = () => {
  const searchBtn = document.querySelector('.btn-search-main');
  if (!searchBtn) return;

  searchBtn.addEventListener('click', () => {
    showToast('Searching for your perfect match...', 'info');
    setTimeout(() => {
      window.location.href = 'profiles.html';
    }, 800);
  });
};

// =========================================
// COMPATIBILITY PROGRESS ANIMATION
// =========================================
const initCompatCircles = () => {
  const circles = document.querySelectorAll('.compat-circle');
  if (!circles.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = entry.target.dataset.pct || '0';
        entry.target.style.setProperty('--pct', `${pct}%`);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  circles.forEach(c => observer.observe(c));
};

// =========================================
// PROFILE CONNECT BUTTON INTERACTION
// =========================================
const initConnectBtns = () => {
  document.querySelectorAll('.btn-connect').forEach(btn => {
    btn.addEventListener('click', function() {
      const original = this.textContent;
      this.textContent = 'Request Sent!';
      this.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
      this.disabled = true;
      setTimeout(() => {
        this.textContent = original;
        this.style.background = '';
        this.disabled = false;
      }, 3000);
    });
  });
};

// =========================================
// SMOOTH HOVER RIPPLE EFFECT
// =========================================
const initRipple = () => {
  document.querySelectorAll('.btn-hero-primary, .btn-primary-luxury, .btn-gold, .btn-plan').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(0);
        background:rgba(255,255,255,0.3);border-radius:50%;width:100px;height:100px;
        animation:rippleEffect 0.6s ease forwards;pointer-events:none;
      `;
      if (getComputedStyle(this).position === 'static') this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  const style = document.createElement('style');
  style.textContent = '@keyframes rippleEffect{to{transform:translate(-50%,-50%) scale(4);opacity:0}}';
  document.head.appendChild(style);
};

// =========================================
// PROFILE FILTER (Profiles Page)
// =========================================
const initProfileFilter = () => {
  const applyBtn = document.querySelector('.btn-filter-apply');
  const resetBtn = document.querySelector('.btn-filter-reset');
  if (!applyBtn) return;

  applyBtn.addEventListener('click', () => {
    showToast('Filters applied! Showing matching profiles.', 'info');
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.querySelectorAll('.filter-group select').forEach(el => el.selectedIndex = 0);
      document.querySelectorAll('.filter-group input[type="range"]').forEach(el => el.value = el.defaultValue);
      showToast('Filters have been reset.', 'info');
    });
  }
};

// =========================================
// AGE RANGE SLIDER DISPLAY
// =========================================
const initRangeSlider = () => {
  const ageMin = document.getElementById('age-min');
  const ageMax = document.getElementById('age-max');
  const ageDisplay = document.getElementById('age-display');

  if (ageMin && ageMax && ageDisplay) {
    const update = () => {
      ageDisplay.textContent = `${ageMin.value} - ${ageMax.value} yrs`;
    };
    ageMin.addEventListener('input', update);
    ageMax.addEventListener('input', update);
    update();
  }
};

// =========================================
// INITIALIZE ALL
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initCounters();
  initTypingAnimation();
  initFAQ();
  initLightbox();
  initFavorites();
  initViewToggle();
  initBillingToggle();
  initFormValidation();
  initPasswordToggle();
  initSwipers();
  initActiveNav();
  initSearchFilter();
  initCompatCircles();
  initConnectBtns();
  initRipple();
  initProfileFilter();
  initRangeSlider();
});
