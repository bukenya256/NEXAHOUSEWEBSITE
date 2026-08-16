// ============ Nav scroll state ============
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => {
    if (window.scrollY > 30) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ============ Mobile menu ============
const toggle = document.querySelector('.nav-toggle');
const panel = document.querySelector('.mobile-panel');
if (toggle && panel) {
  toggle.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    panel.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

// ============ Scroll reveal ============
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ============ Footer year ============
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());

// ============ Book Us form -> WhatsApp ============
const WHATSAPP_NUMBER = '256743057240'; // international format, no + or leading 0

const bookForm = document.getElementById('book-form');
if (bookForm) {
  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = bookForm.name.value.trim();
    const eventType = bookForm.eventType.value.trim();
    const location = bookForm.location.value.trim();
    const description = bookForm.description.value.trim();

    if (!name || !eventType || !location || !description) {
      bookForm.reportValidity();
      return;
    }

    const lines = [
      'Hello Nexa House, I would like to book you for an event.',
      '',
      `*Name:* ${name}`,
      `*Type of event:* ${eventType}`,
      `*Location:* ${location}`,
      `*Description:* ${description}`
    ];

    const message = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank', 'noopener');
  });
}
