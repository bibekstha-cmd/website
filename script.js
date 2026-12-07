document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Set current copyright year automatically
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // Live cursor coordinate simulation centered around Kathmandu University, Dhulikhel
  const coordsDisplay = document.getElementById('live-coords');
  const baseLat = 27.6194;
  const baseLon = 85.5386;

  if (coordsDisplay) {
    window.addEventListener('mousemove', (e) => {
      const normX = (e.clientX / window.innerWidth) - 0.5;
      const normY = 0.5 - (e.clientY / window.innerHeight);
      const lat = (baseLat + normY * 0.025).toFixed(4);
      const lon = (baseLon + normX * 0.025).toFixed(4);
      coordsDisplay.textContent = `${lat}° N, ${lon}° E`;
    });
  }

  // Toast notification helper
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimeout;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('flex');
    }, 2800);
  }

  // Copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch {
        showToast('Email: ' + email);
      }
    });
  }

  // CV placeholder notification
  const cvBtn = document.getElementById('cv-placeholder-btn');
  if (cvBtn) {
    cvBtn.addEventListener('click', () => {
      showToast('CV link slot ready—share your PDF link anytime to activate!');
    });
  }
});