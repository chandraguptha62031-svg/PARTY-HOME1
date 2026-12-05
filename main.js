/**
 * PARTY HOME — Interactive Scripts
 * Handles:
 *  - Centralized editable service & WhatsApp configuration
 *  - Sticky header & active section highlight
 *  - Accessible mobile drawer navigation
 *  - Subtle gold ambient hero particles
 *  - Gallery category filtering & keyboard-accessible lightbox
 *  - Enquiry form validation & prefilled WhatsApp redirect
 */

'use strict';

/**
 * Editable Business Configuration
 * Note for business owner:
 * If "Blood Bangles" should be displayed as "Bridal Bangles",
 * update `BLOOD_BANGLES_LABEL` below (and matching label in index.html).
 */
const PARTY_HOME_CONFIG = {
  businessName: 'PARTY HOME',
  whatsappNumber: '919704051420',
  phoneDisplay: '+91 9704051420',
  email: 'nspartyhome@gmail.com',
  hours: '9:30 AM – 10:30 PM',
  bloodBanglesLabel: 'Blood Bangles',
  defaultWhatsappMessage:
    'Hello PARTY HOME! I am interested in your decoration services. Please share the details.'
};

function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message || PARTY_HOME_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${PARTY_HOME_CONFIG.whatsappNumber}?text=${encoded}`;
}

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initHeroParticles();
  initScrollReveal();
  initServiceEnquiryButtons();
  initGallery();
  initEnquiryForm();
});

/* ---------- 1. Sticky Header & Scroll Spy ---------- */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    const scrollPos = window.scrollY + 140;
    let currentId = sections[0]?.id || 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('href').slice(1);
      link.classList.toggle('is-active', target === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- 2. Mobile Navigation Drawer ---------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggleBtn || !drawer) return;

  const drawerLinks = drawer.querySelectorAll('a');
  const iconOpen = toggleBtn.querySelector('.icon-menu');
  const iconClose = toggleBtn.querySelector('.icon-close');

  const setOpen = (isOpen) => {
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (iconOpen && iconClose) {
      iconOpen.style.display = isOpen ? 'none' : 'block';
      iconClose.style.display = isOpen ? 'block' : 'none';
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = drawer.classList.contains('is-open');
    setOpen(!currentlyOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/* ---------- 3. Subtle Hero Gold Particles ---------- */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const count = 16;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'particle';
    const size = 4 + (i % 4) * 2.5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${(i * 19 + 7) % 96}%`;
    dot.style.top = `${(i * 23 + 11) % 88}%`;
    dot.style.setProperty('--dur', `${7 + (i % 5) * 2}s`);
    dot.style.setProperty('--delay', `${(i % 6) * -1.1}s`);
    fragment.appendChild(dot);
  }
  container.appendChild(fragment);
}

/* ---------- 4. Scroll Reveal ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------- 5. Service Cards & Prefilled WhatsApp + Form Shortcut ---------- */
function initServiceEnquiryButtons() {
  const serviceButtons = document.querySelectorAll('[data-whatsapp-service]');
  serviceButtons.forEach((btn) => {
    const serviceName = btn.getAttribute('data-whatsapp-service');
    const msg = `Hello ${PARTY_HOME_CONFIG.businessName}! I would like to enquire about ${serviceName}. Please share availability and details.`;
    btn.setAttribute('href', buildWhatsAppUrl(msg));
  });

  const preselectLinks = document.querySelectorAll('[data-select-service]');
  const eventTypeSelect = document.getElementById('eventType');
  const nameInput = document.getElementById('customerName');

  preselectLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetService = link.getAttribute('data-select-service');
      if (eventTypeSelect && targetService) {
        const match = Array.from(eventTypeSelect.options).find(
          (opt) => opt.value.toLowerCase() === targetService.toLowerCase()
        );
        if (match) {
          eventTypeSelect.value = match.value;
        }
      }
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    });
  });
}

/* ---------- 6. Gallery Filter & Lightbox ---------- */
function initGallery() {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  const lightbox = document.getElementById('galleryLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbWa = document.getElementById('lightboxWhatsapp');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  let activeFilter = 'all';
  let currentIndex = 0;
  let lastFocusedEl = null;

  const getVisibleItems = () =>
    galleryItems.filter((item) => {
      const cat = item.getAttribute('data-category');
      return activeFilter === 'all' || cat === activeFilter;
    });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });

      galleryItems.forEach((item) => {
        const cat = item.getAttribute('data-category');
        const show = activeFilter === 'all' || cat === activeFilter;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  const renderLightboxSlide = (index) => {
    const visible = getVisibleItems();
    if (!visible.length) return;
    currentIndex = (index + visible.length) % visible.length;
    const item = visible[currentIndex];
    const img = item.querySelector('img');
    const title = item.getAttribute('data-title') || '';
    const desc = item.getAttribute('data-description') || '';

    lbImg.src = img ? img.src : '';
    lbImg.alt = img ? img.alt : title;
    lbTitle.textContent = title;
    lbDesc.textContent = desc;
    lbWa.href = buildWhatsAppUrl(
      `Hello ${PARTY_HOME_CONFIG.businessName}! I saw "${title}" in your gallery and would like to know more about similar options.`
    );
  };

  const openLightbox = (item) => {
    const visible = getVisibleItems();
    const idx = visible.indexOf(item);
    lastFocusedEl = document.activeElement;
    renderLightboxSlide(idx >= 0 ? idx : 0);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightboxSlide(currentIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightboxSlide(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightboxSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightboxSlide(currentIndex + 1);
  });
}

/* ---------- 7. Enquiry Form Validation & WhatsApp Handoff ---------- */
function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const dateInput = document.getElementById('eventDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const fields = {
    customerName: document.getElementById('customerName'),
    mobileNumber: document.getElementById('mobileNumber'),
    eventType: document.getElementById('eventType'),
    eventDate: document.getElementById('eventDate'),
    eventLocation: document.getElementById('eventLocation'),
    requirements: document.getElementById('requirements')
  };

  const feedbackBox = document.getElementById('formFeedback');

  const setFieldError = (input, message) => {
    const errorEl = document.getElementById(`${input.id}Error`);
    if (errorEl) errorEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  const validateMobile = (raw) => {
    const digits = raw.replace(/[\s\-()+]/g, '');
    if (/^91[6-9]\d{9}$/.test(digits)) return true;
    if (/^0?[6-9]\d{9}$/.test(digits)) return true;
    return /^\d{10,15}$/.test(digits);
  };

  const validateField = (key) => {
    const el = fields[key];
    if (!el) return true;
    const val = el.value.trim();

    if (key === 'customerName') {
      if (val.length < 2) {
        setFieldError(el, 'Please enter your name.');
        return false;
      }
    } else if (key === 'mobileNumber') {
      if (!val) {
        setFieldError(el, 'Please enter your mobile number.');
        return false;
      }
      if (!validateMobile(val)) {
        setFieldError(el, 'Enter a valid 10-digit mobile number (e.g. 9704051420).');
        return false;
      }
    } else if (key === 'eventType') {
      if (!val) {
        setFieldError(el, 'Please choose an event or service type.');
        return false;
      }
    } else if (key === 'eventDate') {
      if (!val) {
        setFieldError(el, 'Please select your preferred event date.');
        return false;
      }
    } else if (key === 'eventLocation') {
      if (val.length < 2) {
        setFieldError(el, 'Please enter the event city or venue area.');
        return false;
      }
    }

    setFieldError(el, '');
    return true;
  };

  Object.keys(fields).forEach((key) => {
    const el = fields[key];
    if (!el) return;
    el.addEventListener('input', () => {
      if (el.classList.contains('is-invalid')) validateField(key);
    });
    el.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const requiredKeys = ['customerName', 'mobileNumber', 'eventType', 'eventDate', 'eventLocation'];
    let firstInvalid = null;
    let isValid = true;

    requiredKeys.forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        isValid = false;
        if (!firstInvalid) firstInvalid = fields[key];
      }
    });

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = fields.customerName.value.trim();
    const mobile = fields.mobileNumber.value.trim();
    const eventType = fields.eventType.value.trim();
    const eventDate = fields.eventDate.value.trim();
    const location = fields.eventLocation.value.trim();
    const notes = fields.requirements.value.trim() || 'Looking for decoration ideas & availability.';

    const message = [
      `Hello ${PARTY_HOME_CONFIG.businessName}! I would like to submit an event enquiry:`,
      `• Name: ${name}`,
      `• Mobile: ${mobile}`,
      `• Service / Event Type: ${eventType}`,
      `• Event Date: ${eventDate}`,
      `• Event Location: ${location}`,
      `• Requirements: ${notes}`
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);

    if (feedbackBox) {
      feedbackBox.innerHTML = `Your enquiry is ready! Opening WhatsApp now. If it does not open automatically, <a href="${waUrl}" target="_blank" rel="noopener noreferrer">click here to send on WhatsApp</a> or call <a href="tel:+${PARTY_HOME_CONFIG.whatsappNumber}">${PARTY_HOME_CONFIG.phoneDisplay}</a>.`;
      feedbackBox.classList.add('is-visible');
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}
