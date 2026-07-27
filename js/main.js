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

// Home page: cycle through the partner library photos
const cyclePhoto = document.getElementById('cycle-photo');
const cycleCaption = document.getElementById('cycle-caption');

if (cyclePhoto && cycleCaption) {
  const sites = [
    { src: 'assets/img/lib-arlington-hills.jpg', alt: 'Arlington Hills Public Library building exterior', name: 'Arlington Hills Public Library' },
    { src: 'assets/img/lib-pierre-bottineau.jpg', alt: 'Pierre Bottineau Public Library building exterior', name: 'Pierre Bottineau Public Library' },
    { src: 'assets/img/lib-merriam-park.jpg', alt: 'Merriam Park Public Library building exterior', name: 'Merriam Park Public Library' },
    { src: 'assets/img/lib-nokomis.jpg', alt: 'Nokomis Library building exterior', name: 'Nokomis Library' },
  ];
  let siteIndex = 0;

  setInterval(() => {
    siteIndex = (siteIndex + 1) % sites.length;
    cyclePhoto.style.opacity = '0';
    cycleCaption.style.opacity = '0';
    setTimeout(() => {
      const site = sites[siteIndex];
      cyclePhoto.src = site.src;
      cyclePhoto.alt = site.alt;
      cycleCaption.textContent = site.name;
      cyclePhoto.style.opacity = '1';
      cycleCaption.style.opacity = '1';
    }, 400);
  }, 4000);
}
