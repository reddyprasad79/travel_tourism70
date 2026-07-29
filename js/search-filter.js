/* ==========================================================================
   STACKLY TRAVEL & TOURS - SEARCH & FILTER MODULE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFilterTabs();
  initHeroSearchForm();
});

function initFilterTabs() {
  const filterBtns = document.querySelectorAll('.package-filter-btn');
  const packageCards = document.querySelectorAll('.package-card-item');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      packageCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

function initHeroSearchForm() {
  const heroSearchForm = document.getElementById('heroSearchForm');

  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const destination = document.getElementById('searchDestination')?.value || 'Destination';
      const guests = document.getElementById('searchGuests')?.value || '1';

      if (typeof showToast === 'function') {
        showToast(`Searching packages for ${destination} (${guests} guests)...`, 'info');
      }

      // Smooth scroll to packages section
      const packagesSection = document.getElementById('popular-packages');
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}
