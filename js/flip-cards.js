/* ==========================================================================
   STACKLY TRAVEL & TOURS - 3D FLIP CARD INTERACTOR
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFlipCards();
});

function initFlipCards() {
  const flipCards = document.querySelectorAll('.flip-card-wrapper');

  flipCards.forEach(wrapper => {
    const flipCard = wrapper.querySelector('.flip-card');
    const flipButtons = wrapper.querySelectorAll('.trigger-flip');

    // Enable click-to-flip for touch screens or explicit button clicks
    flipButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        flipCard.classList.toggle('is-flipped');
      });
    });
  });
}

function initFlipCardBookingModal() {
  const bookBtns = document.querySelectorAll('.trigger-book-now');
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('tourBookingForm');
  const packageNameElem = document.getElementById('selectedPackageName');

  if (!bookingModal) return;

  bookBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const packageName = btn.getAttribute('data-package') || 'Custom Tour Package';
      if (packageNameElem) packageNameElem.textContent = packageName;
      bookingModal.classList.add('active');
    });
  });

  const closeModal = () => {
    bookingModal.classList.remove('active');
  };

  if (closeBookingModal) closeBookingModal.addEventListener('click', closeModal);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal();
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      if (typeof showToast === 'function') {
        showToast('Reservation request sent! Our Salem team will call you within 2 hours.', 'success');
      }
    });
  }
}
