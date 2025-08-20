// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple scroll reveal using IntersectionObserver
const observer = new IntersectionObserver(
  entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Smooth scroll for internal links
const links = document.querySelectorAll('a[href^="#"]');
for (const link of links) {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
}

// Progress bars: animate when they reveal in viewport
const barObserver = new IntersectionObserver((entries, obs) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const skillLevel = bar.getAttribute('data-skill');
      if (skillLevel) bar.style.width = skillLevel + '%';
      obs.unobserve(bar);
    }
  }
}, { threshold: 0.2 });

document.querySelectorAll('.skills-block .bar').forEach(bar => barObserver.observe(bar));

// Theme toggle and initialization
(function() {
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const btn = document.getElementById('themeToggle');

  const setTheme = (mode) => {
    if (mode === 'light') {
      root.setAttribute('data-theme', 'light');
      if (btn) btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
      if (metaTheme) metaTheme.setAttribute('content', '#ffffff');
      localStorage.setItem('theme', 'light');
    } else {
      root.removeAttribute('data-theme'); // default = dark
      if (btn) btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
      if (metaTheme) metaTheme.setAttribute('content', '#0b1323');
      localStorage.setItem('theme', 'dark');
    }
  };

  // Initialize theme from storage or system preference
  const stored = localStorage.getItem('theme');
  if (stored) {
    setTheme(stored);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    setTheme('light');
  } else {
    setTheme('dark');
  }

  // Toggle handler
  if (btn) {
    btn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      setTheme(isLight ? 'dark' : 'light');
    });
  }
})();
