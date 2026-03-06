/* =============================================
   ETÉREO — APP LOGIC & NAVIGATION
   ============================================= */

(function () {
  'use strict';

  /* ─── Page Navigation ─── */
  const navLinks = document.querySelectorAll('.nav-link[data-page]');
  const pages    = document.querySelectorAll('.page-section');
  const sidebar  = document.getElementById('sidebar');
  const overlay  = document.getElementById('sidebar-overlay');
  const menuBtn  = document.getElementById('mobile-menu-btn');

  function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));
    const target = document.getElementById('page-' + pageId);
    if (target) target.classList.add('active');
    navLinks.forEach(l => { if (l.dataset.page === pageId) l.classList.add('active'); });
    // Close mobile sidebar
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    // Trigger any page-specific init
    if (pageId === 'portfolio') initChartAnimations();
    if (pageId === 'goals') scheduleWaveInit();
    // Scroll to top
    document.querySelector('.main-content').scrollTop = 0;
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => showPage(link.dataset.page));
  });

  /* ─── Mobile Sidebar ─── */
  menuBtn && menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay && overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });

  /* ─── Toggle Switches ─── */
  document.querySelectorAll('.toggle-track').forEach(track => {
    track.addEventListener('click', () => track.classList.toggle('on'));
  });

  /* ─── Dashboard: Transaction Search ─── */
  const searchInput = document.getElementById('txn-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      document.querySelectorAll('.txn-row').forEach(row => {
        const name = row.querySelector('.txn-name')?.textContent.toLowerCase() || '';
        row.style.display = name.includes(q) ? '' : 'none';
      });
    });
  }

  /* ─── Analytics: Time Range Tabs ─── */
  document.querySelectorAll('.time-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-tab').forEach(b => {
        b.classList.remove('bg-white', 'text-black', 'font-semibold', 'shadow-lg');
        b.classList.add('text-tab-inactive');
      });
      btn.classList.add('bg-white', 'text-black', 'font-semibold', 'shadow-lg');
      btn.classList.remove('text-tab-inactive');
    });
  });

  /* ─── Portfolio: Chart Draw Animation ─── */
  function initChartAnimations() {
    document.querySelectorAll('.chart-path').forEach(path => {
      // Re-trigger animation by removing and re-adding
      path.style.animation = 'none';
      void path.offsetWidth; // reflow
      path.style.animation = '';
    });
  }

  /* ─── Smart Goals: Wave animation trigger ─── */
  function scheduleWaveInit() {
    // Waves are CSS-only; no additional JS needed
    // But we animate liquid fill on first reveal
    document.querySelectorAll('.jar-liquid').forEach(el => {
      const target = el.dataset.fill || '0%';
      el.style.height = '0%';
      requestAnimationFrame(() => {
        setTimeout(() => { el.style.height = target; }, 100);
      });
    });
  }

  /* ─── Market Watch: Live ticker simulation ─── */
  const tickers = [
    { id: 'btc-price', base: 34205.10, color: 'mint' },
    { id: 'eth-price', base: 1789.45,  color: 'red'  },
    { id: 'tsla-price',base: 212.08,   color: 'mint' },
  ];
  function randomDelta(base) {
    return (Math.random() * 0.004 - 0.002) * base;
  }
  function updateTickers() {
    tickers.forEach(t => {
      const el = document.getElementById(t.id);
      if (!el) return;
      const current = parseFloat(el.dataset.current || t.base);
      const delta   = randomDelta(current);
      const next    = +(current + delta).toFixed(2);
      el.dataset.current = next;
      el.textContent = '$' + next.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    });
  }
  setInterval(updateTickers, 2800);

  /* ─── Portfolio Heatmap: random micro-updates ─── */
  function updateHeatmap() {
    document.querySelectorAll('.heatmap-pct').forEach(el => {
      const val = parseFloat(el.textContent);
      const delta = (Math.random() * 0.2 - 0.1).toFixed(1);
      const next = (val + parseFloat(delta)).toFixed(1);
      el.textContent = (next > 0 ? '+' : '') + next + '%';
      el.classList.toggle('text-mint', next > 0);
      el.classList.toggle('text-red', next <= 0);
    });
  }
  setInterval(updateHeatmap, 4000);

  /* ─── Settings: API Key Copy ─── */
  document.querySelectorAll('.copy-api-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.value || '';
      navigator.clipboard.writeText(val).catch(() => {});
      const icon = btn.querySelector('.material-symbols-outlined');
      if (icon) {
        const prev = icon.textContent;
        icon.textContent = 'check';
        icon.style.color = '#00FF94';
        setTimeout(() => { icon.textContent = prev; icon.style.color = ''; }, 1600);
      }
    });
  });

  /* ─── Notification bell badge ─── */
  const notifBell = document.getElementById('notif-bell');
  if (notifBell) {
    notifBell.addEventListener('click', () => {
      const badge = notifBell.querySelector('.notif-badge');
      if (badge) badge.style.display = 'none';
    });
  }

  /* ─── Init: show dashboard on load ─── */
  showPage('dashboard');

})();
