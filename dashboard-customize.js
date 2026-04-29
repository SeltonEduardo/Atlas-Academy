/**
 * ═══════════════════════════════════════════════════════════
 *  ATLAS ACADEMY — DASHBOARD CUSTOMIZATION SYSTEM
 *  Arquivo: dashboard-customize.js
 *  Versão:  1.0.0
 *
 *  COMO INCLUIR no index.html (depois de script.js):
 *    <script src="dashboard-customize.js"></script>
 *
 *  ✅ Zero alterações no script.js ou style.css existentes
 *  ✅ Injeta CSS próprio via <style> no <head>
 *  ✅ Injeta HTML do painel via JS
 *  ✅ Drag-and-drop para reordenar widgets
 *  ✅ Esconder/mostrar widgets individualmente
 *  ✅ Layouts prontos (1, 2 ou 3 colunas + foco)
 *  ✅ Salva tudo no localStorage (chave f2026_dash_cfg)
 *  ✅ Compatível com o sistema multi-usuário (_currentUser)
 *  ✅ Se não há usuário logado ainda, aguarda o evento dashReady
 * ═══════════════════════════════════════════════════════════
 */

(function (global) {
  'use strict';

  /* ─────────────────────────────────────────────────────────
     DEFINIÇÃO DOS WIDGETS
     id       → seletor do elemento raiz no HTML do dashboard
     label    → nome exibido no painel
     icon     → ícone Lucide
     defSpan  → col-span padrão (1 ou 2)
     col      → coluna padrão dentro do grid (1-3)
     order    → ordem padrão (menor = mais alto)
  ───────────────────────────────────────────────────────── */
  const WIDGETS = [
    { id: 'w-motivation', sel: '#motivationBanner',  label: 'Banner motivacional', icon: 'zap',        defSpan: 3, col: 1, order: 0  },
    { id: 'w-stats',      sel: '#statsRow',           label: 'Cards de estatísticas',icon: 'bar-chart-2',defSpan: 3, col: 1, order: 1  },
    { id: 'w-quickadd',   sel: '#ob-target-task',     label: 'Adição rápida',        icon: 'plus-circle',defSpan: 3, col: 1, order: 2  },
    { id: 'w-habits',     sel: '#ob-target-habit',    label: 'Hábitos diários',      icon: 'target',     defSpan: 1, col: 1, order: 3  },
    { id: 'w-week',       sel: '.card.col-span-2:nth-of-type(1)', label: 'Visão semanal', icon: 'calendar-days', defSpan: 2, col: 2, order: 4  },
    { id: 'w-tasks',      sel: '.card.col-span-2:nth-of-type(2)', label: 'Tarefas',       icon: 'check-square',  defSpan: 2, col: 1, order: 5  },
    { id: 'w-sidebar',    sel: null, /* wrapper flex */ label: 'Barra lateral (conquistas, metas, prod., pomodoro)', icon: 'layout', defSpan: 1, col: 3, order: 6 },
  ];

  /* ─────────────────────────────────────────────────────────
     LAYOUTS PRONTOS
  ───────────────────────────────────────────────────────── */
  const LAYOUTS = {
    default: {
      label: 'Padrão (3 colunas)',
      icon:  'layout-dashboard',
      cfg: {
        gridCols: '3',
        widgets: {
          'w-motivation': { hidden: false, order: 0, span: 3 },
          'w-stats':      { hidden: false, order: 1, span: 3 },
          'w-quickadd':   { hidden: false, order: 2, span: 3 },
          'w-habits':     { hidden: false, order: 3, span: 1 },
          'w-week':       { hidden: false, order: 4, span: 2 },
          'w-tasks':      { hidden: false, order: 5, span: 2 },
          'w-sidebar':    { hidden: false, order: 6, span: 1 },
        }
      }
    },
    focus: {
      label: 'Foco (tarefas + pomodoro)',
      icon:  'target',
      cfg: {
        gridCols: '2',
        widgets: {
          'w-motivation': { hidden: true,  order: 0, span: 2 },
          'w-stats':      { hidden: false, order: 1, span: 2 },
          'w-quickadd':   { hidden: false, order: 2, span: 2 },
          'w-habits':     { hidden: true,  order: 3, span: 1 },
          'w-week':       { hidden: true,  order: 4, span: 2 },
          'w-tasks':      { hidden: false, order: 5, span: 2 },
          'w-sidebar':    { hidden: false, order: 6, span: 1 },
        }
      }
    },
    habits: {
      label: 'Hábitos (progresso + semana)',
      icon:  'activity',
      cfg: {
        gridCols: '2',
        widgets: {
          'w-motivation': { hidden: false, order: 0, span: 2 },
          'w-stats':      { hidden: false, order: 1, span: 2 },
          'w-quickadd':   { hidden: true,  order: 2, span: 2 },
          'w-habits':     { hidden: false, order: 3, span: 1 },
          'w-week':       { hidden: false, order: 4, span: 1 },
          'w-tasks':      { hidden: true,  order: 5, span: 2 },
          'w-sidebar':    { hidden: false, order: 6, span: 1 },
        }
      }
    },
    minimal: {
      label: 'Minimalista (só stats)',
      icon:  'minimize-2',
      cfg: {
        gridCols: '1',
        widgets: {
          'w-motivation': { hidden: true,  order: 0, span: 1 },
          'w-stats':      { hidden: false, order: 1, span: 1 },
          'w-quickadd':   { hidden: false, order: 2, span: 1 },
          'w-habits':     { hidden: true,  order: 3, span: 1 },
          'w-week':       { hidden: true,  order: 4, span: 1 },
          'w-tasks':      { hidden: false, order: 5, span: 1 },
          'w-sidebar':    { hidden: true,  order: 6, span: 1 },
        }
      }
    },
  };

  /* ─────────────────────────────────────────────────────────
     ESTADO INTERNO
  ───────────────────────────────────────────────────────── */
  let _cfg = null;           // configuração ativa
  let _panelOpen = false;
  let _dragWidget = null;
  let _dragOverWidget = null;

  /* ─────────────────────────────────────────────────────────
     STORAGE — usa o mesmo prefixo + user do script.js
  ───────────────────────────────────────────────────────── */
  function _storageKey() {
    const user = (typeof _currentUser !== 'undefined' && _currentUser) ? _currentUser : 'guest';
    return 'f2026_u_' + user + '_dash_cfg';
  }

  function _load() {
    try {
      const raw = localStorage.getItem(_storageKey());
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function _save() {
    try { localStorage.setItem(_storageKey(), JSON.stringify(_cfg)); } catch {}
  }

  function _defaultCfg() {
    const cfg = { gridCols: '3', widgets: {} };
    WIDGETS.forEach(w => {
      cfg.widgets[w.id] = { hidden: false, order: w.order, span: w.defSpan };
    });
    return cfg;
  }

  function _ensureCfg() {
    _cfg = _load() || _defaultCfg();
    // Garantir que novos widgets adicionados em versões futuras existam
    WIDGETS.forEach(w => {
      if (!_cfg.widgets[w.id]) {
        _cfg.widgets[w.id] = { hidden: false, order: w.order, span: w.defSpan };
      }
    });
  }

  /* ─────────────────────────────────────────────────────────
     MAPEAR ELEMENTOS DOM DOS WIDGETS
     Resolve o seletor CSS para o elemento real.
     Widgets especiais (w-week, w-tasks, w-sidebar) são
     identificados pela estrutura do HTML existente.
  ───────────────────────────────────────────────────────── */
  function _resolveEl(wid) {
    const grid = document.querySelector('#dashboardView .grid-3');
    if (!grid) return null;

    if (wid === 'w-motivation') return document.getElementById('motivationBanner');
    if (wid === 'w-stats')      return document.getElementById('statsRow');
    if (wid === 'w-quickadd')   return document.getElementById('ob-target-task');
    if (wid === 'w-habits')     return document.getElementById('ob-target-habit');

    if (wid === 'w-week') {
      // Card com col-span-2 que contém #weekHead
      return grid.querySelector('.card.col-span-2');
    }
    if (wid === 'w-tasks') {
      // Segundo card col-span-2 (contém #taskList)
      const cards = grid.querySelectorAll('.card.col-span-2');
      return cards[1] || null;
    }
    if (wid === 'w-sidebar') {
      // div com display:flex;flex-direction:column (último filho do grid)
      return grid.querySelector('div[style*="flex-direction:column"]')
          || grid.querySelector('div[style*="flex-direction: column"]');
    }
    return null;
  }

  /* ─────────────────────────────────────────────────────────
     APLICAR CONFIGURAÇÃO AO DOM
  ───────────────────────────────────────────────────────── */
  function _applyLayout() {
    const grid = document.querySelector('#dashboardView .grid-3');
    if (!grid) return;

    const cols = _cfg.gridCols || '3';
    // Remover classes de grid existentes e aplicar nova
    grid.style.gridTemplateColumns = cols === '1'
      ? '1fr'
      : cols === '2'
        ? '1fr 1fr'
        : '1fr 1.3fr 1fr';

    // Ordenar widgets por order e aplicar visibilidade + span
    const sorted = [...WIDGETS].sort((a, b) =>
      (_cfg.widgets[a.id]?.order ?? a.order) - (_cfg.widgets[b.id]?.order ?? b.order)
    );

    // Elementos "inline" (fora do grid-3, antes dele)
    const inlineWidgets = ['w-motivation', 'w-stats', 'w-quickadd'];

    sorted.forEach(w => {
      const el = _resolveEl(w.id);
      if (!el) return;
      const wcfg = _cfg.widgets[w.id] || {};

      // Visibilidade
      el.style.display = wcfg.hidden ? 'none' : '';

      // Grid-column span (só para elementos dentro do grid)
      if (!inlineWidgets.includes(w.id)) {
        const span = wcfg.span || w.defSpan;
        if (span > 1) {
          el.classList.add('col-span-' + span);
          el.style.gridColumn = 'span ' + span;
        } else {
          el.classList.remove('col-span-2');
          el.style.gridColumn = '';
        }
        // Reordenar dentro do grid via order CSS
        el.style.order = wcfg.order ?? w.order;
      }
    });

    lucide && lucide.createIcons && lucide.createIcons();
  }

  /* ─────────────────────────────────────────────────────────
     INJETAR CSS
  ───────────────────────────────────────────────────────── */
  function _injectCSS() {
    if (document.getElementById('dash-customize-css')) return;
    const style = document.createElement('style');
    style.id = 'dash-customize-css';
    style.textContent = `
/* ══════════════════════════════════════════
   DASHBOARD CUSTOMIZE — BOTÃO NO HEADER
══════════════════════════════════════════ */
.dash-edit-btn {
  width: 34px; height: 34px;
  border-radius: var(--radius-sm);
  background: var(--card);
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all var(--transition);
  color: var(--text2); flex-shrink: 0;
}
.dash-edit-btn:hover {
  border-color: rgba(var(--accent-rgb),0.4);
  color: var(--accent);
  background: rgba(var(--accent-rgb),0.06);
  transform: rotate(15deg) scale(1.05);
}
.dash-edit-btn.active {
  background: rgba(var(--accent-rgb),0.12);
  border-color: rgba(var(--accent-rgb),0.35);
  color: var(--accent);
}
.dash-edit-btn i { width: 15px; height: 15px; stroke-width: 2; }

/* ══════════════════════════════════════════
   PAINEL LATERAL DE PERSONALIZAÇÃO
══════════════════════════════════════════ */
.dash-panel-backdrop {
  position: fixed; inset: 0; z-index: 1199;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(4px);
  opacity: 0; pointer-events: none;
  transition: opacity 0.25s ease;
}
.dash-panel-backdrop.open { opacity: 1; pointer-events: all; }

.dash-panel {
  position: fixed;
  top: 0; right: 0; bottom: 0;
  width: 340px; max-width: 92vw;
  background: var(--surface);
  border-left: 1px solid var(--border2);
  z-index: 1200;
  display: flex; flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(.4,0,.2,1);
  box-shadow: -24px 0 60px rgba(0,0,0,0.5);
  overflow: hidden;
}
.dash-panel.open { transform: none; }

/* Header do painel */
.dash-panel-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.dash-panel-title {
  font-family: var(--serif);
  font-size: 15px; font-weight: 700;
  color: var(--text); letter-spacing: -0.2px;
  display: flex; align-items: center; gap: 9px;
}
.dash-panel-title i { width: 16px; height: 16px; color: var(--accent); stroke-width: 2.2; }
.dash-panel-close {
  width: 30px; height: 30px; border-radius: var(--radius-sm);
  background: var(--card); border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: var(--text2); transition: all var(--transition);
}
.dash-panel-close:hover { color: var(--accent3); border-color: rgba(244,63,94,0.3); }
.dash-panel-close i { width: 14px; height: 14px; }

/* Conteúdo scrollável */
.dash-panel-body {
  flex: 1; overflow-y: auto; overflow-x: hidden;
  padding: 0 0 24px;
  scrollbar-width: thin;
  scrollbar-color: var(--border2) transparent;
}
.dash-panel-body::-webkit-scrollbar { width: 4px; }
.dash-panel-body::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

/* Seções do painel */
.dash-section {
  padding: 16px 20px 0;
}
.dash-section-label {
  font-size: 10px; font-weight: 800;
  text-transform: uppercase; letter-spacing: 0.1em;
  color: var(--muted); margin-bottom: 10px;
}

/* ── LAYOUTS PRONTOS ── */
.dash-layouts {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 8px; margin-bottom: 4px;
}
.dash-layout-btn {
  display: flex; flex-direction: column; align-items: center;
  gap: 7px; padding: 12px 8px;
  border-radius: var(--radius);
  background: var(--card);
  border: 1px solid var(--border);
  cursor: pointer; transition: all var(--transition);
  text-align: center; font-size: 11px; font-weight: 600;
  color: var(--text2); line-height: 1.3;
}
.dash-layout-btn i { width: 18px; height: 18px; stroke-width: 1.8; color: var(--muted); transition: color var(--transition); }
.dash-layout-btn:hover {
  border-color: rgba(var(--accent-rgb),0.3);
  background: var(--card-hover); color: var(--text);
}
.dash-layout-btn:hover i { color: var(--accent); }
.dash-layout-btn.active {
  border-color: rgba(var(--accent-rgb),0.45);
  background: rgba(var(--accent-rgb),0.07);
  color: var(--accent);
  box-shadow: 0 0 0 2px rgba(var(--accent-rgb),0.12);
}
.dash-layout-btn.active i { color: var(--accent); }

/* ── COLUNAS DO GRID ── */
.dash-col-btns {
  display: flex; gap: 6px; margin-bottom: 4px;
}
.dash-col-btn {
  flex: 1; padding: 8px 6px;
  border-radius: var(--radius-sm);
  background: var(--card);
  border: 1px solid var(--border);
  font-size: 11px; font-weight: 700;
  color: var(--text2); cursor: pointer;
  transition: all var(--transition); text-align: center;
  display: flex; align-items: center; justify-content: center; gap: 5px;
}
.dash-col-btn:hover { border-color: rgba(var(--accent-rgb),0.3); color: var(--text); }
.dash-col-btn.active {
  background: rgba(var(--accent-rgb),0.10);
  border-color: rgba(var(--accent-rgb),0.4);
  color: var(--accent);
}
.dash-col-btn i { width: 13px; height: 13px; }

/* ── LISTA DE WIDGETS ── */
.dash-widget-list {
  display: flex; flex-direction: column; gap: 5px;
}
.dash-widget-row {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px;
  border-radius: var(--radius);
  background: var(--card);
  border: 1px solid var(--border);
  cursor: grab; transition: all var(--transition);
  user-select: none; position: relative;
}
.dash-widget-row:hover { border-color: var(--border2); background: var(--card-hover); }
.dash-widget-row.dragging {
  opacity: 0.4; cursor: grabbing;
  border-color: rgba(var(--accent-rgb),0.35);
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
  transform: scale(0.97);
}
.dash-widget-row.drag-over {
  border-color: var(--accent);
  background: rgba(var(--accent-rgb),0.06);
  box-shadow: 0 0 0 2px rgba(var(--accent-rgb),0.15);
}
.dash-widget-drag {
  color: var(--muted); flex-shrink: 0; display: flex;
}
.dash-widget-drag i { width: 14px; height: 14px; }
.dash-widget-icon {
  width: 28px; height: 28px; border-radius: 7px;
  background: rgba(var(--accent-rgb),0.08);
  border: 1px solid rgba(var(--accent-rgb),0.12);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.dash-widget-icon i { width: 13px; height: 13px; color: var(--accent); stroke-width: 2.2; }
.dash-widget-label {
  flex: 1; font-size: 12px; font-weight: 600;
  color: var(--text2); line-height: 1.3;
  transition: color var(--transition);
}
.dash-widget-row:not(.hidden-widget) .dash-widget-label { color: var(--text); }
.dash-widget-row.hidden-widget {
  opacity: 0.5;
}
.dash-widget-row.hidden-widget .dash-widget-icon {
  background: var(--card); border-color: var(--border);
}
.dash-widget-row.hidden-widget .dash-widget-icon i { color: var(--muted); }

/* Toggle visibilidade */
.dash-widget-toggle {
  width: 30px; height: 30px; border-radius: var(--radius-sm);
  background: transparent; border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all var(--transition); flex-shrink: 0;
  color: var(--muted);
}
.dash-widget-toggle:hover { border-color: rgba(var(--accent-rgb),0.4); color: var(--accent); }
.dash-widget-toggle i { width: 13px; height: 13px; }
.dash-widget-row:not(.hidden-widget) .dash-widget-toggle {
  border-color: rgba(var(--accent-rgb),0.25);
  background: rgba(var(--accent-rgb),0.06);
  color: var(--accent);
}

/* Span selector */
.dash-widget-span {
  display: flex; gap: 3px; flex-shrink: 0;
}
.dash-span-btn {
  width: 24px; height: 22px; border-radius: 5px;
  background: var(--card); border: 1px solid var(--border);
  font-size: 10px; font-weight: 800; color: var(--muted);
  cursor: pointer; transition: all var(--transition);
  display: flex; align-items: center; justify-content: center;
}
.dash-span-btn:hover { border-color: rgba(var(--accent-rgb),0.3); color: var(--text); }
.dash-span-btn.active {
  background: rgba(var(--accent-rgb),0.10);
  border-color: rgba(var(--accent-rgb),0.35);
  color: var(--accent);
}

/* Divider */
.dash-divider {
  height: 1px; background: var(--border);
  margin: 14px 20px 0;
}

/* ── BOTÕES DO RODAPÉ DO PAINEL ── */
.dash-panel-footer {
  padding: 14px 20px;
  border-top: 1px solid var(--border);
  display: flex; gap: 8px;
  flex-shrink: 0;
}
.dash-footer-btn {
  flex: 1; padding: 9px 12px; border-radius: var(--radius);
  font-family: var(--display); font-size: 12px; font-weight: 700;
  cursor: pointer; transition: all var(--spring);
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.dash-footer-btn i { width: 13px; height: 13px; }
.dash-footer-btn.reset {
  background: var(--card); border: 1px solid var(--border2);
  color: var(--text2);
}
.dash-footer-btn.reset:hover { color: var(--accent3); border-color: rgba(244,63,94,0.3); }
.dash-footer-btn.apply {
  background: linear-gradient(135deg, var(--accent), var(--accent-h));
  border: none; color: #001c10;
  box-shadow: 0 4px 16px rgba(var(--accent-rgb),0.28);
}
.dash-footer-btn.apply:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(var(--accent-rgb),0.42); }

/* ── DRAG GHOST (preview) ── */
.dash-drag-ghost {
  position: fixed; z-index: 9000; pointer-events: none;
  padding: 10px 14px; border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid rgba(var(--accent-rgb),0.5);
  font-size: 12px; font-weight: 600; color: var(--text);
  box-shadow: 0 12px 36px rgba(0,0,0,0.5);
  transform: rotate(2deg);
  white-space: nowrap;
}

/* ── MODO EDIÇÃO — Highlight widgets no dashboard ── */
.dash-edit-mode .grid-3 > *,
.dash-edit-mode #motivationBanner,
.dash-edit-mode #statsRow,
.dash-edit-mode #ob-target-task {
  outline: 2px dashed rgba(var(--accent-rgb),0.2);
  outline-offset: 3px;
  border-radius: var(--radius-lg);
  transition: outline-color 0.2s;
}
.dash-edit-mode .grid-3 > *:hover,
.dash-edit-mode #motivationBanner:hover,
.dash-edit-mode #statsRow:hover,
.dash-edit-mode #ob-target-task:hover {
  outline-color: rgba(var(--accent-rgb),0.55);
}

/* ── BADGE "PERSONALIZADO" na view-header ── */
.dash-custom-badge {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 9px; border-radius: 99px;
  font-size: 10px; font-weight: 800; letter-spacing: 0.04em;
  background: rgba(var(--accent-rgb),0.08);
  border: 1px solid rgba(var(--accent-rgb),0.2);
  color: var(--accent); margin-left: 8px;
  vertical-align: middle;
  animation: fadeIn 0.3s ease;
}

/* ── MOBILE ── */
@media (max-width: 768px) {
  .dash-panel { width: 100%; max-width: 100%; border-left: none; border-top: 1px solid var(--border2); top: auto; border-radius: var(--radius-xl) var(--radius-xl) 0 0; max-height: 85vh; }
  .dash-panel.open { transform: none; }
  .dash-panel-body { max-height: calc(85vh - 140px); }
  .dash-layouts { grid-template-columns: repeat(2, 1fr); }
  .dash-widget-row { padding: 11px 12px; }
}

@keyframes dashPanelIn {
  from { opacity: 0; transform: translateX(30px); }
  to   { opacity: 1; transform: none; }
}
    `;
    document.head.appendChild(style);
  }

  /* ─────────────────────────────────────────────────────────
     INJETAR HTML DO PAINEL + BOTÃO
  ───────────────────────────────────────────────────────── */
  function _injectHTML() {
    if (document.getElementById('dashPanel')) return;

    /* Botão no view-actions do dashboard */
    const viewActions = document.querySelector('#dashboardView .view-actions');
    if (viewActions) {
      const btn = document.createElement('button');
      btn.id = 'dashEditBtn';
      btn.className = 'dash-edit-btn';
      btn.title = 'Personalizar dashboard';
      btn.setAttribute('onclick', 'DashCustomize.togglePanel()');
      btn.innerHTML = '<i data-lucide="sliders-horizontal"></i>';
      viewActions.appendChild(btn);
    }

    /* Backdrop */
    const backdrop = document.createElement('div');
    backdrop.id = 'dashPanelBackdrop';
    backdrop.className = 'dash-panel-backdrop';
    backdrop.setAttribute('onclick', 'DashCustomize.togglePanel()');
    document.body.appendChild(backdrop);

    /* Painel */
    const panel = document.createElement('div');
    panel.id = 'dashPanel';
    panel.className = 'dash-panel';
    panel.innerHTML = _buildPanelHTML();
    document.body.appendChild(panel);

    lucide && lucide.createIcons && lucide.createIcons();
  }

  function _buildPanelHTML() {
    return `
      <div class="dash-panel-head">
        <div class="dash-panel-title">
          <i data-lucide="sliders-horizontal"></i>
          Personalizar Dashboard
        </div>
        <button class="dash-panel-close" onclick="DashCustomize.togglePanel()">
          <i data-lucide="x"></i>
        </button>
      </div>

      <div class="dash-panel-body">

        <!-- LAYOUTS PRONTOS -->
        <div class="dash-section">
          <div class="dash-section-label">Layouts prontos</div>
          <div class="dash-layouts" id="dashLayoutBtns">
            ${Object.entries(LAYOUTS).map(([key, lay]) => `
              <button class="dash-layout-btn" data-layout="${key}" onclick="DashCustomize.applyPreset('${key}')">
                <i data-lucide="${lay.icon}"></i>
                ${lay.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="dash-divider"></div>

        <!-- COLUNAS DO GRID -->
        <div class="dash-section">
          <div class="dash-section-label">Colunas do grid</div>
          <div class="dash-col-btns" id="dashColBtns">
            <button class="dash-col-btn" data-cols="1" onclick="DashCustomize.setGridCols('1')">
              <i data-lucide="square"></i> 1 col
            </button>
            <button class="dash-col-btn" data-cols="2" onclick="DashCustomize.setGridCols('2')">
              <i data-lucide="columns"></i> 2 cols
            </button>
            <button class="dash-col-btn" data-cols="3" onclick="DashCustomize.setGridCols('3')">
              <i data-lucide="layout-dashboard"></i> 3 cols
            </button>
          </div>
        </div>

        <div class="dash-divider"></div>

        <!-- WIDGETS — arrastar para reordenar -->
        <div class="dash-section">
          <div class="dash-section-label" style="margin-bottom:6px;">
            Widgets
            <span style="font-weight:400;color:var(--muted);text-transform:none;letter-spacing:0;font-size:10px;"> — arraste para reordenar</span>
          </div>
          <div class="dash-widget-list" id="dashWidgetList"></div>
        </div>

      </div><!-- /body -->

      <div class="dash-panel-footer">
        <button class="dash-footer-btn reset" onclick="DashCustomize.reset()">
          <i data-lucide="rotate-ccw"></i> Restaurar
        </button>
        <button class="dash-footer-btn apply" onclick="DashCustomize.saveAndClose()">
          <i data-lucide="check"></i> Aplicar
        </button>
      </div>
    `;
  }

  /* ─────────────────────────────────────────────────────────
     RENDERIZAR LISTA DE WIDGETS NO PAINEL
  ───────────────────────────────────────────────────────── */
  function _renderWidgetList() {
    const container = document.getElementById('dashWidgetList');
    if (!container) return;

    const sorted = [...WIDGETS].sort((a, b) =>
      (_cfg.widgets[a.id]?.order ?? a.order) - (_cfg.widgets[b.id]?.order ?? b.order)
    );

    container.innerHTML = sorted.map(w => {
      const wcfg = _cfg.widgets[w.id] || {};
      const hidden = !!wcfg.hidden;
      const span   = wcfg.span || w.defSpan;
      const isInline = ['w-motivation','w-stats','w-quickadd'].includes(w.id);

      return `
        <div class="dash-widget-row ${hidden ? 'hidden-widget' : ''}"
             data-wid="${w.id}"
             draggable="true"
             ondragstart="DashCustomize._onDragStart(event,'${w.id}')"
             ondragover="DashCustomize._onDragOver(event,'${w.id}')"
             ondrop="DashCustomize._onDrop(event,'${w.id}')"
             ondragend="DashCustomize._onDragEnd(event)">

          <span class="dash-widget-drag"><i data-lucide="grip-vertical"></i></span>

          <span class="dash-widget-icon"><i data-lucide="${w.icon}"></i></span>

          <span class="dash-widget-label">${w.label}</span>

          ${!isInline ? `
            <span class="dash-widget-span" title="Largura em colunas">
              <button class="dash-span-btn ${span===1?'active':''}" onclick="DashCustomize.setSpan('${w.id}',1)" title="1 col">1</button>
              <button class="dash-span-btn ${span===2?'active':''}" onclick="DashCustomize.setSpan('${w.id}',2)" title="2 cols">2</button>
              <button class="dash-span-btn ${span===3?'active':''}" onclick="DashCustomize.setSpan('${w.id}',3)" title="3 cols">3</button>
            </span>
          ` : ''}

          <button class="dash-widget-toggle"
                  onclick="DashCustomize.toggleWidget('${w.id}')"
                  title="${hidden ? 'Mostrar widget' : 'Ocultar widget'}">
            <i data-lucide="${hidden ? 'eye-off' : 'eye'}"></i>
          </button>

        </div>`;
    }).join('');

    lucide && lucide.createIcons && lucide.createIcons();
  }

  /* Atualizar estado visual dos botões de colunas e layouts */
  function _syncPanelState() {
    // Colunas
    document.querySelectorAll('.dash-col-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cols === String(_cfg.gridCols || '3'));
    });

    // Layouts — detectar se algum preset está ativo
    let activePreset = null;
    outer: for (const [key, lay] of Object.entries(LAYOUTS)) {
      for (const wid of Object.keys(lay.cfg.widgets)) {
        const pw = lay.cfg.widgets[wid];
        const cw = _cfg.widgets[wid];
        if (!cw) continue;
        if (pw.hidden !== !!cw.hidden || pw.span !== cw.span) continue outer;
      }
      if (String(lay.cfg.gridCols) !== String(_cfg.gridCols)) continue outer;
      activePreset = key;
      break;
    }
    document.querySelectorAll('.dash-layout-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.layout === activePreset);
    });
  }

  /* ─────────────────────────────────────────────────────────
     DRAG-AND-DROP na lista de widgets do painel
  ───────────────────────────────────────────────────────── */
  global.DashCustomize = global.DashCustomize || {};

  global.DashCustomize._onDragStart = function(e, wid) {
    _dragWidget = wid;
    e.currentTarget.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  };

  global.DashCustomize._onDragOver = function(e, wid) {
    e.preventDefault();
    if (_dragWidget === wid) return;
    _dragOverWidget = wid;
    document.querySelectorAll('.dash-widget-row').forEach(r => {
      r.classList.toggle('drag-over', r.dataset.wid === wid);
    });
  };

  global.DashCustomize._onDrop = function(e, targetWid) {
    e.preventDefault();
    document.querySelectorAll('.dash-widget-row').forEach(r => r.classList.remove('drag-over'));
    if (!_dragWidget || _dragWidget === targetWid) return;

    // Trocar orders
    const srcOrder = _cfg.widgets[_dragWidget]?.order;
    const tgtOrder = _cfg.widgets[targetWid]?.order;
    if (srcOrder !== undefined && tgtOrder !== undefined) {
      _cfg.widgets[_dragWidget].order = tgtOrder;
      _cfg.widgets[targetWid].order   = srcOrder;
    }
    _renderWidgetList();
    _syncPanelState();
  };

  global.DashCustomize._onDragEnd = function(e) {
    e.currentTarget.classList.remove('dragging');
    document.querySelectorAll('.dash-widget-row').forEach(r => r.classList.remove('drag-over','dragging'));
    _dragWidget = null; _dragOverWidget = null;
  };

  /* ─────────────────────────────────────────────────────────
     API PÚBLICA
  ───────────────────────────────────────────────────────── */

  /** Abrir/fechar painel */
  global.DashCustomize.togglePanel = function() {
    _panelOpen = !_panelOpen;
    const panel    = document.getElementById('dashPanel');
    const backdrop = document.getElementById('dashPanelBackdrop');
    const editBtn  = document.getElementById('dashEditBtn');

    panel?.classList.toggle('open', _panelOpen);
    backdrop?.classList.toggle('open', _panelOpen);
    editBtn?.classList.toggle('active', _panelOpen);

    if (_panelOpen) {
      _renderWidgetList();
      _syncPanelState();
      document.getElementById('#dashboardView')?.classList.add('dash-edit-mode');
    }
    lucide && lucide.createIcons && lucide.createIcons();
  };

  /** Mostrar/ocultar um widget */
  global.DashCustomize.toggleWidget = function(wid) {
    if (!_cfg.widgets[wid]) return;
    _cfg.widgets[wid].hidden = !_cfg.widgets[wid].hidden;
    _applyLayout();
    _renderWidgetList();
    _syncPanelState();
    _updateBadge();
  };

  /** Alterar span de um widget */
  global.DashCustomize.setSpan = function(wid, span) {
    if (!_cfg.widgets[wid]) return;
    _cfg.widgets[wid].span = span;
    _applyLayout();
    _renderWidgetList();
    _syncPanelState();
  };

  /** Alterar número de colunas do grid */
  global.DashCustomize.setGridCols = function(cols) {
    _cfg.gridCols = cols;
    _applyLayout();
    _syncPanelState();
  };

  /** Aplicar layout preset */
  global.DashCustomize.applyPreset = function(key) {
    const lay = LAYOUTS[key];
    if (!lay) return;
    _cfg.gridCols = lay.cfg.gridCols;
    Object.entries(lay.cfg.widgets).forEach(([wid, wcfg]) => {
      if (_cfg.widgets[wid]) {
        _cfg.widgets[wid].hidden = wcfg.hidden;
        _cfg.widgets[wid].span   = wcfg.span;
        _cfg.widgets[wid].order  = wcfg.order;
      }
    });
    _applyLayout();
    _renderWidgetList();
    _syncPanelState();
    _updateBadge();

    /* Feedback visual no botão do preset */
    const btn = document.querySelector(`.dash-layout-btn[data-layout="${key}"]`);
    if (btn) {
      btn.style.transition = 'transform 0.2s';
      btn.style.transform  = 'scale(0.94)';
      setTimeout(() => { btn.style.transform = ''; }, 180);
    }
  };

  /** Salvar e fechar painel */
  global.DashCustomize.saveAndClose = function() {
    _save();
    _panelOpen = false;
    document.getElementById('dashPanel')?.classList.remove('open');
    document.getElementById('dashPanelBackdrop')?.classList.remove('open');
    document.getElementById('dashEditBtn')?.classList.remove('active');
    document.querySelector('#dashboardView')?.classList.remove('dash-edit-mode');
    _updateBadge();
    // Usar toast do script.js se disponível
    if (typeof toast === 'function') toast('Layout salvo! ✨', 'success', 2000);
  };

  /** Restaurar configuração padrão */
  global.DashCustomize.reset = function() {
    const confirmFn = () => {
      _cfg = _defaultCfg();
      _save();
      _applyLayout();
      _renderWidgetList();
      _syncPanelState();
      _updateBadge();
      if (typeof toast === 'function') toast('Layout restaurado para o padrão.', 'info', 2000);
    };

    if (typeof confirmDialog === 'function') {
      confirmDialog('Restaurar layout padrão?', 'Sua personalização atual será perdida.', '🔄', confirmFn);
    } else {
      if (confirm('Restaurar layout padrão?')) confirmFn();
    }
  };

  /* ─────────────────────────────────────────────────────────
     BADGE "Personalizado" no título do dashboard
  ───────────────────────────────────────────────────────── */
  function _isCustom() {
    const def = _defaultCfg();
    for (const w of WIDGETS) {
      const cw = _cfg.widgets[w.id];
      const dw = def.widgets[w.id];
      if (cw.hidden !== dw.hidden || cw.span !== dw.span || cw.order !== dw.order) return true;
    }
    return String(_cfg.gridCols) !== String(def.gridCols);
  }

  function _updateBadge() {
    const titleEl = document.querySelector('#dashboardView .view-title');
    if (!titleEl) return;
    const existing = titleEl.querySelector('.dash-custom-badge');
    if (_isCustom()) {
      if (!existing) {
        const badge = document.createElement('span');
        badge.className = 'dash-custom-badge';
        badge.innerHTML = '<i data-lucide="sparkles" style="width:9px;height:9px"></i> Personalizado';
        titleEl.appendChild(badge);
        lucide && lucide.createIcons && lucide.createIcons();
      }
    } else {
      existing?.remove();
    }
  }

  /* ─────────────────────────────────────────────────────────
     INICIALIZAÇÃO
  ───────────────────────────────────────────────────────── */
  function _init() {
    _injectCSS();
    _ensureCfg();
    _injectHTML();
    _applyLayout();
    _updateBadge();
    lucide && lucide.createIcons && lucide.createIcons();

    /* Fechar painel com Escape */
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && _panelOpen) {
        global.DashCustomize.togglePanel();
      }
    });

    /* Re-aplicar layout após renderAll (ex: mudança de tema/idioma) */
    const origRenderAll = global.renderAll;
    if (typeof origRenderAll === 'function') {
      global.renderAll = function() {
        origRenderAll.apply(this, arguments);
        setTimeout(_applyLayout, 0);
      };
    }
  }

  /* Aguarda o DOM + script.js + showApp */
  function _waitAndInit() {
    /* Se o app já está visível, inicializar imediatamente */
    if (document.getElementById('app')?.classList.contains('visible')) {
      _init(); return;
    }

    /* Caso contrário, observar quando o app se tornar visível */
    const obs = new MutationObserver(function(mutations) {
      for (const m of mutations) {
        if (m.target.id === 'app' && m.target.classList.contains('visible')) {
          obs.disconnect();
          setTimeout(_init, 50);
          return;
        }
      }
    });
    const appEl = document.getElementById('app');
    if (appEl) obs.observe(appEl, { attributes: true, attributeFilter: ['class'] });
    else document.addEventListener('DOMContentLoaded', function() {
      const app = document.getElementById('app');
      if (app) obs.observe(app, { attributes: true, attributeFilter: ['class'] });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _waitAndInit);
  } else {
    _waitAndInit();
  }

})(window);
