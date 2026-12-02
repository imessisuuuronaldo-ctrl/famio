/* ============================================================
   famio — addons.js
   Логотип, приветствие по времени суток, переключатель тем,
   карточки-сводки. Не ломает основной код index.html.
   ============================================================ */

(function () {
    'use strict';

    // ---------- ТЕМЫ ----------
    const THEMES = [
        { id: 'warm-home',   label: 'Warm Home',   icon: '🌾' },
        { id: 'wine',        label: 'Wine',        icon: '🍷' },
        { id: 'cyber-blue',  label: 'Cyber Blue',  icon: '💠' },
    ];
    const THEME_KEY = 'famio_theme';

    function applyTheme(themeId) {
        if (!THEMES.some(t => t.id === themeId)) themeId = 'warm-home';
        document.body.setAttribute('data-theme', themeId);
        try { localStorage.setItem(THEME_KEY, themeId); } catch (e) {}
        document.querySelectorAll('.theme-pill').forEach(el => {
            el.classList.toggle('active', el.dataset.themeId === themeId);
        });
    }
    function loadTheme() {
        let saved = null;
        try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
        applyTheme(saved || 'warm-home');
    }

    // ---------- ПРИВЕТСТВИЕ ----------
    function greetingByHour() {
        const h = new Date().getHours();
        if (h >= 5 && h < 12)  return 'Доброе утро';
        if (h >= 12 && h < 18) return 'Добрый день';
        if (h >= 18 && h < 23) return 'Добрый вечер';
        return 'Доброй ночи';
    }
    function getUserName() {
        try {
            return localStorage.getItem('famio_user_name') || '';
        } catch (e) { return ''; }
    }

    // ---------- ЛОГОТИП SVG ----------
    function logoSvg() {
        return `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M5 19c0-6 4-11 13-12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            <path d="M9 15c1.5-1.5 2.5-3 3.5-5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
            <ellipse cx="9.5" cy="12" rx="2.2" ry="1.1" transform="rotate(-35 9.5 12)" fill="currentColor" opacity="0.85"/>
            <ellipse cx="11.5" cy="9.5" rx="2" ry="1" transform="rotate(30 11.5 9.5)" fill="currentColor" opacity="0.7"/>
            <ellipse cx="16" cy="7.5" rx="2.2" ry="1.1" transform="rotate(55 16 7.5)" fill="currentColor" opacity="0.85"/>
        </svg>`;
    }

    // ---------- ШАПКА ----------
    function renderHeader() {
        const host = document.getElementById('addonsHeader');
        if (!host) return;
        const name = getUserName();
        const greet = greetingByHour();
        const greetingHtml = name
            ? `${greet}, <span class="addons-user">${escape(name)}</span>!`
            : `${greet}!`;

        host.innerHTML = `
            <div class="addons-header-inner">
                <div class="addons-brand">
                    <span class="addons-logo-mark">${logoSvg()}</span>
                    <span class="addons-logo-text">famio</span>
                </div>
                <div class="addons-greeting">${greetingHtml}</div>
            </div>
            <div class="addons-theme-switch" role="tablist" aria-label="Выбор темы">
                ${THEMES.map(t => `
                    <button class="theme-pill" data-theme-id="${t.id}" type="button" title="${t.label}">
                        <span class="theme-emoji">${t.icon}</span>
                        <span class="theme-label">${t.label}</span>
                    </button>
                `).join('')}
            </div>
        `;
        host.querySelectorAll('.theme-pill').forEach(btn => {
            btn.addEventListener('click', () => applyTheme(btn.dataset.themeId));
        });
        // подсветить активную
        let current = 'warm-home';
        try { current = localStorage.getItem(THEME_KEY) || 'warm-home'; } catch (e) {}
        host.querySelectorAll('.theme-pill').forEach(el => {
            el.classList.toggle('active', el.dataset.themeId === current);
        });
    }

    // ---------- СВОДКА ----------
    function computeSummary() {
        const data = (window.state && window.state.data) ? window.state.data : null;
        if (!data) return { products: 0, expiring: 0, toBuy: 0 };
        const products = Array.isArray(data.products) ? data.products : [];
        const shopping = Array.isArray(data.shopping_list) ? data.shopping_list : [];
        const total = products.length;
        const expiring = products.filter(p => {
            if (!p.expiry_date) return false;
            const today = new Date(); today.setHours(0,0,0,0);
            const d = new Date(p.expiry_date + 'T00:00:00');
            if (isNaN(d.getTime())) return false;
            const diff = Math.round((d - today) / 86400000);
            return diff >= 0 && diff <= 3;
        }).length;
        const toBuy = shopping.filter(i => !i.is_bought).length;
        return { products: total, expiring, toBuy };
    }

    function renderSummary() {
        const host = document.getElementById('addonsSummary');
        if (!host) return;
        const main = document.getElementById('mainScreen');
        if (!main || !main.classList.contains('active')) { host.innerHTML = ''; return; }
        const s = computeSummary();
        host.innerHTML = `
            <div class="summary-grid">
                <div class="summary-card">
                    <div class="summary-emoji">📦</div>
                    <div class="summary-value">${s.products}</div>
                    <div class="summary-label">продуктов дома</div>
                </div>
                <div class="summary-card ${s.expiring > 0 ? 'warn' : ''}">
                    <div class="summary-emoji">⏳</div>
                    <div class="summary-value">${s.expiring}</div>
                    <div class="summary-label">скоро испортятся</div>
                </div>
                <div class="summary-card ${s.toBuy > 0 ? 'accent' : ''}">
                    <div class="summary-emoji">🛒</div>
                    <div class="summary-value">${s.toBuy}</div>
                    <div class="summary-label">в списке покупок</div>
                </div>
            </div>
        `;
    }

    // ---------- УТИЛИТЫ ----------
    function escape(s) {
        return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }

    // ---------- СТИЛИ ADDONS (вставляются один раз) ----------
    function injectStyles() {
        if (document.getElementById('addons-styles')) return;
        const style = document.createElement('style');
        style.id = 'addons-styles';
        style.textContent = `
            /* Шапка-аддон */
            .addons-header {
                background: var(--header-bg);
                padding: calc(12px + env(safe-area-inset-top)) 18px 12px;
                border-bottom: 1px solid var(--border);
                flex-shrink: 0;
                z-index: 9;
            }
            .addons-header-inner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-bottom: 10px;
            }
            .addons-brand {
                display: flex;
                align-items: center;
                gap: 8px;
                color: var(--primary);
                font-weight: 800;
                font-size: 22px;
                letter-spacing: -0.6px;
            }
            .addons-logo-mark {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 32px; height: 32px;
                border-radius: 10px;
                background: linear-gradient(135deg, var(--primary), var(--accent));
                color: #fff;
                box-shadow: 0 4px 12px rgba(101,116,81,.30);
            }
            .addons-logo-text {
                background: linear-gradient(135deg, var(--primary), var(--accent));
                -webkit-background-clip: text; background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .addons-greeting {
                font-size: 12px;
                color: var(--text-secondary);
                text-align: right;
                flex: 1;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .addons-user { color: var(--primary); font-weight: 700; }
            .addons-theme-switch {
                display: flex;
                gap: 6px;
                overflow-x: auto;
                scrollbar-width: none;
                padding-bottom: 2px;
            }
            .addons-theme-switch::-webkit-scrollbar { display: none; }
            .theme-pill {
                flex-shrink: 0;
                border: 1.5px solid var(--border);
                background: var(--card-soft);
                color: var(--text-secondary);
                font-family: inherit;
                font-size: 12px;
                font-weight: 600;
                padding: 6px 10px;
                border-radius: 20px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 5px;
                transition: all .18s ease;
                white-space: nowrap;
            }
            .theme-pill:active { transform: scale(.95); }
            .theme-pill.active {
                background: var(--primary);
                color: #fff;
                border-color: var(--primary);
                box-shadow: 0 4px 12px rgba(101,116,81,.35);
            }
            .theme-emoji { font-size: 13px; line-height: 1; }

            /* Сводка */
            .addons-summary { padding: 14px 18px 0; }
            .addons-summary:empty { display: none; }
            .summary-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
            }
            .summary-card {
                background: var(--card);
                background-image: var(--card-gradient);
                border: 1px solid var(--border);
                border-radius: 16px;
                padding: 12px 8px;
                text-align: center;
                box-shadow: var(--shadow);
                transition: all .2s ease;
            }
            .summary-card.warn {
                border-color: var(--warning);
                box-shadow: 0 4px 16px rgba(200,149,74,.25);
            }
            .summary-card.accent {
                border-color: var(--primary);
                box-shadow: 0 4px 16px rgba(101,116,81,.25);
            }
            .summary-emoji { font-size: 18px; margin-bottom: 4px; }
            .summary-value {
                font-size: 22px;
                font-weight: 800;
                letter-spacing: -0.5px;
                color: var(--text);
                line-height: 1.1;
            }
            .summary-card.warn .summary-value { color: var(--warning); }
            .summary-card.accent .summary-value { color: var(--primary); }
            .summary-label {
                font-size: 10px;
                color: var(--text-secondary);
                margin-top: 3px;
                font-weight: 600;
                line-height: 1.3;
            }

            /* Тёмные темы — усилить свечение активной темы */
            body[data-theme="wine"] .theme-pill.active {
                box-shadow: 0 0 16px rgba(255,77,121,.55);
                background: var(--primary);
            }
            body[data-theme="cyber-blue"] .theme-pill.active {
                box-shadow: 0 0 16px rgba(0,216,255,.55);
                background: var(--primary);
            }
        `;
        document.head.appendChild(style);
    }

    // ---------- ПУБЛИЧНЫЕ ХУКИ ----------
    window.renderAddons = function () {
        renderHeader();
        renderSummary();
    };
    window.renderAddonsSummary = function () {
        renderSummary();
    };
    window.initAddons = function () {
        injectStyles();
        loadTheme();
        renderHeader();
        renderSummary();
    };

    // ---------- ПЕРЕРИСОВКА ПОЛЛИНГОМ ----------
    // Периодически обновляем сводку, если данные изменились через pullRemote
    let _lastSig = '';
    setInterval(() => {
        if (!window.state || !window.state.data) return;
        const s = computeSummary();
        const sig = s.products + '|' + s.expiring + '|' + s.toBuy;
        if (sig !== _lastSig) {
            _lastSig = sig;
            renderSummary();
        }
    }, 2000);

    // ---------- АВТОЗАПУСК ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.initAddons);
    } else {
        window.initAddons();
    }
})();
