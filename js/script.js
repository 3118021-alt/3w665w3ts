/* ============================================
   BAND WEBSITE - script.js
   Shared JavaScript for all pages
   ============================================ */

// ---- Active Nav Link ----
(function setActiveNav() {
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    }
  });
})();

// ---- Mobile Hamburger Menu ----
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ---- Accordion (Lyrics) ----
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const body = header.nextElementSibling;
    const isOpen = header.classList.contains('open');

    // Close all
    document.querySelectorAll('.accordion-header').forEach(h => {
      h.classList.remove('open');
      h.nextElementSibling.classList.remove('open');
    });

    // Open clicked if it wasn't open
    if (!isOpen) {
      header.classList.add('open');
      body.classList.add('open');
    }
  });
});

// ---- Form Validation: Newsletter ----
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'nl-first', errorId: 'nl-first-error', msg: 'Please enter your first name.' },
      { id: 'nl-last',  errorId: 'nl-last-error',  msg: 'Please enter your last name.'  },
      { id: 'nl-email', errorId: 'nl-email-error',  msg: 'Please enter a valid email address.', isEmail: true },
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const error = document.getElementById(f.errorId);
      const val   = input.value.trim();
      let fieldOk = val.length > 0;

      if (f.isEmail && fieldOk) {
        fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }

      if (!fieldOk) {
        error.textContent = f.msg;
        error.classList.add('visible');
        input.style.borderColor = 'var(--accent-2)';
        valid = false;
      } else {
        error.classList.remove('visible');
        input.style.borderColor = '';
      }
    });

    if (valid) {
      document.getElementById('newsletter-success').classList.add('visible');
      newsletterForm.reset();
      setTimeout(() => {
        document.getElementById('newsletter-success').classList.remove('visible');
      }, 5000);
    }
  });

  // Clear error on input
  newsletterForm.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      const errId = input.id + '-error';
      const err   = document.getElementById(errId);
      if (err) err.classList.remove('visible');
    });
  });
}

// ---- Form Validation: Booking ----
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'bk-name',  errorId: 'bk-name-error',  msg: 'Please enter your name.' },
      { id: 'bk-org',   errorId: 'bk-org-error',   msg: 'Please enter your organisation or venue.' },
      { id: 'bk-email', errorId: 'bk-email-error', msg: 'Please enter a valid email address.', isEmail: true },
      { id: 'bk-date',  errorId: 'bk-date-error',  msg: 'Please select a preferred event date.' },
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const error = document.getElementById(f.errorId);
      const val   = input.value.trim();
      let fieldOk = val.length > 0;

      if (f.isEmail && fieldOk) {
        fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }

      if (!fieldOk) {
        error.textContent = f.msg;
        error.classList.add('visible');
        input.style.borderColor = 'var(--accent-2)';
        valid = false;
      } else {
        error.classList.remove('visible');
        input.style.borderColor = '';
      }
    });

    if (valid) {
      document.getElementById('booking-success').classList.add('visible');
      bookingForm.reset();
      setTimeout(() => {
        document.getElementById('booking-success').classList.remove('visible');
      }, 6000);
    }
  });

  bookingForm.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      const errId = input.id + '-error';
      const err   = document.getElementById(errId);
      if (err) err.classList.remove('visible');
    });
  });
}

// ---- Scroll reveal (lightweight, CSS-class based) ----
const revealEls = document.querySelectorAll('[data-reveal]');
if (revealEls.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));
}
