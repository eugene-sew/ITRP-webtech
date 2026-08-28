/**
 * D.Nova Portfolio Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initCounterAnimation();
  initModalInteractions();
  initParallaxEffect();
  initNavInteractions();
});

/**
 * Smooth Animated Counter for Metrics (+200, +50)
 */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.counter');
  
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const duration = 1600; // ms
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = Math.floor(easeProgress * target);
      
      counter.textContent = currentVal;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

/**
 * Modal Handling for "Book A Call"
 */
function initModalInteractions() {
  const bookBtn = document.getElementById('bookCallBtn');
  const modal = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const bookingForm = document.getElementById('bookingForm');

  if (!bookBtn || !modal || !closeBtn) return;

  const openModal = (e) => {
    e.preventDefault();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  bookBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  // Close when clicking outside of card
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submitBooking');
      submitBtn.textContent = 'Request Sent ✓';
      submitBtn.style.backgroundColor = '#16a34a';
      setTimeout(() => {
        closeModal();
        submitBtn.textContent = 'Confirm Call Request ↗';
        submitBtn.style.backgroundColor = '';
        bookingForm.reset();
      }, 1200);
    });
  }
}

/**
 * Subtle interactive mouse parallax effect
 */
function initParallaxEffect() {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 860) {
    const portrait = document.getElementById('heroPortrait');
    const title = document.getElementById('mainTitle');
    const heroArea = document.querySelector('.hero-content-area');

    if (!heroArea || !portrait) return;

    heroArea.addEventListener('mousemove', (e) => {
      const rect = heroArea.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      portrait.style.transform = `translate3d(${x * -16}px, ${y * -10}px, 0) scale(1.01)`;
      if (title) {
        title.style.transform = `translate3d(${x * 8}px, ${y * 5}px, 0)`;
      }
    });

    heroArea.addEventListener('mouseleave', () => {
      portrait.style.transform = 'translate3d(0, 0, 0) scale(1)';
      if (title) {
        title.style.transform = 'translate3d(0, 0, 0)';
      }
    });
  }
}

/**
 * Navigation item active states
 */
function initNavInteractions() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
    });
  });
}
