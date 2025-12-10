(function () {
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('mobile-sidebar');
  const closeBtn = document.getElementById('closeBtn');

  function openMenu() {
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflowY = "hidden";
    hamburger.classList.add('open');
  }

  function closeMenu() {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflowY = "auto";
    hamburger.classList.remove('open');
  }

  hamburger.addEventListener('click', function () {
    if (sidebar.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  closeBtn.addEventListener('click', closeMenu);

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1100 && sidebar.classList.contains('open')) {
      closeMenu();
    }
  });
})();