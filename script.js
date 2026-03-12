// ============================================
// NAV: scroll effect + mobile menu toggle
// ============================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ============================================
// SCROLL REVEAL
// ============================================
const revealElements = document.querySelectorAll('.exp-card, .edu-card, .about-grid, .contact-item, .languages-block');

revealElements.forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.revealDelay || 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

// Stagger exp cards
document.querySelectorAll('.exp-card').forEach((el, i) => {
  el.dataset.revealDelay = i * 120;
});

// Stagger edu cards
document.querySelectorAll('.edu-card').forEach((el, i) => {
  el.dataset.revealDelay = i * 100;
});

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// LANGUAGE BAR ANIMATIONS
// ============================================
const langObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.lang-bar-fill').forEach(bar => {
        bar.classList.add('animated');
      });
      langObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const langBlock = document.querySelector('.languages-block');
if (langBlock) langObserver.observe(langBlock);

// ============================================
// ACTIVE NAV LINK (scroll spy)
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--teal)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));

// ============================================
// SKILL PILL HOVER STAGGER (mouse proximity)
// ============================================
const pills = document.querySelectorAll('.skill-pill');

pills.forEach(pill => {
  pill.addEventListener('mouseenter', () => {
    pills.forEach((other, i) => {
      const dist = Math.abs([...pills].indexOf(pill) - i);
      if (dist > 0 && dist <= 2) {
        other.style.transform = `scale(${1 - dist * 0.02})`;
        other.style.opacity = `${1 - dist * 0.1}`;
      }
    });
  });

  pill.addEventListener('mouseleave', () => {
    pills.forEach(other => {
      other.style.transform = '';
      other.style.opacity = '';
    });
  });
});
