(function() {
  function fixQuickButtons() {
    document.querySelectorAll('button').forEach(btn => {
      const t = btn.textContent.trim();
      if (['Молоко', 'Хлеб', 'Яйца', 'Вода', 'Сыр', 'Фрукты', 'Овощи'].some(w => t.includes(w)) && btn.offsetHeight < 45) {
        btn.style.cssText = 'background: rgba(101,116,81,0.18) !important; color: #EFE6D8 !important; border: 1px solid rgba(168,177,142,0.38) !important; border-radius: 999px !important; padding: 6px 12px !important; margin: 3px !important; font-size: 13px !important; display: inline-flex !important; align-items: center !important; gap: 5px !important;';
      }
    });
  }
  setInterval(fixQuickButtons, 700);
})();
/* ============================================================
   famio — features.js
   Дом, Задачи, Фортуна, Штрафы, Отчёт, Витрина желаний,
   Карма родителей, Роли и Список покупок внутри Запасов.
   ============================================================ */

(function () {
    'use strict';

    // ============================================================
    // ИКОНКИ (Lucide-style)
    // ============================================================
    const I = {
        home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
        heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
        edit: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
        trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
        user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        wheel: '<circle cx="12" cy="12" r="10"/><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m4.93 19.07 14.14-14.14"/><circle cx="12" cy="12" r="2"/>',
        alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
        gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8"/><path d="M16.5 8a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8"/>',
        star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
        arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
        cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
        settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
        x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    };
    function ic(name, size = 18) {
        const path = I[name] || I.alert;
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:middle;">${path}</svg>`;
    }

    // ============================================================
    // УТИЛИТЫ И ДОСТУП К ДАННЫМ
    // ============================================================
    const $ = (id) => document.getElementById(id);
    const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const esc = (s) => {
        if (s == null) return '';
        return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    };
    const nowDate = () => new Date();
    const monthKey = () => {
        const d = nowDate();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    };
    const today = () => nowDate().toISOString().slice(0, 10);

    function getState() { return window.state || null; }
    function getData() {
        const s = getState();
        if (!s || !s.data) return null;
        // Инициализация новых полей, если их нет
        const d = s.data;
        if (!Array.isArray(d.family_tasks)) d.family_tasks = [];
        if (!Array.isArray(d.family_wishes)) d.family_wishes = [];
        if (!Array.isArray(d.family_penalties)) d.family_penalties = [];
        if (!Array.isArray(d.family_members)) d.family_members = [];
        if (typeof d.parent_rating !== 'number') d.parent_rating = 100;
        return d;
    }

    function getRole() {
        try { return localStorage.getItem('famio_role') || 'child'; } catch (e) { return 'child'; }
    }
    function setRole(role) {
        try { localStorage.setItem('famio_role', role); } catch (e) {}
    }

    function getMe() {
        const s = getState();
        if (!s || !s.userName) return null;
        const d = getData();
        if (!d) return null;
        let me = d.family_members.find(m => m.name.toLowerCase() === s.userName.toLowerCase());
        if (!me) {
            me = { id: uid(), name: s.userName, role: getRole(), points: 0 };
            d.family_members.push(me);
        }
        return me;
    }

    function saveDataSafe() {
        if (typeof window.saveData === 'function') {
            try { window.saveData(); } catch (e) { console.error('saveData error', e); }
        }
    }
    function render() {
        if (typeof window.renderCurrentTab === 'function') window.renderCurrentTab();
    }
    function toast(msg, type) {
        if (typeof window.showToast === 'function') window.showToast(msg, type);
        else console.log('[famio]', msg);
    }

    // ============================================================
    // ПЕРЕХВАТ GIST: не даём parseGistContent затереть новые поля
    // ============================================================
    let origParse = null;
    let newKeys = ['family_tasks', 'family_wishes', 'family_penalties', 'family_members', 'parent_rating'];

    function installParseHook() {
        // Если parseGistContent уже глобальная и ещё не обёрнута
        if (window.parseGistContent && !window.parseGistContent.__famioWrapped) {
            origParse = window.parseGistContent;
            const wrapped = function (gist) {
                const base = origParse(gist);
                // Достаём сырые данные из файла
                try {
                    const file = gist.files && gist.files['famio_family.json'];
                    if (file && file.content) {
                        const raw = JSON.parse(file.content);
                        newKeys.forEach(k => {
                            if (raw[k] !== undefined) base[k] = raw[k];
                        });
                    }
                } catch (e) {
                    console.warn('features.js: не удалось прочитать новые поля', e);
                }
                // Гарантируем массивы
                newKeys.forEach(k => { if (base[k] === undefined && k !== 'parent_rating') base[k] = []; });
                if (typeof base.parent_rating !== 'number') base.parent_rating = 100;
                return base;
            };
            wrapped.__famioWrapped = true;
            window.parseGistContent = wrapped;
        }
    }

    // ============================================================
    // СТИЛИ (встроены в <style>)
    // ============================================================
    function injectStyles() {
        if ($('famio-features-styles')) return;
        const style = document.createElement('style');
        style.id = 'famio-features-styles';
        style.textContent = `
            /* Переключение ролей в профиле */
            .role-switch { display: flex; gap: 8px; margin-top: 6px; }
            .role-btn {
                flex: 1; padding: 11px 14px; border-radius: 12px;
                background: var(--card-soft); border: 1.5px solid var(--border);
                font-family: inherit; font-size: 13px; font-weight: 700;
                color: var(--text-secondary); cursor: pointer;
                display: flex; align-items: center; justify-content: center; gap: 6px;
                transition: all .18s ease;
            }
            .role-btn.active {
                background: var(--primary); border-color: var(--primary);
                color: var(--bg); box-shadow: 0 4px 14px rgba(101,116,81,.35);
            }
            body[data-theme="warm-home"] .role-btn.active { color: #fff; }
            .role-btn svg { width: 16px; height: 16px; }

            /* Подвкладки внутри Запасов */
            .stocks-subtabs { display: flex; gap: 6px; margin-bottom: 14px; background: var(--card-soft); padding: 4px; border-radius: var(--radius-sm); border: 1px solid var(--border); }
            .stocks-subtab { flex: 1; padding: 10px; text-align: center; font-size: 13px; font-weight: 700; background: transparent; border: none; border-radius: 10px; color: var(--text-secondary); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: all .18s ease; }
            .stocks-subtab.active { background: var(--card); color: var(--text); box-shadow: 0 2px 6px rgba(0,0,0,.15); }
            .stocks-subtab svg { width: 16px; height: 16px; }

            /* Вкладка Дом */
            .home-subtabs { display: flex; gap: 6px; margin-bottom: 14px; }
            .home-subtab { flex: 1; padding: 12px; border-radius: 14px; background: var(--card-soft); border: 1.5px solid var(--border); font-family: inherit; font-size: 13px; font-weight: 700; color: var(--text-secondary); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
            .home-subtab.active { background: var(--primary); border-color: var(--primary); color: var(--bg); box-shadow: 0 4px 14px rgba(101,116,81,.35); }
            body[data-theme="warm-home"] .home-subtab.active { color: #fff; }
            .home-subtab svg { width: 18px; height: 18px; }

            /* Карточки задач, желаний, штрафов */
            .task-card, .wish-card, .penalty-card, .report-card, .family-card {
                background: var(--card); background-image: var(--card-gradient);
                border: 1px solid var(--border); border-radius: 16px;
                padding: 14px 16px; margin-bottom: 10px;
                box-shadow: var(--shadow);
            }
            .task-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 6px; }
            .task-title { font-size: 15px; font-weight: 800; color: var(--text); flex: 1; word-break: break-word; }
            .task-points { font-size: 14px; font-weight: 800; color: var(--primary); background: var(--primary-light); padding: 4px 10px; border-radius: 10px; white-space: nowrap; }
            .task-meta { font-size: 12px; color: var(--text-secondary); display: flex; flex-wrap: wrap; gap: 4px 10px; margin-bottom: 10px; }
            .task-meta svg { width: 12px; height: 12px; }
            .task-actions { display: flex; gap: 8px; flex-wrap: wrap; }
            .task-actions .btn { flex: 1; min-width: 100px; padding: 9px 12px; font-size: 12.5px; border-radius: 11px; }
            .task-actions .btn svg { width: 14px; height: 14px; }
            .task-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 800; padding: 3px 8px; border-radius: 999px; background: var(--primary-light); color: var(--primary); }
            .task-badge.general { background: var(--warning-light); color: var(--warning); }
            .task-badge.personal { background: var(--success-light); color: var(--success); }
            .task-badge.done { background: var(--success); color: var(--bg); }
            body[data-theme="warm-home"] .task-badge.done { color: #fff; }

            /* Шапка раздела с кнопкой */
            .section-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 8px; flex-wrap: wrap; }
            .section-top .btn-small { padding: 9px 14px; font-size: 13px; border-radius: 12px; }
            .section-top .btn-small svg { width: 14px; height: 14px; }

            /* Плашки родителей */
            .parent-notice {
                background: var(--primary-light); border: 1px solid var(--primary);
                border-radius: 14px; padding: 12px 14px; margin-bottom: 12px;
                font-size: 13px; color: var(--text); line-height: 1.4;
                display: flex; align-items: flex-start; gap: 10px;
            }
            .parent-notice svg { color: var(--primary); flex-shrink: 0; margin-top: 1px; width: 18px; height: 18px; }
            .parent-notice-actions { display: flex; gap: 8px; margin-top: 10px; }
            .parent-notice-actions .btn { flex: 1; padding: 8px 10px; font-size: 12px; border-radius: 10px; }
            .parent-notice-actions .btn svg { width: 14px; height: 14px; }

            /* Колесо */
            .wheel-wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 8px 0; }
            .wheel { width: 220px; height: 220px; border-radius: 50%; border: 6px solid var(--border); box-shadow: 0 8px 24px rgba(0,0,0,.25), inset 0 0 0 4px var(--card-soft); position: relative; overflow: hidden; }
            .wheel-inner { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
            .wheel-label { font-size: 12px; font-weight: 800; position: absolute; transform-origin: center; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.4); }
            .wheel-pointer { width: 0; height: 0; border-left: 14px solid transparent; border-right: 14px solid transparent; border-top: 26px solid var(--danger); margin-bottom: -6px; filter: drop-shadow(0 2px 4px rgba(0,0,0,.3)); z-index: 5; }
            .wheel-spin-btn { padding: 14px 28px; font-size: 15px; }
            .wheel-members { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
            .wheel-member { padding: 8px 14px; border-radius: 999px; background: var(--card-soft); border: 1.5px solid var(--border); font-size: 13px; font-weight: 600; cursor: pointer; color: var(--text-secondary); }
            .wheel-member.active { background: var(--primary); border-color: var(--primary); color: var(--bg); }
            body[data-theme="warm-home"] .wheel-member.active { color: #fff; }

            /* Витрина желаний */
            .wish-card { display: flex; flex-direction: column; gap: 8px; }
            .wish-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
            .wish-title { font-size: 15px; font-weight: 800; color: var(--text); flex: 1; }
            .wish-price { font-size: 14px; font-weight: 800; color: var(--primary); background: var(--primary-light); padding: 4px 10px; border-radius: 10px; white-space: nowrap; }
            .wish-meta { font-size: 12px; color: var(--text-secondary); }
            .wish-status { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 999px; background: var(--warning-light); color: var(--warning); }
            .wish-status.purchased { background: var(--primary-light); color: var(--primary); }
            .wish-status.done { background: var(--success-light); color: var(--success); }
            .wish-actions { display: flex; gap: 8px; }
            .wish-actions .btn { flex: 1; padding: 9px 12px; font-size: 12.5px; border-radius: 11px; }

            /* Карма родителей */
            .parent-rating {
                background: var(--card-soft); border-radius: 14px; padding: 12px 14px;
                display: flex; justify-content: space-between; align-items: center;
                margin-bottom: 14px; border: 1px solid var(--border);
            }
            .parent-rating-label { font-size: 12px; color: var(--text-secondary); font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
            .parent-rating-value { font-size: 20px; font-weight: 800; color: var(--primary); }

            /* Отчёт за месяц */
            .report-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px; }
            .report-card { text-align: center; }
            .report-card-value { font-size: 26px; font-weight: 800; color: var(--primary); line-height: 1.1; }
            .report-card-label { font-size: 11px; color: var(--text-secondary); font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 6px; }
            .report-list { margin-top: 10px; font-size: 13px; color: var(--text); line-height: 1.5; }
            .report-list li { list-style: none; padding: 4px 0; border-bottom: 1px dashed var(--border); }
            .report-list li:last-child { border-bottom: none; }

            /* Формы создания задач/желаний/штрафов */
            .preset-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
            .preset-btn {
                padding: 8px 14px; border-radius: 999px; background: var(--card-soft);
                border: 1.5px solid var(--border); font-family: inherit; font-size: 13px;
                font-weight: 700; color: var(--text-secondary); cursor: pointer;
                transition: all .18s ease;
            }
            .preset-btn.active { background: var(--primary); border-color: var(--primary); color: var(--bg); }
            body[data-theme="warm-home"] .preset-btn.active { color: #fff; }

            /* Дополнительные кнопки ролей */
            .role-pill { display: inline-flex; align-items: center; gap: 4px; padding: 3px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 800; }
            .role-pill.parent { background: var(--primary); color: var(--bg); }
            .role-pill.child { background: var(--card-soft); color: var(--text-secondary); }
            body[data-theme="warm-home"] .role-pill.parent { color: #fff; }

            /* Общая сетка */
            .features-empty {
                padding: 26px 18px; text-align: center; border-radius: 14px;
                border: 1px dashed var(--border); color: var(--text-secondary);
                font-size: 13px; line-height: 1.5;
            }
        `;
        document.head.appendChild(style);
    }

    // ============================================================
    // 1. ПОДМЕНА НИЖНЕЙ НАВИГАЦИИ: shopping → home
    // ============================================================
    function patchBottomNav() {
        const nav = document.querySelector('.bottom-nav');
        if (!nav) return;
        const btn = nav.querySelector('[data-tab="shopping"]');
        if (!btn) return;
        if (btn.dataset.famioPatched === '1') return;
        btn.dataset.famioPatched = '1';
        btn.dataset.tab = 'home';
        btn.setAttribute('data-tab', 'home');
        // Меняем иконку и подпись
        const iconEl = btn.querySelector('.nav-icon');
        if (iconEl) iconEl.innerHTML = ic('home', 22);
        const label = btn.querySelector('.nav-label');
        if (label) label.textContent = 'Дом';
        // Переопределяем onclick
        btn.onclick = (e) => {
            e.preventDefault();
            if (typeof window.switchMainTab === 'function') {
                // Передаём как 'shopping', но внутри renderCurrentTab мы отрендерим Дом
                window.switchMainTab('shopping');
            }
        };
    }

    // ============================================================
    // 2. ПОДМЕНА renderCurrentTab: 'shopping' → 'Дом', 'stocks' → подвкладки
    // ============================================================
    let origRenderCurrentTab = null;
    let stocksSubview = 'available'; // 'available' | 'shopping'

    function installRenderHook() {
        if (!window.renderCurrentTab || window.renderCurrentTab.__famioFeaturesWrapped) return;
        origRenderCurrentTab = window.renderCurrentTab;
        const wrapped = function () {
            const s = getState();
            if (!s) return origRenderCurrentTab();
            if (s.currentTab === 'shopping') {
                // Рендерим Дом
                renderHomeFeatures($('contentArea'));
                // Прячем FAB (у Дома своя кнопка добавления)
                const fab = $('fabAdd');
                if (fab) fab.style.display = 'none';
                return;
            }
            // Перерисовка через оригинал
            origRenderCurrentTab();
            // После рендера stocks — добавим подвкладки и список покупок
            if (s.currentTab === 'stocks') {
                renderStocksWithSubtabs($('contentArea'));
            }
        };
        wrapped.__famioFeaturesWrapped = true;
        window.renderCurrentTab = wrapped;
    }

    // ============================================================
    // 3. ПРОФИЛЬ — роль + сохранение
    // ============================================================
    function installProfileHook() {
        if (!window.openProfileModal || window.openProfileModal.__famioWrapped) return;
        const orig = window.openProfileModal;
        const wrapped = function () {
            orig();
            setTimeout(() => {
                const modal = $('modalSheet');
                if (!modal) return;
                if (modal.querySelector('.role-switch')) return;
                const familyInfo = modal.querySelector('.profile-family-info');
                const target = familyInfo || modal.querySelector('.modal-actions');
                if (!target) return;
                const block = document.createElement('div');
                block.innerHTML = `
                    <div class="field">
                        <label>Моя роль</label>
                        <div class="role-switch">
                            <button class="role-btn ${getRole() === 'parent' ? 'active' : ''}" data-role="parent" onclick="famioSetRole('parent')">${ic('users',16)}<span>Родитель</span></button>
                            <button class="role-btn ${getRole() === 'child' ? 'active' : ''}" data-role="child" onclick="famioSetRole('child')">${ic('user',16)}<span>Ребёнок</span></button>
                        </div>
                    </div>
                `;
                if (familyInfo && familyInfo.parentNode) {
                    familyInfo.parentNode.insertBefore(block, familyInfo);
                } else {
                    target.parentNode.insertBefore(block, target);
                }
            }, 30);
        };
        wrapped.__famioWrapped = true;
        window.openProfileModal = wrapped;
    }

    window.famioSetRole = function (role) {
        setRole(role);
        const me = getMe();
        if (me) me.role = role;
        saveDataSafe();
        document.querySelectorAll('.role-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.role === role);
        });
        toast(role === 'parent' ? 'Роль: Родитель' : 'Роль: Ребёнок');
    };

    // ============================================================
    // 4. ЗАПАСЫ — подвкладки «В наличии» / «Список покупок»
    // ============================================================
    function renderStocksWithSubtabs(area) {
        if (!area) return;
        const s = getState();
        if (!s || s.currentTab !== 'stocks') return;
        // Если уже отрендерено — не дублируем
        if (area.querySelector('.stocks-subtabs')) return;

        // Находим старый заголовок «Запасы» и список
        // Просто пересобираем area заново
        const data = getData();
        if (!data) return;

        let html = `<div class="stocks-subtabs">
            <button class="stocks-subtab ${stocksSubview === 'available' ? 'active' : ''}" onclick="famioStocksSubview('available')">${ic('list',16)}<span>В наличии</span></button>
            <button class="stocks-subtab ${stocksSubview === 'shopping' ? 'active' : ''}" onclick="famioStocksSubview('shopping')">${ic('cart',16)}<span>Список покупок</span></button>
        </div>`;

        if (stocksSubview === 'available') {
            // Рисуем продукты
            const products = data.products || [];
            html += `<div class="section-header"><div class="section-title">В наличии</div></div>`;
            if (!products.length) {
                html += `<div class="empty-state"><div class="empty-emoji">${ic('list',44)}</div><div class="empty-title">Пока пусто</div><div class="empty-text">Нажмите «+», чтобы добавить продукт</div></div>`;
            } else {
                const sorted = [...products].sort((a,b) => {
                    const da = a.expiry_date ? (new Date(a.expiry_date) - new Date()) : 9999999;
                    const db = b.expiry_date ? (new Date(b.expiry_date) - new Date()) : 9999999;
                    return da - db;
                });
                sorted.forEach(p => {
                    const exp = p.expiry_date ? `<span class="item-badge ${window.expiryClass ? window.expiryClass(p.expiry_date) : ''}">${esc(p.expiry_date)}</span>` : '';
                    const loc = p.location ? `<span class="item-badge">${esc(p.location)}</span>` : '';
                    const qty = p.quantity ? `<span>${esc(p.quantity)}</span>` : '';
                    html += `<div class="item-card">
                        <div class="item-main">
                            <div class="item-title">${esc(p.name)}</div>
                            <div class="item-meta">${loc} ${qty} ${exp}</div>
                        </div>
                        <div class="item-actions">
                            <button class="mini-btn" onclick="editProduct('${p.id}')">${ic('edit',16)}</button>
                            <button class="mini-btn danger" onclick="deleteProduct('${p.id}')">${ic('trash',16)}</button>
                        </div>
                    </div>`;
                });
            }
        } else {
            // Рисуем список покупок
            const items = data.shopping_list || [];
            const boughtCount = items.filter(i => i.is_bought).length;
            html += `<div class="section-header"><div class="section-title">Список покупок</div>${boughtCount > 0 ? `<button class="btn btn-ghost btn-small" onclick="clearBought()">Очистить (${boughtCount})</button>` : ''}</div>`;
            if (!items.length) {
                html += `<div class="empty-state"><div class="empty-emoji">${ic('cart',44)}</div><div class="empty-title">Список пуст</div><div class="empty-text">Нажмите «+», чтобы добавить товар</div></div>`;
            } else {
                const unbought = items.filter(i => !i.is_bought);
                const bought = items.filter(i => i.is_bought);
                [...unbought, ...bought].forEach(item => {
                    html += `<div class="checkbox-item ${item.is_bought ? 'bought' : ''}" onclick="toggleBought('${item.id}')">
                        <div class="checkbox ${item.is_bought ? 'checked' : ''}">${item.is_bought ? ic('check',15) : ''}</div>
                        <div class="item-main"><div class="item-title">${esc(item.name)}</div></div>
                        <button class="mini-btn danger" onclick="event.stopPropagation();deleteShopItem('${item.id}')">${ic('trash',16)}</button>
                    </div>`;
                });
            }
        }

        area.innerHTML = html;

        // Управляем FAB: на «Запасах» он нужен всегда
        const fab = $('fabAdd');
        if (fab) {
            fab.style.display = 'flex';
            fab.onclick = () => {
                if (stocksSubview === 'shopping') {
                    if (typeof window.openShopModal === 'function') window.openShopModal();
                } else {
                    if (typeof window.openProductModal === 'function') window.openProductModal();
                }
            };
        }
    }

    window.famioStocksSubview = function (view) {
        stocksSubview = view;
        render();
    };

    // ============================================================
    // 5. ДОМ: главный рендер
    // ============================================================
    let homeSubview = 'tasks'; // 'tasks' | 'wishes'

    function renderHomeFeatures(area) {
        if (!area) return;
        const data = getData();
        if (!data) return;
        const s = getState();
        const me = getMe();
        const isParent = getRole() === 'parent';

        let html = `<div class="home-subtabs">
            <button class="home-subtab ${homeSubview === 'tasks' ? 'active' : ''}" onclick="famioHomeSubview('tasks')">${ic('check',18)}<span>Задачи</span></button>
            <button class="home-subtab ${homeSubview === 'wishes' ? 'active' : ''}" onclick="famioHomeSubview('wishes')">${ic('gift',18)}<span>Желания</span></button>
        </div>`;

        // Плашки родителю (вверху)
        html += renderParentNotices(data, isParent);

        if (homeSubview === 'tasks') {
            html += renderTasks(data, me, isParent);
        } else {
            html += renderWishes(data, me, isParent);
        }

        area.innerHTML = html;
    }

    window.famioHomeSubview = function (view) {
        homeSubview = view;
        render();
    };

    // ---------- Плашки родителю ----------
    function renderParentNotices(data, isParent) {
        if (!isParent) return '';
        let notices = '';
        // Желания на подтверждении
        (data.family_wishes || []).filter(w => w.status === 'pending_approval').forEach(w => {
            notices += `<div class="parent-notice">
                ${ic('alert',18)}
                <div style="flex:1">
                    <b>${esc(w.owner)}</b> добавил(а) желание: <b>${esc(w.title)}</b> за ${w.price} б.
                    <div class="parent-notice-actions">
                        <button class="btn btn-primary" onclick="famioApproveWish('${w.id}')">${ic('check',14)}<span>Одобрить</span></button>
                        <button class="btn btn-ghost" onclick="famioRejectWish('${w.id}')">${ic('x',14)}<span>Отклонить</span></button>
                    </div>
                </div>
            </div>`;
        });
        // Купленные желания (ждут выполнения)
        (data.family_wishes || []).filter(w => w.status === 'purchased').forEach(w => {
            notices += `<div class="parent-notice">
                ${ic('star',18)}
                <div style="flex:1">
                    <b>${esc(w.owner)}</b> купил(а): <b>${esc(w.title)}</b> за ${w.price} б.
                    <div class="parent-notice-actions">
                        <button class="btn btn-primary" onclick="famioFulfillWish('${w.id}')">${ic('check',14)}<span>Выполнено</span></button>
                        <button class="btn btn-ghost" onclick="famioCancelWish('${w.id}')">${ic('x',14)}<span>Отменить</span></button>
                    </div>
                </div>
            </div>`;
        });
        return notices;
    }

    // ---------- Задачи ----------
    function renderTasks(data, me, isParent) {
        const tasks = data.family_tasks || [];
        const penalties = data.family_penalties || [];
        const month = monthKey();

        let html = `<div class="section-top">
            <div class="section-title">Задачи и Фортуна</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-small" onclick="famioOpenTaskModal()">${ic('plus',14)}<span>Задача</span></button>
                ${isParent ? `<button class="btn btn-danger-ghost btn-small" onclick="famioOpenPenaltyModal()">${ic('alert',14)}<span>Штраф</span></button>` : ''}
                <button class="btn btn-secondary btn-small" onclick="famioOpenReportModal()">${ic('star',14)}<span>Отчёт</span></button>
            </div>
        </div>`;

        // Плашка рейтинга родителей
        html += `<div class="parent-rating">
            <div>
                <div class="parent-rating-label">Карма родителей</div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">Рейтинг доверия семьи</div>
            </div>
            <div class="parent-rating-value">${data.parent_rating || 100}%</div>
        </div>`;

        // Личные + общие задачи
        const activeTasks = tasks.filter(t => t.status !== 'done');
        const doneTasks = tasks.filter(t => t.status === 'done');
        if (!activeTasks.length) {
            html += `<div class="features-empty">Пока нет активных задач. Добавьте первую!</div>`;
        } else {
            activeTasks.forEach(t => { html += renderTaskCard(t, me, isParent); });
        }

        // История
        if (doneTasks.length) {
            html += `<div style="margin-top:16px;margin-bottom:8px;font-size:13px;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.5px;">Выполненные</div>`;
            doneTasks.slice(-5).reverse().forEach(t => { html += renderTaskCard(t, me, isParent, true); });
        }
        return html;
    }

    function renderTaskCard(t, me, isParent, isDone) {
        const isGeneral = t.type === 'general';
        const badgeClass = isDone ? 'done' : (isGeneral ? 'general' : 'personal');
        const badgeLabel = isDone ? 'Готово' : (isGeneral ? 'Для всех' : 'Личная');
        const assigned = t.assignedTo;
        const canTake = isGeneral && !assigned && !isDone;
        const canComplete = !isDone && (
            (!isGeneral && assigned && me && assigned.toLowerCase() === me.name.toLowerCase()) ||
            (isGeneral && assigned && me && assigned.toLowerCase() === me.name.toLowerCase()) ||
            (isParent && assigned)
        );
        const canSpin = isGeneral && !assigned && !isDone;

        return `<div class="task-card">
            <div class="task-top">
                <div class="task-title">${esc(t.title)}</div>
                <div class="task-points">${t.points} б.</div>
            </div>
            <div class="task-meta">
                <span class="task-badge ${badgeClass}">${ic(isGeneral ? 'users' : 'user',12)} ${badgeLabel}</span>
                ${assigned ? `<span>${ic('user',12)} ${esc(assigned)}</span>` : `<span>не назначена</span>`}
                ${t.createdBy ? `<span>от ${esc(t.createdBy)}</span>` : ''}
            </div>
            <div class="task-actions">
                ${canTake ? `<button class="btn btn-secondary" onclick="famioTakeTask('${t.id}')">${ic('check',14)}<span>Забираю!</span></button>` : ''}
                ${canComplete ? `<button class="btn btn-primary" onclick="famioCompleteTask('${t.id}')">${ic('check',14)}<span>Выполнено</span></button>` : ''}
                ${canSpin ? `<button class="btn btn-secondary" onclick="famioOpenWheel('${t.id}')">${ic('wheel',14)}<span>Фортуна</span></button>` : ''}
                ${isParent && !isDone ? `<button class="btn btn-ghost" onclick="famioDeleteTask('${t.id}')">${ic('trash',14)}</button>` : ''}
            </div>
        </div>`;
    }

    window.famioOpenTaskModal = function () {
        const data = getData();
        if (!data) return;
        const members = data.family_members || [];
        const me = getMe();
        let presets = [10, 20, 40];
        let html = window.modalHeader('Новая задача') + `
            <div class="field"><label>Название задачи</label>
                <input class="input" id="ft_title" placeholder="Помыть посуду" maxlength="80"></div>
            <div class="field"><label>Тип</label>
                <select class="select" id="ft_type" onchange="famioTaskTypeChange()">
                    <option value="general">Общая (для всех)</option>
                    <option value="personal">Личная</option>
                </select></div>
            <div class="field" id="ft_assignee_wrap" style="display:none">
                <label>Назначить</label>
                <select class="select" id="ft_assignee">
                    ${members.map(m => `<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}
                </select></div>
            <div class="field"><label>Баллы</label>
                <div class="preset-row">
                    ${presets.map(p => `<button class="preset-btn" data-points="${p}" onclick="famioSelectPreset(${p}, this)">${p} б.</button>`).join('')}
                </div>
                <input class="input" id="ft_points" type="number" min="1" value="20" style="margin-top:6px">
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-primary" onclick="famioSaveTask()">Создать</button>
            </div>
        `;
        window.openModal(html);
        setTimeout(() => $('ft_title') && $('ft_title').focus(), 100);
    };

    window.famioTaskTypeChange = function () {
        const type = $('ft_type').value;
        $('ft_assignee_wrap').style.display = type === 'personal' ? 'block' : 'none';
    };
    window.famioSelectPreset = function (p, btn) {
        $('ft_points').value = p;
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    };

    window.famioSaveTask = function () {
        const data = getData();
        if (!data) return;
        const title = $('ft_title').value.trim();
        if (!title) return toast('Введите название', 'error');
        const type = $('ft_type').value;
        const points = parseInt($('ft_points').value) || 10;
        const s = getState();
        const me = getMe();
        const assignedTo = type === 'personal' ? $('ft_assignee').value : null;
        data.family_tasks.push({
            id: uid(),
            title, type, points,
            assignedTo,
            createdBy: (me && me.name) || (s && s.userName) || 'Кто-то',
            createdAt: new Date().toISOString(),
            status: assignedTo ? 'assigned' : 'open',
        });
        window.closeModal();
        saveDataSafe();
        render();
        toast('Задача создана', 'success');
    };

    window.famioTakeTask = function (id) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === id);
        if (!t) return;
        const me = getMe();
        if (!me) return;
        t.assignedTo = me.name;
        t.status = 'assigned';
        saveDataSafe();
        render();
        toast('Задача назначена на вас');
    };

    window.famioCompleteTask = function (id) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === id);
        if (!t) return;
        const me = getMe();
        if (!me) return;
        // Начисляем баллы исполнителю
        const assigneeName = t.assignedTo || me.name;
        let assignee = data.family_members.find(m => m.name.toLowerCase() === assigneeName.toLowerCase());
        if (!assignee) {
            assignee = { id: uid(), name: assigneeName, role: 'child', points: 0 };
            data.family_members.push(assignee);
        }
        assignee.points = (assignee.points || 0) + t.points;
        t.status = 'done';
        t.completedAt = new Date().toISOString();
        t.completedBy = me.name;
        saveDataSafe();
        render();
        toast(`Задача выполнена! ${assigneeName} +${t.points} б.`, 'success');
    };

    window.famioDeleteTask = function (id) {
        if (!confirm('Удалить задачу?')) return;
        const data = getData();
        if (!data) return;
        data.family_tasks = data.family_tasks.filter(x => x.id !== id);
        saveDataSafe();
        render();
    };

    // ---------- Колесо Фортуны ----------
    window.famioOpenWheel = function (taskId) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === taskId);
        if (!t) return;
        const members = (data.family_members || []).map(m => m.name);
        if (!members.length) return toast('Нет участников', 'error');
        let html = window.modalHeader('Колесо Фортуны') + `
            <div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;line-height:1.4">
                Кто будет выполнять: <b>${esc(t.title)}</b>?<br>Выберите участников (чекбоксы):
            </div>
            <div class="wheel-members" id="wheelMembers">
                ${members.map(m => `<div class="wheel-member active" data-name="${esc(m)}" onclick="this.classList.toggle('active')">${esc(m)}</div>`).join('')}
            </div>
            <div style="margin-top:16px" class="wheel-wrap">
                <div class="wheel-pointer"></div>
                <div class="wheel" id="wheel">
                    <div class="wheel-inner" id="wheelInner"></div>
                </div>
                <button class="btn btn-primary wheel-spin-btn" id="wheelSpinBtn" onclick="famioSpinWheel('${t.id}')">${ic('wheel',18)}<span>Крутить!</span></button>
            </div>
            <div class="modal-actions" style="margin-top:16px">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
            </div>
        `;
        window.openModal(html);
        setTimeout(() => famioDrawWheel(), 50);
    };

    function famioDrawWheel(winner) {
        const inner = $('wheelInner');
        if (!inner) return;
        const members = Array.from(document.querySelectorAll('#wheelMembers .wheel-member.active')).map(m => m.dataset.name);
        if (!members.length) {
            inner.innerHTML = `<div style="font-size:12px;color:var(--text-secondary)">Выберите участников</div>`;
            return;
        }
        const colors = ['#657451', '#A8B18E', '#D4A85A', '#B85B4A', '#4F5B3E', '#8B5CF6'];
        const n = members.length;
        let html = '';
        members.forEach((m, i) => {
            const start = (i / n) * 360;
            const end = ((i + 1) / n) * 360;
            const color = colors[i % colors.length];
            // Простая отрисовка сегментов через conic-gradient будем делать на div
            html += `<div style="position:absolute;inset:0;background:conic-gradient(${color} ${start}deg ${end}deg, transparent ${end}deg 360deg);border-radius:50%"></div>`;
        });
        inner.innerHTML = `<div style="position:absolute;inset:0;border-radius:50%;overflow:hidden;">${html}</div>
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;">
                <div style="width:60px;height:60px;background:var(--card);border:4px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--primary);font-size:11px;z-index:2;">${ic('star',20)}</div>
            </div>`;
    }

    window.famioSpinWheel = function (taskId) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === taskId);
        if (!t) return;
        const members = Array.from(document.querySelectorAll('#wheelMembers .wheel-member.active')).map(m => m.dataset.name);
        if (members.length < 2) return toast('Выберите хотя бы 2 участников', 'error');
        const wheel = $('wheel');
        const winner = members[Math.floor(Math.random() * members.length)];
        const rotations = 5 + Math.floor(Math.random() * 5);
        const angle = rotations * 360 + Math.floor(Math.random() * 360);
        if (wheel) {
            wheel.style.transition = 'transform 3s cubic-bezier(.17,.67,.32,1)';
            wheel.style.transform = `rotate(${angle}deg)`;
        }
        toast('Крутим...', 'success');
        setTimeout(() => {
            t.assignedTo = winner;
            t.status = 'assigned';
            saveDataSafe();
            window.closeModal();
            render();
            toast(`Выпало: ${winner}! Задача назначена.`, 'success');
        }, 3200);
    };

    // ---------- Штрафы ----------
    window.famioOpenPenaltyModal = function () {
        const data = getData();
        if (!data) return;
        const members = data.family_members || [];
        if (!members.length) return toast('Нет участников', 'error');
        let html = window.modalHeader('Штраф') + `
            <div class="field"><label>Кому</label>
                <select class="select" id="fp_member">
                    ${members.map(m => `<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}
                </select></div>
            <div class="field"><label>Причина</label>
                <input class="input" id="fp_reason" placeholder="Не убрал кружки" maxlength="80"></div>
            <div class="field"><label>Баллы (штраф)</label>
                <div class="preset-row">
                    ${[10,15,25].map(p => `<button class="preset-btn" data-points="${p}" onclick="famioSelectPenalty(${p}, this)">-${p} б.</button>`).join('')}
                </div>
                <input class="input" id="fp_points" type="number" min="1" value="10" style="margin-top:6px">
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-danger-ghost" onclick="famioSavePenalty()">${ic('alert',16)}<span>Выписать</span></button>
            </div>
        `;
        window.openModal(html);
    };

    window.famioSelectPenalty = function (p, btn) {
        $('fp_points').value = p;
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    };

    window.famioSavePenalty = function () {
        const data = getData();
        if (!data) return;
        const member = $('fp_member').value;
        const reason = $('fp_reason').value.trim();
        const points = parseInt($('fp_points').value) || 10;
        if (!reason) return toast('Введите причину', 'error');
        data.family_penalties.push({
            id: uid(),
            memberName: member,
            reason,
            points: -points,
            createdAt: new Date().toISOString(),
        });
        // Списываем баллы
        let m = data.family_members.find(x => x.name.toLowerCase() === member.toLowerCase());
        if (!m) { m = { id: uid(), name: member, role: 'child', points: 0 }; data.family_members.push(m); }
        m.points = (m.points || 0) - points;
        window.closeModal();
        saveDataSafe();
        render();
        toast(`Штраф: ${member} -${points} б.`, 'error');
    };

    // ---------- Отчёт ----------
    window.famioOpenReportModal = function () {
        const data = getData();
        if (!data) return;
        const month = monthKey();
        const members = data.family_members || [];
        let html = window.modalHeader('Статистика за месяц') + `
            <div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Месяц: ${month}</div>`;
        members.forEach(m => {
            const doneTasks = (data.family_tasks || []).filter(t => t.status === 'done' && t.assignedTo && t.assignedTo.toLowerCase() === m.name.toLowerCase() && (t.completedAt || '').startsWith(month));
            const pens = (data.family_penalties || []).filter(p => p.memberName && p.memberName.toLowerCase() === m.name.toLowerCase() && (p.createdAt || '').startsWith(month));
            const totalPenalty = pens.reduce((s, p) => s + Math.abs(p.points), 0);
            html += `<div class="report-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                    <div style="font-weight:800;font-size:15px">${esc(m.name)}</div>
                    <div style="font-weight:800;color:var(--primary);font-size:18px">${m.points || 0} б.</div>
                </div>
                <div class="report-grid">
                    <div><div class="report-card-value">${doneTasks.length}</div><div class="report-card-label">Задач выполнено</div></div>
                    <div><div class="report-card-value">${totalPenalty}</div><div class="report-card-label">Штрафов (б.)</div></div>
                </div>
                ${doneTasks.length ? `<div class="report-list"><b style="font-size:12px;text-transform:uppercase;color:var(--text-secondary)">Частые дела:</b><ul>${doneTasks.slice(0,5).map(t => `<li>· ${esc(t.title)}</li>`).join('')}</ul></div>` : ''}
                ${pens.length ? `<div class="report-list"><b style="font-size:12px;text-transform:uppercase;color:var(--text-secondary)">Штрафы:</b><ul>${pens.slice(0,5).map(p => `<li>· ${esc(p.reason)} (${p.points})</li>`).join('')}</ul></div>` : ''}
            </div>`;
        });
        html += `<div class="modal-actions"><button class="btn btn-secondary" onclick="closeModal()">Закрыть</button></div>`;
        window.openModal(html);
    };

    // ============================================================
    // 6. ВИТРИНА ЖЕЛАНИЙ
    // ============================================================
    function renderWishes(data, me, isParent) {
        const wishes = (data.family_wishes || []);
        const active = wishes.filter(w => w.status === 'active' || w.status === 'pending_approval');
        const purchased = wishes.filter(w => w.status === 'purchased');
        const done = wishes.filter(w => w.status === 'done');

        let html = `<div class="section-top">
            <div class="section-title">Витрина желаний</div>
            <button class="btn btn-primary btn-small" onclick="famioOpenWishModal()">${ic('plus',14)}<span>Желание</span></button>
        </div>`;

        if (active.length || purchased.length) {
            active.forEach(w => {
                const isPending = w.status === 'pending_approval';
                const ownerMe = me && w.owner && w.owner.toLowerCase() === me.name.toLowerCase();
                const canBuy = me && w.price <= (me.points || 0) && !isPending;
                html += `<div class="wish-card">
                    <div class="wish-top">
                        <div class="wish-title">${esc(w.title)}</div>
                        <div class="wish-price">${w.price} б.</div>
                    </div>
                    <div class="wish-meta">
                        ${esc(w.owner)} ${isPending ? `<span class="wish-status">${ic('alert',12)} Ждёт подтверждения</span>` : ''}
                    </div>
                    <div class="wish-actions">
                        ${canBuy ? `<button class="btn btn-primary" onclick="famioBuyWish('${w.id}')">${ic('gift',14)}<span>Купить за ${w.price} б.</span></button>` : ''}
                        ${ownerMe && w.status === 'active' ? `<button class="btn btn-ghost" onclick="famioDeleteWish('${w.id}')">${ic('trash',14)}</button>` : ''}
                    </div>
                </div>`;
            });
            purchased.forEach(w => {
                html += `<div class="wish-card">
                    <div class="wish-top">
                        <div class="wish-title">${esc(w.title)}</div>
                        <div class="wish-price">${w.price} б.</div>
                    </div>
                    <div class="wish-meta">${esc(w.owner)} <span class="wish-status purchased">${ic('star',12)} Куплено, ждёт</span></div>
                </div>`;
            });
        } else {
            html += `<div class="features-empty">Желаний пока нет. Добавьте первое!</div>`;
        }

        if (done.length) {
            html += `<div style="margin-top:16px;margin-bottom:8px;font-size:13px;font-weight:800;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.5px;">Исполнено</div>`;
            done.slice(-3).reverse().forEach(w => {
                html += `<div class="wish-card" style="opacity:.7">
                    <div class="wish-top"><div class="wish-title">${esc(w.title)}</div><div class="wish-price">${w.price} б.</div></div>
                    <div class="wish-meta">${esc(w.owner)} <span class="wish-status done">${ic('check',12)} Выполнено</span></div>
                </div>`;
            });
        }
        return html;
    }

    window.famioOpenWishModal = function () {
        const isParent = getRole() === 'parent';
        const me = getMe();
        let html = window.modalHeader('Новое желание') + `
            <div class="field"><label>Название</label>
                <input class="input" id="fw_title" placeholder="Освобождение от посудомойки" maxlength="80"></div>
            <div class="field"><label>Цена в баллах</label>
                <input class="input" id="fw_price" type="number" min="1" value="50"></div>
            ${!isParent ? `<div style="font-size:12px;color:var(--text-secondary);margin-bottom:10px">Желание уйдёт на подтверждение родителю</div>` : ''}
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-primary" onclick="famioSaveWish()">Добавить</button>
            </div>
        `;
        window.openModal(html);
        setTimeout(() => $('fw_title') && $('fw_title').focus(), 100);
    };

    window.famioSaveWish = function () {
        const data = getData();
        if (!data) return;
        const me = getMe();
        if (!me) return;
        const title = $('fw_title').value.trim();
        const price = parseInt($('fw_price').value) || 50;
        if (!title) return toast('Введите название', 'error');
        const isParent = getRole() === 'parent';
        data.family_wishes.push({
            id: uid(),
            title, price,
            owner: me.name,
            status: isParent ? 'active' : 'pending_approval',
            createdAt: new Date().toISOString(),
        });
        window.closeModal();
        saveDataSafe();
        render();
        toast(isParent ? 'Желание добавлено' : 'Отправлено на подтверждение', 'success');
    };

    window.famioApproveWish = function (id) {
        const data = getData();
        if (!data) return;
        const w = data.family_wishes.find(x => x.id === id);
        if (!w) return;
        w.status = 'active';
        w.approvedBy = getState().userName;
        saveDataSafe();
        render();
        toast('Желание одобрено');
    };

    window.famioRejectWish = function (id) {
        if (!confirm('Отклонить желание?')) return;
        const data = getData();
        if (!data) return;
        data.family_wishes = data.family_wishes.filter(x => x.id !== id);
        saveDataSafe();
        render();
        toast('Желание отклонено', 'error');
    };

    window.famioBuyWish = function (id) {
        const data = getData();
        if (!data) return;
        const w = data.family_wishes.find(x => x.id === id);
        if (!w) return;
        const me = getMe();
        if (!me) return;
        if ((me.points || 0) < w.price) return toast('Недостаточно баллов', 'error');
        me.points -= w.price;
        w.status = 'purchased';
        w.boughtAt = new Date().toISOString();
        saveDataSafe();
        render();
        toast(`Куплено: ${w.title}`, 'success');
    };

    window.famioFulfillWish = function (id) {
        const data = getData();
        if (!data) return;
        const w = data.family_wishes.find(x => x.id === id);
        if (!w) return;
        w.status = 'done';
        w.fulfilledAt = new Date().toISOString();
        data.parent_rating = Math.min(100, (data.parent_rating || 100) + 2);
        saveDataSafe();
        render();
        toast('Желание выполнено! Рейтинг +2%', 'success');
    };

    window.famioCancelWish = function (id) {
        if (!confirm('Отменить желание? Баллы вернутся участнику.')) return;
        const data = getData();
        if (!data) return;
        const w = data.family_wishes.find(x => x.id === id);
        if (!w) return;
        const owner = data.family_members.find(m => m.name.toLowerCase() === (w.owner || '').toLowerCase());
        if (owner) owner.points = (owner.points || 0) + w.price;
        w.status = 'cancelled';
        data.parent_rating = Math.max(0, (data.parent_rating || 100) - 10);
        saveDataSafe();
        render();
        toast('Отменено. Рейтинг родителя -10%', 'error');
    };

    // ============================================================
    // 7. ИНТЕГРАЦИЯ С ADDONS.JS
    // ============================================================
    function wrapAddons() {
        if (window.applyAddons && !window.applyAddons.__famioFeaturesWrapped) {
            const orig = window.applyAddons;
            const wrapped = function () {
                orig();
                patchBottomNav();
            };
            wrapped.__famioFeaturesWrapped = true;
            window.applyAddons = wrapped;
        }
        if (window.initAddons && !window.initAddons.__famioFeaturesWrapped) {
            const orig = window.initAddons;
            const wrapped = function () {
                orig();
                installParseHook();
                installRenderHook();
                installProfileHook();
                patchBottomNav();
                // На старте — принудительная перерисовка
                setTimeout(() => { if (typeof window.renderCurrentTab === 'function') window.renderCurrentTab(); }, 100);
            };
            wrapped.__famioFeaturesWrapped = true;
            window.initAddons = wrapped;
        }
    }

    // На случай, если addons.js уже загружен и вызван
    setTimeout(() => {
        injectStyles();
        wrapAddons();
        installParseHook();
        installRenderHook();
        installProfileHook();
        patchBottomNav();
    }, 150);

})();
