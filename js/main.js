/* ==========================================================================
   STACKLY TRAVEL & TOURS - MAIN JAVASCRIPT
   Location: Salem, Tamil Nadu, India
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initScrollObserver();
  initAnimatedCounters();
  initMobileMenu();
  initActiveNavLink();
  initVideoModal();
  initBackToTop();
  initBookingModal();
});

/* Header Blur & Shadow on Scroll */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check
}

/* IntersectionObserver for Scroll Reveal Animations */
function initScrollObserver() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  
  if (!('IntersectionObserver' in window)) {
    // Fallback for very old browsers
    revealElements.forEach(el => el.classList.add('active'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target); // Animate once
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* Animated Number Counter for Stats Section */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll('.counter-val');
  if (counterElements.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    counterElements.forEach(counter => {
      const countTo = parseInt(counter.getAttribute('data-target'), 10);
      counter.innerText = countTo.toLocaleString() + (counter.getAttribute('data-suffix') || '');
    });
    return;
  }

  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.getAttribute('data-target'), 10);
        const duration = 2000; // ms
        const stepTime = 30;
        const totalSteps = duration / stepTime;
        let currentStep = 0;

        const timer = setInterval(() => {
          currentStep++;
          const progress = currentStep / totalSteps;
          const currentCount = Math.floor(countTo * Math.sin((progress * Math.PI) / 2));
          
          target.innerText = currentCount.toLocaleString();

          if (currentStep >= totalSteps) {
            target.innerText = countTo.toLocaleString() + (target.getAttribute('data-suffix') || '');
            clearInterval(timer);
          }
        }, stepTime);

        obs.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(counter => counterObserver.observe(counter));
}

/* Mobile Menu Toggle */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-list');
        icon.classList.toggle('bi-x-lg');
      }
    });
  }
}

/* Auto-highlight Active Navbar Link */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* Interactive Video Preview Modal */
function initVideoModal() {
  const playBtns = document.querySelectorAll('.trigger-video');
  const modalOverlay = document.getElementById('videoModal');
  const closeBtn = document.getElementById('closeVideoModal');
  const iframeContainer = document.getElementById('videoIframeBox');

  if (!modalOverlay) return;

  playBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.add('active');
      if (iframeContainer) {
        // Embed a scenic travel preview video
        iframeContainer.innerHTML = `
          <iframe width="100%" height="360" src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0" 
            title="Stackly Travel Preview" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 16px;"></iframe>
        `;
      }
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    if (iframeContainer) iframeContainer.innerHTML = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

/* Global Toast Notification System */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="bi ${type === 'success' ? 'bi-check-circle-fill text-success' : 'bi-info-circle-fill'} fs-5"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* Back to Top Button */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* Tour Booking Modal Handler */
function initBookingModal() {
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingBtn = document.getElementById('closeBookingModal');
  const selectedNameEl = document.getElementById('selectedPackageName');
  const bookingForm = document.getElementById('tourBookingForm');

  if (!bookingModal) return;

  // Bind all Book Now buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.trigger-book-now');
    if (btn) {
      const pkg = btn.getAttribute('data-package') || 'Selected Package';
      if (selectedNameEl) selectedNameEl.textContent = pkg;
      bookingModal.classList.add('active');
    }
  });

  const closeBooking = () => bookingModal.classList.remove('active');
  if (closeBookingBtn) closeBookingBtn.addEventListener('click', closeBooking);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBooking();
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeBooking();
      showToast('Booking request sent! Our Salem team will contact you within 2 hours.', 'success');
      bookingForm.reset();
    });
  }
}
