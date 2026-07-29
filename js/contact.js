/* ==========================================================================
   STACKLY TRAVEL & TOURS - CONTACT FORM INTERACTOR
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const contactForm = document.getElementById('stacklyContactForm');
  
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (!name || !email) {
      if (typeof showToast === 'function') {
        showToast('Please fill out all required fields.', 'info');
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span> Sending...`;
    }

    setTimeout(() => {
      contactForm.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Send Message <i class="bi bi-send-fill ms-2"></i>`;
      }
      if (typeof showToast === 'function') {
        showToast(`Thank you ${name}! Your inquiry has been sent to our Salem head office.`, 'success');
      }
    }, 1200);
  });
}
