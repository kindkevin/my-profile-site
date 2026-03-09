// ============================================================
// 1. NAVBAR: Add scrolled class when page scrolled > 50px
// ============================================================
(function () {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }, { passive: true });
})();


// ============================================================
// 2. MOBILE MENU: Toggle open/close
// ============================================================
(function () {
  const toggle    = document.getElementById('menu-toggle');
  const menu      = document.getElementById('mobile-menu');
  const iconOpen  = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    iconOpen.classList.toggle('hidden', isOpen);
    iconClose.classList.toggle('hidden', !isOpen);
  });

  // Close menu when a link inside is clicked
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
    });
  });
})();


// ============================================================
// 3. SMOOTH SCROLL: Override default anchor behavior
// ============================================================
(function () {
  const NAV_HEIGHT = 72; // px — matches navbar height

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


// ============================================================
// 4. INTERSECTION OBSERVER: Reveal .reveal elements on scroll
// ============================================================
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


// ============================================================
// 5. ACTIVE NAV LINK: Highlight current section in navbar
// ============================================================
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav ul a[href^="#"]');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(link => {
          link.classList.remove('text-white');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-white');
          }
        });
      }
    });
  }, { passive: true });
})();


// ============================================================
// 6. TYPING ANIMATION for hero name
// ============================================================
(function () {
  const el   = document.getElementById('typed-name');
  const text = '강보성';
  el.textContent = '';

  let i = 0;
  const type = () => {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(type, 150);
    }
  };

  // Start after short delay for page load feel
  setTimeout(type, 400);
})();
