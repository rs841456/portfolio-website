/* ============================================
   Rajan Kumar Portfolio - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- Theme toggle ---
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-theme');
  const syncThemeIcon = () => {
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  if (themeToggle) {
    syncThemeIcon();
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      localStorage.setItem('portfolio-theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
      syncThemeIcon();
    });
  }

  // --- Project filters ---
  const projectFilters = document.querySelectorAll('.project-filter');
  const projectItems = document.querySelectorAll('.project-item');
  projectFilters.forEach(button => {
    button.addEventListener('click', () => {
      projectFilters.forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      projectItems.forEach(item => {
        const categories = item.dataset.category || '';
        item.classList.toggle('hidden-project', filter !== 'all' && !categories.includes(filter));
      });
    });
  });

  // --- Scroll progress bar ---
  const scrollProgress = document.getElementById('scrollProgress');
  const updateScrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    scrollProgress.style.width = progress + '%';
    const ring = document.querySelector('.scroll-ring-progress');
    if (ring) ring.style.strokeDashoffset = String(132 - (132 * progress / 100));
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // --- Subtle hero photo parallax ---
  const hero = document.getElementById('home');
  const heroPhoto = document.querySelector('.hero-photo-ring');
  if (hero && heroPhoto && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('mousemove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      heroPhoto.style.setProperty('--parallax-x', (x * 8).toFixed(2) + 'px');
      heroPhoto.style.setProperty('--parallax-y', (y * 8).toFixed(2) + 'px');
      heroPhoto.style.marginLeft = 'var(--parallax-x)';
      heroPhoto.style.marginTop = 'var(--parallax-y)';
    });
    hero.addEventListener('mouseleave', () => {
      heroPhoto.style.marginLeft = '0';
      heroPhoto.style.marginTop = '0';
    });
  }

  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Active navigation item for the current page ---
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .mobile-page-nav .mobile-nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split('#')[0];
    const isCurrentPage = linkPage === currentPage;
    link.classList.toggle('active', isCurrentPage);
    if (isCurrentPage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  // --- Scroll to top button ---
  const scrollBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) scrollBtn.classList.add('show');
    else scrollBtn.classList.remove('show');
  });
  scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // --- Close mobile menu on link click ---
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const toggler = document.querySelector('.navbar-toggler');
      const collapse = document.getElementById('navbarNav');
      if (collapse.classList.contains('show')) {
        toggler.click();
      }
    });
  });

  // --- Animated counters in hero ---
  function animateCounter(el, target) {
    let count = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      count += step;
      if (count >= target) { el.textContent = target; clearInterval(timer); }
      else el.textContent = count;
    }, 40);
  }

  // --- Skill cards staggered animation (Intersection Observer) ---
  const skillCards = document.querySelectorAll('.skill-card, .soft-skill-card, .project-card, .cert-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 80 * (entry.target.dataset.delay || 0));
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  skillCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    card.dataset.delay = i % 6;
    cardObserver.observe(card);
  });

  // --- Contact form ---
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

  // --- Typing animation for hero role ---
  const roles = ['Aspiring Data Analyst', 'Power BI Developer', 'SQL Enthusiast', 'Python Learner'];
  let rIdx = 0, cIdx = 0, deleting = false;
  const typingEl = document.getElementById('typingRole');
  function type() {
    if (!typingEl) return;
    const current = roles[rIdx];
    if (!deleting) {
      typingEl.textContent = current.substring(0, cIdx + 1);
      cIdx++;
      if (cIdx === current.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      typingEl.textContent = current.substring(0, cIdx - 1);
      cIdx--;
      if (cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();

});
