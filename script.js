'use strict';

(() => {
  // Query billing controls, bound data elements, and live status region once.
  const pricingSection = document.getElementById('pricing');
  const toggleButtons = document.querySelectorAll('.billing-toggle button[data-cycle]');
  const cycleElements = document.querySelectorAll('[data-monthly][data-yearly]');
  const liveRegion = document.querySelector('#pricing [role="status"]');

  if (!pricingSection || toggleButtons.length === 0 || cycleElements.length === 0) {
    return;
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentCycle = pricingSection.dataset.billing === 'yearly' ? 'yearly' : 'monthly';

  // Animate updated billing text unless the user prefers reduced motion.
  function animateValue(el) {
    if (reducedMotionQuery.matches || typeof el.animate !== 'function' || !el.textContent) {
      return;
    }

    el.animate(
      [
        { opacity: 0, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      {
        duration: 220,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    );
  }

  // Update button states, bound attributes, section hook, and screen-reader status.
  function setCycle(cycle) {
    if ((cycle !== 'monthly' && cycle !== 'yearly') || cycle === currentCycle) {
      return;
    }

    currentCycle = cycle;
    pricingSection.dataset.billing = cycle;

    toggleButtons.forEach((button) => {
      const isSelected = button.dataset.cycle === cycle;
      button.classList.toggle('active', isSelected);
      button.setAttribute('aria-pressed', String(isSelected));
    });

    cycleElements.forEach((el) => {
      const nextValue = el.dataset[cycle];
      if (typeof nextValue === 'string') {
        el.textContent = nextValue;
        animateValue(el);
      }
    });

    if (liveRegion) {
      liveRegion.textContent = `Showing ${cycle} prices`;
    }
  }

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setCycle(button.dataset.cycle);
    });
  });
})();
