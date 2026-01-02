const hamburger = document.getElementById('hamburger');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('closeBtn');

    function openMenu() {
      hamburger.classList.add('open');
      mobileSidebar.classList.add('open');
      mobileSidebar.setAttribute('aria-hidden', 'false');
      overlay.hidden = false;
      overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      hamburger.classList.remove('open');
      mobileSidebar.classList.remove('open');
      mobileSidebar.setAttribute('aria-hidden', 'true');
      overlay.classList.remove('show');
      setTimeout(() => { overlay.hidden = true; }, 250);
      document.body.style.overflow = '';
    }

    if (hamburger) {
      hamburger.addEventListener('click', openMenu);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    if (overlay) {
      overlay.addEventListener('click', closeMenu);
    }

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });