function updateBudgetLabel() {
  const range = document.getElementById('budget-range');
  const label = document.getElementById('budget-label');
  if (!range || !label) return;
  label.textContent = range.value + ' €';
}

function openDemoModal() {
  const modal = document.getElementById('demo-modal');
  if (modal) {
    modal.classList.add('modal--open');
    modal.setAttribute('aria-hidden', 'false');
  }
}

function closeDemoModal() {
  const modal = document.getElementById('demo-modal');
  if (modal) {
    modal.classList.remove('modal--open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateBudgetLabel();
  const range = document.getElementById('budget-range');
  if (range) {
    range.addEventListener('input', updateBudgetLabel);
  }

  // Reveal on scroll
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const handleScroll = () => {
    const trigger = window.innerHeight * 0.9;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < trigger) {
        el.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Burger menu
  const burger = document.querySelector('.nav__burger');
  const navLinks = document.querySelector('.nav__links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('nav__links--open');
    });
  }
});