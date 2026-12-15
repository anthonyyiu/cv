// Cursor glow effect
const glow = document.querySelector('.cursor-glow');
if (glow) {
  let glowTimeout;
  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
    glow.style.opacity = '0.7';
    clearTimeout(glowTimeout);
    glowTimeout = setTimeout(() => { glow.style.opacity = '0'; }, 2000);
  });
}

// Dropdown hover with delay
let dropdownTimeout;
document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
  dropdown.addEventListener('mouseenter', () => {
    clearTimeout(dropdownTimeout);
    document.querySelectorAll('.nav-dropdown.open').forEach((d) => {
      if (d !== dropdown) d.classList.remove('open');
    });
    dropdown.classList.add('open');
  });
  dropdown.addEventListener('mouseleave', () => {
    dropdownTimeout = setTimeout(() => { dropdown.classList.remove('open'); }, 100);
  });
});

// Mobile menu
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');

const closeNav = () => {
  menuButton?.classList.remove('open');
  nav?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  document.querySelectorAll('.nav-dropdown.open').forEach((d) => d.classList.remove('open'));
};

if (menuButton) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.classList.toggle('open');
    nav?.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-dropdown') && !event.target.closest('.menu-toggle')) {
    document.querySelectorAll('.nav-dropdown.open').forEach((d) => d.classList.remove('open'));
  }
});

// Reveal page sections as they enter the viewport.
const revealElements = document.querySelectorAll(
  '.reveal, .project-main > *, .about-page > *, .activities-page > h1, .activities-page > h2, .activities-page > p, .projects-list > *'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.classList.remove('reveal-pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element, index) => {
    element.classList.add('reveal', 'reveal-pending');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 55}ms`);
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

// Scroll progress
const progressBar = document.querySelector('.scroll-progress');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}