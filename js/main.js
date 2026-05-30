/* ============================================
   PREMIUM PORTFOLIO JS - Sanskar Suryavanshi
   ============================================ */

(function () {
  'use strict';

  // ========== DOM ELEMENTS ==========
  const DOM = {
    loader: document.getElementById('loader'),
    navbar: document.getElementById('navbar'),
    navToggle: document.getElementById('navToggle'),
    navMenu: document.getElementById('navMenu'),
    navLinks: document.querySelectorAll('.nav-link'),
    scrollProgress: document.getElementById('scrollProgress'),
    scrollTop: document.getElementById('scrollTop'),
    typingText: document.getElementById('typingText'),
    particleCanvas: document.getElementById('particleCanvas'),
    contactForm: document.getElementById('contactForm'),
    newsletterForm: document.getElementById('newsletterForm'),
    testimonialTrack: document.getElementById('testimonialTrack'),
    testimonialPrev: document.getElementById('testimonialPrev'),
    testimonialNext: document.getElementById('testimonialNext'),
    testimonialDots: document.getElementById('testimonialDots'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    projectCards: document.querySelectorAll('.project-card'),
    revealElements: document.querySelectorAll('.reveal'),
    counterElements: document.querySelectorAll('.counter'),
    skillProgressBars: document.querySelectorAll('.skill-progress'),
    scrolledSections: document.querySelectorAll('section[id]')
  };

  // ========== LOADING SCREEN ==========
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
      }, 800);
    });
  }

  // ========== PARTICLES ==========
  function initParticles() {
    const canvas = DOM.particleCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.opacityChange = (Math.random() - 0.5) * 0.005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity += this.opacityChange;

        if (this.opacity <= 0.1 || this.opacity >= 0.6) {
          this.opacityChange *= -1;
        }

        if (this.x < -10) this.x = canvas.width + 10;
        if (this.x > canvas.width + 10) this.x = -10;
        if (this.y < -10) this.y = canvas.height + 10;
        if (this.y > canvas.height + 10) this.y = -10;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
        ctx.fill();
      }
    }

    function init() {
      resize();
      particles = [];
      const particleCount = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 100);
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationId = requestAnimationFrame(animate);
    }

    resize();
    init();
    animate();

    window.addEventListener('resize', () => {
      resize();
      init();
    });
  }

  // ========== TYPING EFFECT ==========
  function initTypingEffect() {
    const textEl = DOM.typingText;
    if (!textEl) return;

    const words = [
      'Full Stack Developer',
      'AI Enthusiast',
      'Problem Solver',
      'UI/UX Designer',
      'Tech Innovator'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        textEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        textEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 300;
      }

      setTimeout(type, typingSpeed);
    }

    setTimeout(type, 500);
  }

  // ========== NAVBAR ==========
  function initNavbar() {
    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 50) {
        DOM.navbar.classList.add('scrolled');
      } else {
        DOM.navbar.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
      updateActiveNavLink();
      updateScrollProgress();
      updateScrollTop();
    });

    // Mobile toggle
    DOM.navToggle.addEventListener('click', () => {
      DOM.navToggle.classList.toggle('active');
      DOM.navMenu.classList.toggle('active');
      document.body.style.overflow = DOM.navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    DOM.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        DOM.navToggle.classList.remove('active');
        DOM.navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
      if (DOM.navMenu.classList.contains('active') &&
          !DOM.navMenu.contains(e.target) &&
          !DOM.navToggle.contains(e.target)) {
        DOM.navToggle.classList.remove('active');
        DOM.navMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 100;

    DOM.scrolledSections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        DOM.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ========== SCROLL PROGRESS ==========
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    DOM.scrollProgress.style.width = progress + '%';
  }

  // ========== SCROLL TO TOP ==========
  function updateScrollTop() {
    if (window.scrollY > 500) {
      DOM.scrollTop.classList.add('visible');
    } else {
      DOM.scrollTop.classList.remove('visible');
    }
  }

  function initScrollTop() {
    DOM.scrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== REVEAL ON SCROLL ==========
  function initReveal() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    DOM.revealElements.forEach(el => observer.observe(el));
  }

  // ========== COUNTER ANIMATION ==========
  function initCounters() {
    const observerOptions = {
      root: null,
      threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    DOM.counterElements.forEach(counter => observer.observe(counter));
  }

  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();
    const startValue = 0;

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startValue + (target - startValue) * eased);

      counter.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  // ========== SKILL PROGRESS BARS ==========
  function initSkillBars() {
    const observerOptions = {
      root: null,
      threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const progressBars = entry.target.querySelectorAll('.skill-progress');
          progressBars.forEach(bar => {
            const percent = bar.parentElement.parentElement.getAttribute('data-percent');
            bar.style.width = percent + '%';
          });
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.skill-category').forEach(cat => observer.observe(cat));
  }

  // ========== PROJECT FILTER ==========
  function initProjectFilter() {
    DOM.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active state
        DOM.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        DOM.projectCards.forEach(card => {
          const category = card.getAttribute('data-category');

          if (filter === 'all' || category.includes(filter)) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ========== PROJECT TILT EFFECT ==========
  function initTiltEffect() {
    DOM.projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / centerY * -5;
        const rotateY = (x - centerX) / centerX * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
      });
    });
  }

  // ========== TESTIMONIAL CAROUSEL ==========
  function initTestimonials() {
    const track = DOM.testimonialTrack;
    const cards = track ? track.querySelectorAll('.testimonial-card') : [];
    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    let autoPlayInterval;

    function createDots() {
      DOM.testimonialDots.innerHTML = '';
      cards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        DOM.testimonialDots.appendChild(dot);
      });
    }

    function updateDots() {
      const dots = DOM.testimonialDots.querySelectorAll('.testimonial-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      updateDots();
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % cards.length;
      goToSlide(currentIndex);
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      goToSlide(currentIndex);
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
      }
    }

    DOM.testimonialPrev.addEventListener('click', () => {
      prevSlide();
      startAutoPlay();
    });

    DOM.testimonialNext.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });

    // Pause on hover
    DOM.testimonialTrack.addEventListener('mouseenter', stopAutoPlay);
    DOM.testimonialTrack.addEventListener('mouseleave', startAutoPlay);

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoPlay();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
      startAutoPlay();
    });

    createDots();
    startAutoPlay();
  }

  // ========== CONTACT FORM VALIDATION ==========
  function initContactForm() {
    if (!DOM.contactForm) return;

    const validators = {
      name: {
        validate: (val) => val.trim().length >= 2,
        message: 'Please enter your name (min 2 characters)'
      },
      email: {
        validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        message: 'Please enter a valid email address'
      },
      subject: {
        validate: (val) => val.trim().length >= 3,
        message: 'Please enter a subject (min 3 characters)'
      },
      message: {
        validate: (val) => val.trim().length >= 10,
        message: 'Please enter your message (min 10 characters)'
      }
    };

    // Real-time validation
    DOM.contactForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        const fieldName = input.name;

        if (validators[fieldName] && input.value.length > 0) {
          if (validators[fieldName].validate(input.value)) {
            group.classList.remove('error');
          } else {
            group.classList.add('error');
          }
        } else if (input.value.length > 0) {
          group.classList.remove('error');
        }
      });

      input.addEventListener('blur', () => {
        const group = input.closest('.form-group');
        const fieldName = input.name;

        if (validators[fieldName] && input.value.trim() === '') {
          group.classList.add('error');
        }
      });
    });

    // Form submission
    DOM.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      Object.keys(validators).forEach(fieldName => {
        const input = DOM.contactForm.querySelector(`[name="${fieldName}"]`);
        const group = input.closest('.form-group');

        if (!validators[fieldName].validate(input.value)) {
          group.classList.add('error');
          isValid = false;
        } else {
          group.classList.remove('error');
        }
      });

      if (isValid) {
        // Success state
        const submitBtn = DOM.contactForm.querySelector('.btn-submit');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Message Sent!</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
        submitBtn.disabled = true;

        DOM.contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalHTML;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 3000);
      }
    });
  }

  // ========== NEWSLETTER FORM ==========
  function initNewsletterForm() {
    if (!DOM.newsletterForm) return;

    DOM.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = DOM.newsletterForm.querySelector('input');
      const button = DOM.newsletterForm.querySelector('button');

      if (input.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        const originalIcon = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i>';
        button.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
        button.disabled = true;
        input.value = '';

        setTimeout(() => {
          button.innerHTML = originalIcon;
          button.style.background = '';
          button.disabled = false;
        }, 3000);
      }
    });
  }

  // ========== SMOOTH SCROLL FOR SAFARI ==========
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
          const targetPosition = target.offsetTop - navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ========== KEYBOARD ACCESSIBILITY ==========
  function initAccessibility() {
    // Add keyboard support for filter buttons
    DOM.filterBtns.forEach(btn => {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  // ========== INIT ==========
  function init() {
    initLoader();
    initParticles();
    initTypingEffect();
    initNavbar();
    initReveal();
    initCounters();
    initSkillBars();
    initProjectFilter();
    initTiltEffect();
    initTestimonials();
    initContactForm();
    initNewsletterForm();
    initSmoothScroll();
    initScrollTop();
    initAccessibility();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();