/* ════════════════════════════════════════════════════════
   MAIN JS — SuaWebPage
════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Notebook entry → float ──────────────────────────
  const wrapper = document.getElementById('notebookWrapper');
  if (wrapper) {
    wrapper.addEventListener('animationend', (e) => {
      if (e.animationName === 'notebookEntry') {
        wrapper.classList.add('float');
      }
    });
  }

  // ── 2. Parallax no movimento do mouse (só desktop) ─────
  const heroEl    = document.getElementById('hero');
  const heroInner = document.getElementById('heroInner');
  const gridEl    = document.getElementById('grid');

  if (heroEl && heroInner && gridEl && window.matchMedia('(min-width: 900px)').matches) {
    heroEl.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth  - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      heroInner.style.transform = `rotateY(${x * 4}deg) rotateX(${-y * 3}deg)`;
      gridEl.style.transform    = `translate(${x * 18}px, ${y * 12}px)`;
    });
    heroEl.addEventListener('mouseleave', () => {
      heroInner.style.transform = '';
      gridEl.style.transform    = '';
    });
  }

  // ── 3. Header: fundo ao rolar ───────────────────────────
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ── 4. Sidebar mobile ───────────────────────────────────
  const hamburger      = document.getElementById('hamburger');
  const sidebar        = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const sidebarClose   = document.getElementById('sidebarClose');

  function openSidebar() {
    sidebar?.classList.add('active');
    sidebarOverlay?.classList.add('active');
    hamburger?.classList.add('active');
    document.body.classList.add('sidebar-open');
  }

  function closeSidebar() {
    sidebar?.classList.remove('active');
    sidebarOverlay?.classList.remove('active');
    hamburger?.classList.remove('active');
    document.body.classList.remove('sidebar-open');
  }

  hamburger?.addEventListener('click', () => {
    sidebar?.classList.contains('active') ? closeSidebar() : openSidebar();
  });

  sidebarClose?.addEventListener('click', closeSidebar);
  sidebarOverlay?.addEventListener('click', closeSidebar);

  // fecha ao clicar num link interno da sidebar
  document.querySelectorAll('.sidebar-link:not(.sidebar-link-whatsapp)').forEach(link => {
    link.addEventListener('click', closeSidebar);
  });

  // fecha com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  // ── 5. Scroll reveal com stagger em grids ───────────────
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const parent = entry.target.closest('.benefits-grid, .steps, .propaganda-list');
      const delay  = parent
        ? [...parent.children].indexOf(entry.target) * 80
        : 0;

      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  // ── 6. FAQ accordion ────────────────────────────────────
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // fecha todos os abertos
      document.querySelectorAll('.faq-item.open').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // abre o clicado (se estava fechado)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

});
