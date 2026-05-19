/* ============================
   BLACK ESTATES - JS
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- STICKY NAV ---- */
  const nav = document.getElementById('mainNav');
  const topBarH = 38;
  window.addEventListener('scroll', () => {
    if (window.scrollY > topBarH) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  /* ---- MOBILE NAV TOGGLE ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    navLinks.classList.contains('open')
      ? animateBurger(spans, true)
      : animateBurger(spans, false);
  });

  function animateBurger(spans, open) {
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  }

  /* Mobile dropdown toggle */
  document.querySelectorAll('.has-dropdown').forEach(item => {
    item.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.stopPropagation();
        item.classList.toggle('open');
      }
    });
  });

  /* Close nav on outside click */
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      navLinks.classList.remove('open');
      animateBurger(navToggle.querySelectorAll('span'), false);
    }
  });

  /* ---- SCROLL REVEAL ---- */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  /* ---- COUNTER ANIMATION ---- */
  const stats = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        stats.forEach(stat => animateCounter(stat));
      }
    });
  }, { threshold: 0.5 });

  const celebrateSection = document.querySelector('.section-celebrate');
  if (celebrateSection) counterObserver.observe(celebrateSection);

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();
    const suffix = el.dataset.target === '98' ? '' : '+';

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      el.textContent = Math.floor(eased * target).toLocaleString() + (progress === 1 ? suffix : '');
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  /* ---- ACCORDION ---- */
  document.querySelectorAll('.accord-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.accord-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });

      // Open clicked if it was closed
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---- TESTIMONIAL SLIDER ---- */
  const track = document.getElementById('testimonialTrack');
  const dots  = document.querySelectorAll('.dot');
  let current = 0;
  let autoTimer;

  function goToSlide(idx) {
    current = idx;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.idx, 10));
      resetAutoPlay();
    });
  });

  function nextSlide() {
    goToSlide((current + 1) % dots.length);
  }

  function startAutoPlay() {
    autoTimer = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(autoTimer);
    startAutoPlay();
  }

  startAutoPlay();

  /* Touch swipe for slider */
  let touchStartX = 0;
  const slider = document.getElementById('testimonialSlider');
  if (slider) {
    slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        diff > 0
          ? goToSlide((current + 1) % dots.length)
          : goToSlide((current - 1 + dots.length) % dots.length);
        resetAutoPlay();
      }
    });
  }

  /* ---- BACK TO TOP ---- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- HERO VIDEO FALLBACK ---- */
  const heroVideo = document.getElementById('heroVideo');
  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      const hero = document.querySelector('.hero-video-wrap');
      hero.style.background = 'linear-gradient(135deg, #1a1718 0%, #3d3935 100%)';
      heroVideo.style.display = 'none';
    });
  }

  /* ---- SMOOTH ANCHOR SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile nav if open
        navLinks.classList.remove('open');
        animateBurger(navToggle.querySelectorAll('span'), false);
      }
    });
  });

  /* ---- PARALLAX on hero ---- */
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    if (heroContent && window.scrollY < window.innerHeight) {
      heroContent.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      heroContent.style.opacity = 1 - window.scrollY / (window.innerHeight * 0.7);
    }
  }, { passive: true });

});
