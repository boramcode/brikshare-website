// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Donate page: keep the submit button label in sync with the selected tier/frequency
const donateForm = document.getElementById('donate-form');

if (donateForm) {
  const amountInputs = donateForm.querySelectorAll('input[name="amount"]');
  const customAmount = document.getElementById('custom-amount');
  const submitBtn = document.getElementById('donate-submit');

  function currentAmount() {
    if (customAmount.value.trim()) return customAmount.value.trim();
    const checked = donateForm.querySelector('input[name="amount"]:checked');
    return checked ? checked.value : '';
  }

  function updateButton() {
    const amount = currentAmount();
    submitBtn.textContent = amount ? `Donate $${amount}` : 'Donate';
  }

  amountInputs.forEach((input) => input.addEventListener('change', () => {
    customAmount.value = '';
    updateButton();
  }));
  customAmount.addEventListener('input', () => {
    amountInputs.forEach((input) => { input.checked = false; });
    updateButton();
  });

  // Placeholder handler: no payment processor is wired up yet.
  // Replace this with a redirect to your PayPal/Venmo/Donorbox link once ready
  // (see README.md "Connecting real donations" for exact steps).
  donateForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.getElementById('donate-note').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
