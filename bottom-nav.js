/**
 * ATLAS ACADEMY — BOTTOM NAV INJECTION
 * Arquivo separado. Não altera script.js.
 * Inclua ANTES de script.js no index.html:
 *   <script src="bottom-nav.js"></script>
 *   <script src="script.js"></script>
 *
 * O bottom nav replica a navegação existente usando os mesmos
 * seletores data-view / data-mview que o JS original já escuta.
 */
(function () {
  'use strict';

  const NAV_ITEMS = [
    { view: 'dashboard', icon: 'layout-dashboard', label: 'Início'  },
    { view: 'habits',    icon: 'target',            label: 'Hábitos' },
    { view: 'tasks',     icon: 'check-square',      label: 'Tarefas' },
    { view: 'schedule',  icon: 'calendar-days',     label: 'Horários'},
    { view: 'settings',  icon: 'settings',          label: 'Config'  },
  ];

  function createBottomNav() {
    if (document.getElementById('bottomNav')) return;

    const nav = document.createElement('nav');
    nav.id = 'bottomNav';
    nav.className = 'bottom-nav';

    NAV_ITEMS.forEach(function (item) {
      const btn = document.createElement('div');
      btn.className = 'bottom-nav-item' + (item.view === 'dashboard' ? ' active' : '');
      btn.dataset.bnView = item.view;
      btn.setAttribute('role', 'button');
      btn.setAttribute('tabindex', '0');

      btn.innerHTML =
        '<i data-lucide="' + item.icon + '"></i>' +
        '<span>' + item.label + '</span>';

      btn.addEventListener('click', function () {
        /* Reutiliza showView já declarado em script.js */
        if (typeof showView === 'function') {
          var fakeEl = document.querySelector('[data-view="' + item.view + '"]');
          showView(item.view, fakeEl);
          /* Fechar menu dropdown mobile se estiver aberto */
          if (typeof closeMobileMenu === 'function') closeMobileMenu();
        }
        /* Atualizar estado ativo no bottom nav */
        document.querySelectorAll('.bottom-nav-item').forEach(function (el) {
          el.classList.remove('active');
        });
        btn.classList.add('active');
      });

      nav.appendChild(btn);
    });

    document.body.appendChild(nav);

    /* Reinicializar ícones Lucide nos novos elementos */
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* Sincronizar active state quando showView for chamado pelo topnav/mobile-nav */
  function syncBottomNav(viewName) {
    document.querySelectorAll('.bottom-nav-item').forEach(function (el) {
      el.classList.toggle('active', el.dataset.bnView === viewName);
    });
  }

  /* Patch não-destrutivo: observa mudança de .active nas views */
  var _observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (m) {
      if (
        m.type === 'attributes' &&
        m.attributeName === 'class' &&
        m.target.classList.contains('view') &&
        m.target.classList.contains('active')
      ) {
        var viewId = m.target.id.replace('View', '');
        syncBottomNav(viewId);
      }
    });
  });

  function init() {
    /* Apenas mobile/tablet */
    if (window.innerWidth > 768) return;

    createBottomNav();

    /* Observar mudanças de active nas views */
    document.querySelectorAll('.view').forEach(function (v) {
      _observer.observe(v, { attributes: true });
    });
  }

  /* Aguardar DOM pronto */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Re-init em resize (caso usuário rode em desktop e vire para mobile) */
  window.addEventListener('resize', function () {
    if (window.innerWidth <= 768) {
      createBottomNav();
    } else {
      var bn = document.getElementById('bottomNav');
      if (bn) bn.remove();
    }
  });
})();
