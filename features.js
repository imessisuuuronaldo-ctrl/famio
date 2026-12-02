/* ============================================================
   famio — features.js (полный апгрейд + чат на Яндекс.Облаке)
   Дашборд, Задачи, Фортуна, Штрафы, Отчёт, Желания, Афиша,
   Семейный чат через https://functions.yandexcloud.net
   ============================================================ */

// ============================================================
// 11 строк фикса быстрых кнопок (fixQuickButtons)
// ============================================================
(function() {
    const fixQuickButtons = () => {
        document.querySelectorAll('.quick-add-chips .quick-chip').forEach(btn => {
            if (!btn.onclick && btn.textContent) btn.onclick = () => window.quickAddItem(btn.textContent.trim());
        });
    };
    setInterval(fixQuickButtons, 1000);
    window.addEventListener('load', fixQuickButtons);
})();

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
        calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
        message: '<path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/>',
        thumbsUp: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/>',
        camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
        image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
        send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
        crown: '<path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M2 20h20"/>',
        checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    };
    function ic(name, size = 18) {
        const path = I[name] || I.alert;
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:inline-block;vertical-align:middle;flex-shrink:0;">${path}</svg>`;
    }

    // ============================================================
    // УТИЛИТЫ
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
        const d = s.data;
        if (!Array.isArray(d.family_members)) d.family_members = [];
        if (!Array.isArray(d.family_tasks)) d.family_tasks = [];
        if (!Array.isArray(d.family_penalties)) d.family_penalties = [];
        if (!Array.isArray(d.family_wishes)) d.family_wishes = [];
        if (!Array.isArray(d.family_events)) d.family_events = [];
        if (!Array.isArray(d.family_chat)) d.family_chat = [];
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
            if (typeof window.saveData === 'function') window.saveData();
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
    // ПЕРЕХВАТ GIST: сохраняем новые поля
    // ============================================================
    let origParse = null;
    let newKeys = ['family_tasks', 'family_wishes', 'family_penalties', 'family_members', 'parent_rating', 'family_events'];

    function installParseHook() {
        if (window.parseGistContent && !window.parseGistContent.__famioWrapped) {
            origParse = window.parseGistContent;
            const wrapped = function (gist) {
                const base = origParse(gist);
                try {
                    const file = gist.files && gist.files['famio_family.json'];
                    if (file && file.content) {
                        const raw = JSON.parse(file.content);
                        newKeys.forEach(k => {
                            if (raw[k] !== undefined) base[k] = raw[k];
                        });
                    }
                } catch (e) {}
                newKeys.forEach(k => { if (base[k] === undefined && k !== 'parent_rating') base[k] = []; });
                if (typeof base.parent_rating !== 'number') base.parent_rating = 100;
                if (!Array.isArray(base.family_chat)) base.family_chat = [];
                return base;
            };
            wrapped.__famioWrapped = true;
            window.parseGistContent = wrapped;
        }
    }

    // ============================================================
    // СТИЛИ
    // ============================================================
    function injectStyles() {
        if ($('famio-features-styles')) return;
        const style = document.createElement('style');
        style.id = 'famio-features-styles';
        style.textContent = `
            .family-dash { background: var(--card); background-image: var(--card-gradient); border: 1px solid var(--border); border-radius: 20px; padding: 16px; margin-bottom: 14px; position: relative; overflow: hidden; }
            .family-dash::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 10% 10%, rgba(168,177,142,.15), transparent 60%); pointer-events: none; }
            .family-dash > * { position: relative; }
            .dash-title { font-size: 15px; font-weight: 800; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; }
            .dash-members { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: none; }
            .dash-members::-webkit-scrollbar { display: none; }
            .dash-member { flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; width: 64px; text-align: center; }
            .dash-avatar { width: 42px; height: 42px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--accent)); color: var(--bg); font-size: 16px; font-weight: 800; display: flex; align-items: center; justify-content: center; position: relative; }
            body[data-theme="warm-home"] .dash-avatar { color: #fff; }
            .dash-avatar.leader { box-shadow: 0 0 0 3px var(--warning); }
            .dash-avatar .crown-icon { position: absolute; top: -8px; right: -6px; color: var(--warning); filter: drop-shadow(0 1px 2px rgba(0,0,0,.3)); }
            .dash-name { font-size: 11px; font-weight: 700; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
            .dash-role { font-size: 9px; color: var(--text-secondary); text-transform: uppercase; font-weight: 800; }
            .dash-points { font-size: 11px; font-weight: 800; color: var(--primary); margin-top: 2px; }
            .dash-karma { display: flex; justify-content: space-between; align-items: center; background: var(--card-soft); border-radius: 12px; padding: 10px 12px; margin-top: 10px; border: 1px solid var(--border); }
            .dash-karma-label { font-size: 11px; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; }
            .dash-karma-value { font-size: 16px; font-weight: 800; color: var(--primary); }

            .home-pills { display: flex; gap: 6px; margin-bottom: 14px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
            .home-pills::-webkit-scrollbar { display: none; }
            .home-pill { flex-shrink: 0; padding: 8px 14px; border-radius: 999px; background: var(--card-soft); border: 1.5px solid var(--border); font-family: inherit; font-size: 13px; font-weight: 700; color: var(--text-secondary); cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all .18s ease; position: relative; }
            .home-pill.active { background: var(--primary); border-color: var(--primary); color: var(--bg); }
            body[data-theme="warm-home"] .home-pill.active { color: #fff; }
            .home-pill svg { width: 14px; height: 14px; }
            .pill-badge { background: var(--danger); color: #fff; font-size: 9px; font-weight: 800; padding: 1px 5px; border-radius: 10px; margin-left: 2px; }

            .task-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 16px; margin-bottom: 10px; box-shadow: var(--shadow); }
            .task-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
            .task-title { font-size: 16px; font-weight: 800; color: var(--text); flex: 1; word-break: break-word; }
            .task-points { font-size: 14px; font-weight: 800; color: var(--primary); background: var(--primary-light); padding: 4px 10px; border-radius: 10px; white-space: nowrap; }
            .task-meta { font-size: 12px; color: var(--text-secondary); display: flex; flex-wrap: wrap; gap: 6px 10px; margin-bottom: 12px; }
            .task-meta svg { vertical-align: -2px; }
            .task-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; font-weight: 800; padding: 3px 8px; border-radius: 999px; background: var(--primary-light); color: var(--primary); }
            .task-badge.general { background: var(--warning-light); color: var(--warning); }
            .task-badge.personal { background: var(--success-light); color: var(--success); }
            .task-actions { display: flex; gap: 8px; flex-wrap: wrap; }
            .task-actions .btn { flex: 1; min-width: 110px; padding: 10px; font-size: 13px; border-radius: 12px; }

            .section-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 8px; flex-wrap: wrap; }
            .section-top .section-title { font-size: 18px; font-weight: 800; }
            .section-top-actions { display: flex; gap: 6px; flex-wrap: wrap; }
            .section-top .btn-small { padding: 8px 12px; font-size: 12px; border-radius: 10px; }

            .parent-notice { background: var(--primary-light); border: 1px solid var(--primary); border-radius: 16px; padding: 14px; margin-bottom: 12px; display: flex; gap: 10px; }
            .parent-notice-icon { color: var(--primary); flex-shrink: 0; }
            .parent-notice-actions { display: flex; gap: 8px; margin-top: 10px; }
            .parent-notice-actions .btn { flex: 1; padding: 8px 10px; font-size: 12px; border-radius: 10px; }

            .wheel-wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 10px 0; }
            .wheel-container { width: 240px; height: 240px; border-radius: 50%; border: 6px solid var(--border); box-shadow: 0 8px 24px rgba(0,0,0,.25), inset 0 0 0 4px var(--card-soft); position: relative; overflow: hidden; }
            .wheel-pointer { width: 0; height: 0; border-left: 14px solid transparent; border-right: 14px solid transparent; border-top: 26px solid var(--danger); margin-bottom: -10px; filter: drop-shadow(0 2px 4px rgba(0,0,0,.3)); z-index: 5; }
            .wheel-center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
            .wheel-center-circle { width: 60px; height: 60px; background: var(--card); border: 4px solid var(--border); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--primary); z-index: 2; }
            .wheel-member { padding: 8px 14px; border-radius: 999px; background: var(--card-soft); border: 1.5px solid var(--border); font-size: 13px; font-weight: 600; cursor: pointer; color: var(--text-secondary); user-select: none; }
            .wheel-member.active { background: var(--primary); border-color: var(--primary); color: var(--bg); }
            body[data-theme="warm-home"] .wheel-member.active { color: #fff; }

            .wish-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 16px; margin-bottom: 10px; box-shadow: var(--shadow); }
            .wish-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 6px; }
            .wish-title { font-size: 16px; font-weight: 800; color: var(--text); flex: 1; }
            .wish-price { font-size: 14px; font-weight: 800; color: var(--primary); background: var(--primary-light); padding: 4px 10px; border-radius: 10px; white-space: nowrap; }
            .wish-meta { font-size: 12px; color: var(--text-secondary); margin-bottom: 10px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
            .wish-status { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 999px; }
            .wish-status.pending { background: var(--warning-light); color: var(--warning); }
            .wish-status.purchased { background: var(--primary-light); color: var(--primary); }
            .wish-status.done { background: var(--success-light); color: var(--success); }
            .wish-actions { display: flex; gap: 8px; }
            .wish-actions .btn { flex: 1; padding: 9px 12px; font-size: 12.5px; border-radius: 11px; }

            .event-card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 16px; margin-bottom: 12px; box-shadow: var(--shadow); }
            .event-date { font-size: 12px; font-weight: 800; color: var(--primary); text-transform: uppercase; margin-bottom: 4px; }
            .event-title { font-size: 16px; font-weight: 800; margin-bottom: 10px; }
            .event-actions { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
            .event-actions .btn { flex: 1; min-width: 80px; padding: 8px; font-size: 12px; border-radius: 10px; }
            .event-votes { font-size: 11px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }
            .idea-variants { margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }
            .idea-variant { display: flex; justify-content: space-between; align-items: center; background: var(--card-soft); padding: 10px; border-radius: 12px; font-size: 13px; }
            .idea-likes { display: flex; align-items: center; gap: 4px; font-weight: 800; color: var(--primary); cursor: pointer; }

            .chat-container { display: flex; flex-direction: column; height: calc(100dvh - 280px); background: var(--card); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
            .chat-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
            .chat-bubble { max-width: 80%; padding: 10px 14px; border-radius: 16px; font-size: 14px; line-height: 1.4; position: relative; word-wrap: break-word; }
            .chat-bubble.mine { align-self: flex-end; background: var(--success-light); color: var(--text); border-bottom-right-radius: 4px; }
            .chat-bubble.other { align-self: flex-start; background: var(--card-soft); color: var(--text); border-bottom-left-radius: 4px; }
            .chat-author { font-size: 11px; font-weight: 800; margin-bottom: 4px; color: var(--text-secondary); }
            .chat-time { font-size: 10px; color: var(--text-muted); margin-top: 4px; text-align: right; }
            .chat-quote { font-size: 11px; padding: 6px 10px; border-left: 3px solid var(--primary); background: rgba(0,0,0,0.05); margin-bottom: 6px; border-radius: 4px; opacity: 0.8; }
            .chat-img { max-width: 100%; border-radius: 10px; margin-top: 6px; display: block; }
            .chat-input-area { padding: 10px; background: var(--card-soft); border-top: 1px solid var(--border); display: flex; gap: 8px; align-items: center; }
            .chat-input { flex: 1; padding: 12px; border-radius: 20px; border: 1px solid var(--border); background: var(--card); color: var(--text); outline: none; font-family: inherit; resize: none; max-height: 100px; }
            .chat-btn { width: 42px; height: 42px; border-radius: 50%; border: none; background: var(--primary); color: var(--bg); display: flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; }
            body[data-theme="warm-home"] .chat-btn { color: #fff; }
            .chat-btn.secondary { background: var(--card); color: var(--text-secondary); border: 1px solid var(--border); }

            .role-switch { display: flex; gap: 8px; margin-top: 6px; }
            .role-btn { flex: 1; padding: 11px 14px; border-radius: 12px; background: var(--card-soft); border: 1.5px solid var(--border); font-family: inherit; font-size: 13px; font-weight: 700; color: var(--text-secondary); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all .18s ease; }
            .role-btn.active { background: var(--primary); border-color: var(--primary); color: var(--bg); }
            body[data-theme="warm-home"] .role-btn.active { color: #fff; }

            .stocks-subtabs { display: flex; gap: 6px; margin-bottom: 14px; background: var(--card-soft); padding: 4px; border-radius: var(--radius-sm); border: 1px solid var(--border); }
            .stocks-subtab { flex: 1; padding: 10px; text-align: center; font-size: 13px; font-weight: 700; background: transparent; border: none; border-radius: 10px; color: var(--text-secondary); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
            .stocks-subtab.active { background: var(--card); color: var(--text); box-shadow: 0 2px 6px rgba(0,0,0,.15); }

            .suggestion-block .suggestion-sub, .suggestion-block .suggestion-badge { display: none !important; }
            .suggestion-block .suggestion-title span { display: none !important; }
            .suggestion-block .suggestion-title::before { content: 'Что приготовить из запасов?'; display: inline-block; font-size: 17px; font-weight: 800; letter-spacing: -0.3px; }
            .suggestion-block .suggestion-title svg { display: block; }
            .suggestion-block .suggestion-header { margin-bottom: 10px; }

            .features-empty { padding: 26px 18px; text-align: center; border-radius: 14px; border: 1px dashed var(--border); color: var(--text-secondary); font-size: 13px; line-height: 1.5; }
        `;
        document.head.appendChild(style);
    }

    // ============================================================
    // 1. ПОДМЕНА НИЖНЕЙ НАВИГАЦИИ
    // ============================================================
    function patchBottomNav() {
        const nav = document.querySelector('.bottom-nav');
        if (!nav) return;
        const btn = nav.querySelector('[data-tab="shopping"]');
        if (!btn || btn.dataset.famioPatched === '1') return;
        btn.dataset.famioPatched = '1';
        btn.dataset.tab = 'home';
        btn.setAttribute('data-tab', 'home');
        const iconEl = btn.querySelector('.nav-icon');
        if (iconEl) iconEl.innerHTML = ic('home', 22);
        const label = btn.querySelector('.nav-label');
        if (label) label.textContent = 'Дом';
        btn.onclick = (e) => {
            e.preventDefault();
            if (typeof window.switchMainTab === 'function') window.switchMainTab('shopping');
        };
    }

    // ============================================================
    // 2. ПОДМЕНА РЕНДЕРА
    // ============================================================
    let origRenderCurrentTab = null;
    let stocksSubview = 'available';

    function installRenderHook() {
        if (!window.renderCurrentTab || window.renderCurrentTab.__famioFeaturesWrapped) return;
        origRenderCurrentTab = window.renderCurrentTab;
        const wrapped = function () {
            const s = getState();
            if (!s) return origRenderCurrentTab();
            if (s.currentTab === 'shopping') {
                renderHome($('contentArea'));
                const fab = $('fabAdd');
                if (fab) fab.style.display = 'none';
                return;
            }
            origRenderCurrentTab();
            if (s.currentTab === 'stocks') {
                renderStocksSubtabs($('contentArea'));
            }
            if (s.currentTab !== 'shopping') {
                famioChatStopPolling();
            }
        };
        wrapped.__famioFeaturesWrapped = true;
        window.renderCurrentTab = wrapped;
    }

    // ============================================================
    // 3. ПРОФИЛЬ (Роли)
    // ============================================================
    function installProfileHook() {
        if (!window.openProfileModal || window.openProfileModal.__famioWrapped) return;
        const orig = window.openProfileModal;
        const wrapped = function () {
            orig();
            setTimeout(() => {
                const modal = $('modalSheet');
                if (!modal || modal.querySelector('.role-switch')) return;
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
                if (familyInfo && familyInfo.parentNode) familyInfo.parentNode.insertBefore(block, familyInfo);
                else target.parentNode.insertBefore(block, target);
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
        document.querySelectorAll('.role-btn').forEach(b => b.classList.toggle('active', b.dataset.role === role));
        toast(role === 'parent' ? 'Роль: Родитель' : 'Роль: Ребёнок');
    };

    // ============================================================
    // 4. ЗАПАСЫ (подвкладки)
    // ============================================================
    function renderStocksSubtabs(area) {
        if (!area) return;
        const s = getState();
        if (!s || s.currentTab !== 'stocks') return;
        if (area.querySelector('.stocks-subtabs')) return;

        const data = getData();
        if (!data) return;

        let html = `<div class="stocks-subtabs">
            <button class="stocks-subtab ${stocksSubview === 'available' ? 'active' : ''}" onclick="famioStocksSubview('available')">${ic('list',16)}<span>В наличии</span></button>
            <button class="stocks-subtab ${stocksSubview === 'shopping' ? 'active' : ''}" onclick="famioStocksSubview('shopping')">${ic('cart',16)}<span>Список покупок</span></button>
        </div>`;

        if (stocksSubview === 'available') {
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
                    const exp = p.expiry_date ? `<span class="item-badge">${esc(p.expiry_date)}</span>` : '';
                    const loc = p.location ? `<span class="item-badge">${esc(p.location)}</span>` : '';
                    const qty = p.quantity ? `<span>${esc(p.quantity)}</span>` : '';
                    html += `<div class="item-card">
                        <div class="item-main"><div class="item-title">${esc(p.name)}</div><div class="item-meta">${loc} ${qty} ${exp}</div></div>
                        <div class="item-actions">
                            <button class="mini-btn" onclick="editProduct('${p.id}')">${ic('edit',16)}</button>
                            <button class="mini-btn danger" onclick="deleteProduct('${p.id}')">${ic('trash',16)}</button>
                        </div>
                    </div>`;
                });
            }
        } else {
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

        const fab = $('fabAdd');
        if (fab) {
            fab.style.display = 'flex';
            fab.onclick = () => {
                if (stocksSubview === 'shopping') { if (window.openShopModal) window.openShopModal(); }
                else { if (window.openProductModal) window.openProductModal(); }
            };
        }
    }

    window.famioStocksSubview = function (view) { stocksSubview = view; render(); };

    // ============================================================
    // 5. ДОМ (главный рендер)
    // ============================================================
    let homeSubview = 'tasks';

    function renderHome(area) {
        if (!area) return;
        const data = getData();
        if (!data) return;
        const me = getMe();
        const isParent = getRole() === 'parent';

        let html = renderDashboard(data, me);
        html += renderHomePills(data, isParent);

        if (homeSubview === 'tasks') html += renderTasks(data, me, isParent);
        else if (homeSubview === 'wishes') html += renderWishes(data, me, isParent);
        else if (homeSubview === 'events') html += renderEvents(data, me);
        else if (homeSubview === 'chat') html += renderChat(data, me);

        area.innerHTML = html;

        if (homeSubview === 'chat') {
            const msgs = $('chatMessages');
            if (msgs) msgs.scrollTop = msgs.scrollHeight;
            famioChatStartPolling();
        } else {
            famioChatStopPolling();
        }
    }

    window.famioHomeSubview = function (view) {
        if (view !== 'chat') famioChatStopPolling();
        homeSubview = view;
        render();
    };

    // ---------- Дашборд ----------
    function renderDashboard(data, me) {
        const members = data.family_members || [];
        const sorted = [...members].sort((a,b) => (b.points||0) - (a.points||0));
        const leaderId = sorted.length ? sorted[0].id : null;

        let html = `<div class="family-dash">
            <div class="dash-title">
                <span>Семья</span>
                <button class="mini-btn" onclick="famioOpenAddMember()" title="Добавить">${ic('plus',14)}</button>
            </div>
            <div class="dash-members">`;
        if (!sorted.length) {
            html += `<div style="font-size:12px;color:var(--text-secondary);padding:8px 0">Пока нет участников</div>`;
        } else {
            sorted.forEach(m => {
                const isLeader = m.id === leaderId && (m.points||0) > 0;
                const initial = (m.name || '?').charAt(0).toUpperCase();
                html += `<div class="dash-member">
                    <div class="dash-avatar ${isLeader ? 'leader' : ''}">
                        ${initial}
                        ${isLeader ? `<span class="crown-icon">${ic('crown',14)}</span>` : ''}
                    </div>
                    <div class="dash-name">${esc(m.name)}</div>
                    <div class="dash-role">${m.role === 'parent' ? 'Родитель' : 'Участник'}</div>
                    <div class="dash-points">${m.points || 0} б.</div>
                </div>`;
            });
        }
        html += `</div>`;
        html += `<div class="dash-karma">
            <span class="dash-karma-label">Карма родителей</span>
            <span class="dash-karma-value">${data.parent_rating || 100}%</span>
        </div>`;
        html += `</div>`;
        return html;
    }

    window.famioOpenAddMember = function () {
        const html = window.modalHeader('Новый участник') + `
            <div class="field"><label>Имя</label><input class="input" id="fm_name" placeholder="Например, Папа"></div>
            <div class="field"><label>Роль</label>
                <select class="select" id="fm_role">
                    <option value="child">Ребёнок / Участник</option>
                    <option value="parent">Родитель</option>
                </select></div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-primary" onclick="famioSaveMember()">Добавить</button>
            </div>
        `;
        window.openModal(html);
    };

    window.famioSaveMember = function () {
        const data = getData();
        if (!data) return;
        const name = $('fm_name').value.trim();
        if (!name) return toast('Введите имя', 'error');
        const role = $('fm_role').value;
        if (data.family_members.some(m => m.name.toLowerCase() === name.toLowerCase())) return toast('Уже есть', 'error');
        data.family_members.push({ id: uid(), name, role, points: 0 });
        window.closeModal();
        saveDataSafe();
        render();
        toast('Участник добавлен', 'success');
    };

    // ---------- Пилюли ----------
    function renderHomePills(data, isParent) {
        const pendingWishes = (data.family_wishes || []).filter(w => w.status === 'pending_approval' && isParent).length;
        const purchasedWishes = (data.family_wishes || []).filter(w => w.status === 'purchased' && isParent).length;
        const totalNotices = pendingWishes + purchasedWishes;

        return `<div class="home-pills">
            <button class="home-pill ${homeSubview === 'tasks' ? 'active' : ''}" onclick="famioHomeSubview('tasks')">${ic('check',14)}<span>Задачи</span></button>
            <button class="home-pill ${homeSubview === 'wishes' ? 'active' : ''}" onclick="famioHomeSubview('wishes')">${ic('gift',14)}<span>Желания</span>${totalNotices > 0 ? `<span class="pill-badge">${totalNotices}</span>` : ''}</button>
            <button class="home-pill ${homeSubview === 'events' ? 'active' : ''}" onclick="famioHomeSubview('events')">${ic('calendar',14)}<span>Афиша</span></button>
            <button class="home-pill ${homeSubview === 'chat' ? 'active' : ''}" onclick="famioHomeSubview('chat')">${ic('message',14)}<span>Чат</span></button>
        </div>`;
    }

    // ============================================================
    // 6. ЗАДАЧИ
    // ============================================================
    function renderTasks(data, me, isParent) {
        const tasks = data.family_tasks || [];
        const active = tasks.filter(t => t.status !== 'done');

        let html = `<div class="section-top">
            <div class="section-title">Задачи</div>
            <div class="section-top-actions">
                <button class="btn btn-primary btn-small" onclick="famioOpenTaskModal()">${ic('plus',14)}<span>Задача</span></button>
                ${isParent ? `<button class="btn btn-danger-ghost btn-small" onclick="famioOpenPenaltyModal()">${ic('alert',14)}<span>Штраф</span></button>` : ''}
                <button class="btn btn-secondary btn-small" onclick="famioOpenReportModal()">${ic('star',14)}<span>Итоги</span></button>
            </div>
        </div>`;

        if (!active.length) {
            html += `<div class="features-empty">Нет активных задач. Создайте первую!</div>`;
        } else {
            active.forEach(t => { html += renderTaskCard(t, me, isParent); });
        }
        return html;
    }

    function renderTaskCard(t, me, isParent) {
        const isGeneral = t.type === 'general';
        const badgeClass = isGeneral ? 'general' : 'personal';
        const assigned = t.assignedTo;
        const canTake = isGeneral && !assigned;
        const canComplete = assigned && me && assigned.toLowerCase() === me.name.toLowerCase();
        const canSpin = isGeneral && !assigned;

        return `<div class="task-card">
            <div class="task-top">
                <div class="task-title">${esc(t.title)}</div>
                <div class="task-points">${t.points} б.</div>
            </div>
            <div class="task-meta">
                <span class="task-badge ${badgeClass}">${ic(isGeneral ? 'users' : 'user',12)} ${isGeneral ? 'Для всех' : 'Личная'}</span>
                ${assigned ? `<span>${ic('user',12)} ${esc(assigned)}</span>` : `<span style="opacity:.6">свободна</span>`}
            </div>
            <div class="task-actions">
                ${canTake ? `<button class="btn btn-secondary" onclick="famioTakeTask('${t.id}')">${ic('check',14)}<span>Забираю!</span></button>` : ''}
                ${canComplete ? `<button class="btn btn-primary" onclick="famioCompleteTask('${t.id}')">${ic('check',14)}<span>Выполнено</span></button>` : ''}
                ${canSpin ? `<button class="btn btn-secondary" onclick="famioOpenWheel('${t.id}')">${ic('wheel',14)}<span>Фортуна</span></button>` : ''}
                ${isParent ? `<button class="btn btn-ghost" onclick="famioDeleteTask('${t.id}')">${ic('trash',14)}</button>` : ''}
            </div>
        </div>`;
    }

    window.famioOpenTaskModal = function () {
        const data = getData();
        if (!data) return;
        const members = data.family_members || [];
        let html = window.modalHeader('Новая задача') + `
            <div class="field"><label>Название</label><input class="input" id="ft_title" placeholder="Помыть посуду"></div>
            <div class="field"><label>Тип</label>
                <select class="select" id="ft_type" onchange="famioTaskTypeChange()">
                    <option value="general">Общая (для всех)</option>
                    <option value="personal">Личная</option>
                </select></div>
            <div class="field" id="ft_assignee_wrap" style="display:none">
                <label>Кому</label>
                <select class="select" id="ft_assignee">${members.map(m => `<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}</select>
            </div>
            <div class="field"><label>Баллы</label>
                <div class="preset-row">
                    <button class="preset-btn" onclick="famioSelectPreset(10, this)">10 б.</button>
                    <button class="preset-btn" onclick="famioSelectPreset(20, this)">20 б.</button>
                    <button class="preset-btn" onclick="famioSelectPreset(40, this)">40 б.</button>
                </div>
                <input class="input" id="ft_points" type="number" min="1" value="20" style="margin-top:6px">
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-primary" onclick="famioSaveTask()">Создать</button>
            </div>
        `;
        window.openModal(html);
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
        const assignedTo = type === 'personal' ? $('ft_assignee').value : null;
        const me = getMe();
        data.family_tasks.push({
            id: uid(), title, type, points, assignedTo,
            createdBy: me ? me.name : 'Кто-то',
            createdAt: new Date().toISOString(),
            status: assignedTo ? 'assigned' : 'open',
        });
        window.closeModal(); saveDataSafe(); render(); toast('Задача создана', 'success');
    };

    window.famioTakeTask = function (id) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === id);
        if (!t) return;
        const me = getMe();
        if (!me) return;
        t.assignedTo = me.name; t.status = 'assigned';
        saveDataSafe(); render(); toast('Задача на вас');
    };

    window.famioCompleteTask = function (id) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === id);
        if (!t) return;
        const assigneeName = t.assignedTo || (getMe() ? getMe().name : '');
        if (!assigneeName) return;
        let assignee = data.family_members.find(m => m.name.toLowerCase() === assigneeName.toLowerCase());
        if (!assignee) { assignee = { id: uid(), name: assigneeName, role: 'child', points: 0 }; data.family_members.push(assignee); }
        assignee.points = (assignee.points || 0) + t.points;
        t.status = 'done'; t.completedAt = new Date().toISOString();
        saveDataSafe(); render(); toast(`+${t.points} б. → ${assigneeName}`, 'success');
    };

    window.famioDeleteTask = function (id) {
        if (!confirm('Удалить?')) return;
        const data = getData();
        if (!data) return;
        data.family_tasks = data.family_tasks.filter(x => x.id !== id);
        saveDataSafe(); render();
    };

    // ---------- Колесо ----------
    window.famioOpenWheel = function (taskId) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === taskId);
        if (!t) return;
        const members = (data.family_members || []).map(m => m.name);
        if (!members.length) return toast('Нет участников', 'error');
        let html = window.modalHeader('Колесо Фортуны') + `
            <div style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;line-height:1.4">Кто выполняет: <b>${esc(t.title)}</b>?</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px" id="wheelMembers">
                ${members.map(m => `<div class="wheel-member active" data-name="${esc(m)}" onclick="this.classList.toggle('active')">${esc(m)}</div>`).join('')}
            </div>
            <div class="wheel-wrap">
                <div class="wheel-pointer"></div>
                <div class="wheel-container" id="wheel"><div class="wheel-center"><div class="wheel-center-circle">${ic('star',24)}</div></div></div>
                <button class="btn btn-primary" id="wheelSpinBtn" onclick="famioSpinWheel('${t.id}')">${ic('wheel',18)}<span>Крутить!</span></button>
            </div>
            <div class="modal-actions" style="margin-top:16px">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
            </div>
        `;
        window.openModal(html);
        setTimeout(famioDrawWheel, 50);
    };

    function famioDrawWheel() {
        const wheel = $('wheel');
        if (!wheel) return;
        const members = Array.from(document.querySelectorAll('#wheelMembers .wheel-member.active')).map(m => m.dataset.name);
        if (!members.length) return;
        const colors = ['#657451', '#A8B18E', '#D4A85A', '#B85B4A', '#8B5CF6', '#4FBED4'];
        const n = members.length;
        const slice = 360 / n;
        let bg = '';
        members.forEach((m, i) => {
            const c = colors[i % colors.length];
            bg += `${c} ${i * slice}deg ${(i + 1) * slice}deg, `;
        });
        bg = bg.slice(0, -2);
        const inner = document.createElement('div');
        inner.style.cssText = `position:absolute;inset:0;border-radius:50%;background:conic-gradient(${bg});transition:transform 0.2s;`;
        const existing = wheel.querySelector('.wheel-inner-bg');
        if (existing) existing.remove();
        inner.className = 'wheel-inner-bg';
        wheel.appendChild(inner);
    }

    window.famioSpinWheel = function (taskId) {
        const data = getData();
        if (!data) return;
        const t = data.family_tasks.find(x => x.id === taskId);
        if (!t) return;
        const members = Array.from(document.querySelectorAll('#wheelMembers .wheel-member.active')).map(m => m.dataset.name);
        if (members.length < 2) return toast('Минимум 2 участника', 'error');
        const winner = members[Math.floor(Math.random() * members.length)];
        const wheel = $('wheel');
        const angle = 1440 + Math.floor(Math.random() * 360);
        if (wheel) {
            wheel.style.transition = 'transform 3s cubic-bezier(.17,.67,.32,1)';
            wheel.style.transform = `rotate(${angle}deg)`;
        }
        toast('Крутим...', 'success');
        setTimeout(() => {
            t.assignedTo = winner; t.status = 'assigned';
            saveDataSafe(); window.closeModal(); render();
            toast(`Выпало: ${winner}!`, 'success');
        }, 3200);
    };

    // ---------- Штраф ----------
    window.famioOpenPenaltyModal = function () {
        const data = getData();
        if (!data) return;
        const members = data.family_members || [];
        if (!members.length) return toast('Нет участников', 'error');
        let html = window.modalHeader('Штраф') + `
            <div class="field"><label>Кому</label>
                <select class="select" id="fp_member">${members.map(m => `<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}</select></div>
            <div class="field"><label>Причина</label>
                <input class="input" id="fp_reason" placeholder="Не убрал посуду"></div>
            <div class="field"><label>Баллы</label>
                <div class="preset-row">
                    <button class="preset-btn" onclick="famioSelectPenalty(10, this)">-10</button>
                    <button class="preset-btn" onclick="famioSelectPenalty(15, this)">-15</button>
                    <button class="preset-btn" onclick="famioSelectPenalty(25, this)">-25</button>
                </div>
                <input class="input" id="fp_points" type="number" min="1" value="10" style="margin-top:6px">
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-danger-ghost" onclick="famioSavePenalty()">Выписать</button>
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
        data.family_penalties.push({ id: uid(), memberName: member, reason, points: -points, createdAt: new Date().toISOString() });
        let m = data.family_members.find(x => x.name.toLowerCase() === member.toLowerCase());
        if (!m) { m = { id: uid(), name: member, role: 'child', points: 0 }; data.family_members.push(m); }
        m.points = (m.points || 0) - points;
        window.closeModal(); saveDataSafe(); render(); toast(`Штраф: -${points} б.`, 'error');
    };

    // ---------- Отчёт ----------
    window.famioOpenReportModal = function () {
        const data = getData();
        if (!data) return;
        const month = monthKey();
        const members = data.family_members || [];
        let html = window.modalHeader('Итоги месяца') + `<div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">Период: ${month}</div>`;
        if (!members.length) html += `<div class="features-empty">Нет участников</div>`;
        members.forEach(m => {
            const done = (data.family_tasks || []).filter(t => t.status === 'done' && t.assignedTo && t.assignedTo.toLowerCase() === m.name.toLowerCase() && (t.completedAt || '').startsWith(month));
            const pens = (data.family_penalties || []).filter(p => p.memberName && p.memberName.toLowerCase() === m.name.toLowerCase() && (p.createdAt || '').startsWith(month));
            const totalPen = pens.reduce((s, p) => s + Math.abs(p.points), 0);
            html += `<div class="wish-card" style="margin-bottom:10px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                    <div style="font-weight:800">${esc(m.name)}</div>
                    <div style="font-weight:800;color:var(--primary);font-size:18px">${m.points || 0} б.</div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
                    <div style="text-align:center;background:var(--card-soft);padding:8px;border-radius:10px"><div style="font-weight:800;font-size:20px;color:var(--success)">${done.length}</div><div style="font-size:10px;color:var(--text-secondary)">задач</div></div>
                    <div style="text-align:center;background:var(--card-soft);padding:8px;border-radius:10px"><div style="font-weight:800;font-size:20px;color:var(--danger)">${totalPen}</div><div style="font-size:10px;color:var(--text-secondary)">штраф (б.)</div></div>
                </div>
                ${done.length ? `<div style="font-size:11px;color:var(--text-secondary);line-height:1.5">${done.slice(0,3).map(t => '· ' + esc(t.title)).join('<br>')}</div>` : ''}
            </div>`;
        });
        html += `<div class="modal-actions"><button class="btn btn-secondary" onclick="closeModal()">Закрыть</button></div>`;
        window.openModal(html);
    };

    // ============================================================
    // 7. ЖЕЛАНИЯ
    // ============================================================
    function renderWishes(data, me, isParent) {
        const wishes = data.family_wishes || [];
        const active = wishes.filter(w => w.status === 'active' || w.status === 'pending_approval');
        const purchased = wishes.filter(w => w.status === 'purchased');
        const done = wishes.filter(w => w.status === 'done');

        let html = `<div class="section-top">
            <div class="section-title">Витрина желаний</div>
            <button class="btn btn-primary btn-small" onclick="famioOpenWishModal()">${ic('plus',14)}<span>Желание</span></button>
        </div>`;

        if (isParent) {
            active.filter(w => w.status === 'pending_approval').forEach(w => {
                html += `<div class="parent-notice">
                    <span class="parent-notice-icon">${ic('alert',18)}</span>
                    <div style="flex:1">
                        <div><b>${esc(w.owner)}</b> добавил: <b>${esc(w.title)}</b> за ${w.price} б.</div>
                        <div class="parent-notice-actions">
                            <button class="btn btn-primary" onclick="famioApproveWish('${w.id}')">${ic('check',14)}<span>Одобрить</span></button>
                            <button class="btn btn-ghost" onclick="famioRejectWish('${w.id}')">${ic('x',14)}<span>Отклонить</span></button>
                        </div>
                    </div>
                </div>`;
            });
            purchased.forEach(w => {
                html += `<div class="parent-notice">
                    <span class="parent-notice-icon">${ic('star',18)}</span>
                    <div style="flex:1">
                        <div><b>${esc(w.owner)}</b> купил: <b>${esc(w.title)}</b></div>
                        <div class="parent-notice-actions">
                            <button class="btn btn-primary" onclick="famioFulfillWish('${w.id}')">${ic('check',14)}<span>Выполнено</span></button>
                            <button class="btn btn-ghost" onclick="famioCancelWish('${w.id}')">${ic('x',14)}<span>Не выполнено</span></button>
                        </div>
                    </div>
                </div>`;
            });
        }

        const visibleWishes = active.filter(w => w.status === 'active');
        if (!visibleWishes.length && !purchased.length) {
            html += `<div class="features-empty">Пока нет желаний</div>`;
        } else {
            [...visibleWishes, ...purchased].forEach(w => {
                const canBuy = me && w.price <= (me.points || 0) && w.status === 'active';
                html += `<div class="wish-card">
                    <div class="wish-top">
                        <div class="wish-title">${esc(w.title)}</div>
                        <div class="wish-price">${w.price} б.</div>
                    </div>
                    <div class="wish-meta">
                        <span>${ic('user',12)} ${esc(w.owner)}</span>
                        ${w.status === 'pending_approval' ? `<span class="wish-status pending">${ic('alert',12)} Ждёт</span>` : ''}
                        ${w.status === 'purchased' ? `<span class="wish-status purchased">${ic('star',12)} Куплено</span>` : ''}
                    </div>
                    ${canBuy ? `<div class="wish-actions"><button class="btn btn-primary" onclick="famioBuyWish('${w.id}')">${ic('gift',14)}<span>Купить за ${w.price} б.</span></button></div>` : ''}
                </div>`;
            });
        }

        if (done.length) {
            html += `<div style="margin-top:16px;margin-bottom:8px;font-size:12px;font-weight:800;color:var(--text-secondary);text-transform:uppercase;">Исполнено</div>`;
            done.slice(-3).reverse().forEach(w => {
                html += `<div class="wish-card" style="opacity:.65">
                    <div class="wish-top"><div class="wish-title">${esc(w.title)}</div><div class="wish-price">${w.price} б.</div></div>
                    <div class="wish-meta">${esc(w.owner)} <span class="wish-status done">${ic('check',12)} Готово</span></div>
                </div>`;
            });
        }
        return html;
    }

    window.famioOpenWishModal = function () {
        const isParent = getRole() === 'parent';
        let html = window.modalHeader('Новое желание') + `
            <div class="field"><label>Название</label><input class="input" id="fw_title" placeholder="Пицца / кино"></div>
            <div class="field"><label>Цена, баллы</label><input class="input" id="fw_price" type="number" min="1" value="50"></div>
            ${!isParent ? `<div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px">Уйдёт на подтверждение родителю</div>` : ''}
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-primary" onclick="famioSaveWish()">Добавить</button>
            </div>
        `;
        window.openModal(html);
    };

    window.famioSaveWish = function () {
        const data = getData(); if (!data) return;
        const me = getMe(); if (!me) return;
        const title = $('fw_title').value.trim();
        const price = parseInt($('fw_price').value) || 50;
        if (!title) return toast('Введите название', 'error');
        const isParent = getRole() === 'parent';
        data.family_wishes.push({ id: uid(), title, price, owner: me.name, status: isParent ? 'active' : 'pending_approval', createdAt: new Date().toISOString() });
        window.closeModal(); saveDataSafe(); render(); toast('Желание добавлено', 'success');
    };

    window.famioApproveWish = function (id) {
        const data = getData(); if (!data) return;
        const w = data.family_wishes.find(x => x.id === id); if (!w) return;
        w.status = 'active';
        saveDataSafe(); render(); toast('Одобрено');
    };
    window.famioRejectWish = function (id) {
        if (!confirm('Отклонить?')) return;
        const data = getData(); if (!data) return;
        data.family_wishes = data.family_wishes.filter(x => x.id !== id);
        saveDataSafe(); render();
    };
    window.famioBuyWish = function (id) {
        const data = getData(); if (!data) return;
        const w = data.family_wishes.find(x => x.id === id); if (!w) return;
        const me = getMe(); if (!me) return;
        if ((me.points || 0) < w.price) return toast('Мало баллов', 'error');
        me.points -= w.price; w.status = 'purchased'; w.boughtAt = new Date().toISOString();
        saveDataSafe(); render(); toast('Куплено!', 'success');
    };
    window.famioFulfillWish = function (id) {
        const data = getData(); if (!data) return;
        const w = data.family_wishes.find(x => x.id === id); if (!w) return;
        w.status = 'done'; data.parent_rating = Math.min(100, (data.parent_rating || 100) + 2);
        saveDataSafe(); render(); toast('Выполнено! +2% кармы', 'success');
    };
    window.famioCancelWish = function (id) {
        if (!confirm('Отменить? Баллы вернутся.')) return;
        const data = getData(); if (!data) return;
        const w = data.family_wishes.find(x => x.id === id); if (!w) return;
        const owner = data.family_members.find(m => m.name.toLowerCase() === (w.owner || '').toLowerCase());
        if (owner) owner.points = (owner.points || 0) + w.price;
        w.status = 'cancelled'; data.parent_rating = Math.max(0, (data.parent_rating || 100) - 10);
        saveDataSafe(); render(); toast('Отменено. -10% кармы', 'error');
    };

    // ============================================================
    // 8. АФИША
    // ============================================================
    function renderEvents(data, me) {
        const events = data.family_events || [];
        let html = `<div class="section-top">
            <div class="section-title">Афиша</div>
            <button class="btn btn-primary btn-small" onclick="famioOpenEventModal()">${ic('plus',14)}<span>Событие</span></button>
        </div>`;

        if (!events.length) {
            html += `<div class="features-empty">Пока нет событий или идей</div>`;
        } else {
            events.forEach(e => {
                if (e.type === 'event') {
                    const yes = (e.votes?.yes || []), no = (e.votes?.no || []), maybe = (e.votes?.maybe || []);
                    const myVote = me && yes.includes(me.name) ? 'yes' : me && no.includes(me.name) ? 'no' : me && maybe.includes(me.name) ? 'maybe' : null;
                    html += `<div class="event-card">
                        <div class="event-date">${ic('calendar',12)} ${esc(e.date || '')} ${esc(e.time || '')}</div>
                        <div class="event-title">${esc(e.title)}</div>
                        <div class="event-actions">
                            <button class="btn ${myVote==='yes'?'btn-primary':'btn-secondary'}" onclick="famioVoteEvent('${e.id}','yes')">Иду</button>
                            <button class="btn ${myVote==='maybe'?'btn-primary':'btn-ghost'}" onclick="famioVoteEvent('${e.id}','maybe')">Под вопросом</button>
                            <button class="btn ${myVote==='no'?'btn-danger-ghost':'btn-ghost'}" onclick="famioVoteEvent('${e.id}','no')">Не могу</button>
                        </div>
                        <div class="event-votes">
                            ${yes.length ? `<div>✅ Идут: ${esc(yes.join(', '))}</div>` : ''}
                            ${maybe.length ? `<div>❓ Может быть: ${esc(maybe.join(', '))}</div>` : ''}
                            ${no.length ? `<div>❌ Не смогут: ${esc(no.join(', '))}</div>` : ''}
                        </div>
                    </div>`;
                } else if (e.type === 'idea') {
                    html += `<div class="event-card">
                        <div class="event-date">${ic('star',12)} Семейная идея</div>
                        <div class="event-title">${esc(e.title)}</div>
                        <div class="idea-variants">
                            ${(e.variants || []).map(v => `
                                <div class="idea-variant">
                                    <span>${esc(v.text)} <small style="opacity:.6">— ${esc(v.author)}</small></span>
                                    <span class="idea-likes" onclick="famioLikeVariant('${e.id}','${v.id}')">
                                        ${ic('thumbsUp',14)} ${(v.likes || []).length}
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                        <div style="display:flex;gap:8px;margin-top:10px">
                            <input class="input" id="iv_${e.id}" placeholder="Ваш вариант..." style="flex:1">
                            <button class="btn btn-primary btn-small" onclick="famioAddVariant('${e.id}')">+</button>
                        </div>
                    </div>`;
                }
            });
        }
        return html;
    }

    window.famioOpenEventModal = function () {
        let html = window.modalHeader('Новое событие') + `
            <div class="field"><label>Тип</label>
                <select class="select" id="fe_type">
                    <option value="event">Событие с датой</option>
                    <option value="idea">Семейная идея</option>
                </select></div>
            <div class="field"><label>Название</label><input class="input" id="fe_title" placeholder="Поход в театр / Поехать на море"></div>
            <div class="field"><label>Дата</label><input class="input" type="date" id="fe_date"></div>
            <div class="field"><label>Время</label><input class="input" type="time" id="fe_time"></div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                <button class="btn btn-primary" onclick="famioSaveEvent()">Создать</button>
            </div>
        `;
        window.openModal(html);
    };

    window.famioSaveEvent = function () {
        const data = getData(); if (!data) return;
        const me = getMe(); if (!me) return;
        const type = $('fe_type').value;
        const title = $('fe_title').value.trim();
        if (!title) return toast('Введите название', 'error');
        const event = {
            id: uid(), type, title, author: me.name, createdAt: new Date().toISOString(),
            date: $('fe_date').value, time: $('fe_time').value,
            votes: { yes: [], no: [], maybe: [] },
            variants: [],
        };
        data.family_events.push(event);
        window.closeModal(); saveDataSafe(); render(); toast('Создано', 'success');
    };

    window.famioVoteEvent = function (id, vote) {
        const data = getData(); if (!data) return;
        const e = data.family_events.find(x => x.id === id); if (!e) return;
        const me = getMe(); if (!me) return;
        ['yes','no','maybe'].forEach(k => { e.votes[k] = (e.votes[k] || []).filter(n => n !== me.name); });
        e.votes[vote] = e.votes[vote] || [];
        e.votes[vote].push(me.name);
        saveDataSafe(); render();
    };

    window.famioAddVariant = function (eventId) {
        const data = getData(); if (!data) return;
        const e = data.family_events.find(x => x.id === eventId); if (!e) return;
        const me = getMe(); if (!me) return;
        const input = $('iv_' + eventId);
        const text = input.value.trim();
        if (!text) return;
        e.variants = e.variants || [];
        e.variants.push({ id: uid(), text, author: me.name, likes: [] });
        saveDataSafe(); render();
    };

    window.famioLikeVariant = function (eventId, variantId) {
        const data = getData(); if (!data) return;
        const e = data.family_events.find(x => x.id === eventId); if (!e) return;
        const v = (e.variants || []).find(x => x.id === variantId); if (!v) return;
        const me = getMe(); if (!me) return;
        v.likes = v.likes || [];
        if (v.likes.includes(me.name)) v.likes = v.likes.filter(n => n !== me.name);
        else v.likes.push(me.name);
        saveDataSafe(); render();
    };

    // ============================================================
    // 9. ЧАТ (Яндекс.Облако)
    // ============================================================
    const CHAT_URL = 'https://functions.yandexcloud.net/d4ede2drahq9o50ks764';
    let famioChatPollTimer = null;
    let famioChatLastSig = '';

    async function famioChatPost(payload) {
    // Оборачиваем в event.body, как ждёт Яндекс.Облако
    const bodyObj = {
        body: JSON.stringify(payload),
        isBase64Encoded: false
    };

    try {
        const res = await fetch(CHAT_URL, {
            method: 'POST',
            // Отправляем как application/json, чтобы API Gateway корректно передал body
            headers: { 'Content-Type': 'application/json' }, 
            body: JSON.stringify(bodyObj),
        });
        
        const text = await res.text();
        console.log('[chat] Ответ сервера:', res.status, text);

        if (!res.ok) {
            throw new Error('HTTP ' + res.status + ' ' + text);
        }
        
        let json = JSON.parse(text);
        // Если Яндекс вернул ответ в виде строки внутри json.body — распаковываем
        if (json.body) {
            try { json = JSON.parse(json.body); } catch(e) {}
        }
        return json;
    } catch (err) {
        console.error('[chat] POST error:', err);
        throw err;
    }
}

function famioChatRepaint(scrollToBottom = true) {
    const data = getData();
    const me = getMe();
    const wrap = $('chatMessages');
    if (!data || !wrap) return;

    const chat = (data.family_chat || []).slice(-80);
    let html = '';
    if (!chat.length) {
        html = `<div class="features-empty" style="margin:auto">Напишите первое сообщение!</div>`;
    } else {
        chat.forEach(m => {
            const mine = me && m.author === me.name;
            const time = new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            html += `<div class="chat-bubble ${mine ? 'mine' : 'other'}">
                ${!mine ? `<div class="chat-author">${esc(m.author)}</div>` : ''}
                ${m.quote ? `<div class="chat-quote">${esc(m.quote)}</div>` : ''}
                ${m.text ? `<div>${esc(m.text)}</div>` : ''}
                ${m.image ? `<img class="chat-img" src="${m.image}" alt="photo">` : ''}
                <div class="chat-time">${time}</div>
            </div>`;
        });
    }
    wrap.innerHTML = html;
    if (scrollToBottom) wrap.scrollTop = wrap.scrollHeight;
    famioChatLastSig = chat.map(m => m.id + '|' + (m.createdAt || '')).join(',');
}

    

    async function famioChatPull() {
        const s = getState();
        if (!s || !s.gistId) return;
        try {
            const res = await famioChatPost({ action: 'list', familyId: s.gistId });
            const incoming = Array.isArray(res.messages) ? res.messages : [];
            const data = getData();
            if (!data) return;

            // ⚠️ ЗАЩИТА: если сервер вернул пустой список,
            // НЕ перезаписываем локальные сообщения
            if (incoming.length === 0 && (data.family_chat || []).length > 0) {
                return;
            }

            const newSig = incoming.map(m => m.id + '|' + (m.createdAt || '')).join(',');
            const changed = newSig !== famioChatLastSig;

            data.family_chat = incoming.slice(-80);
            famioChatLastSig = newSig;

            if (changed && $('chatMessages')) {
                famioChatRepaint(true);
            }
        } catch (e) {
            console.warn('[chat] pull error:', e.message);
        }
    }

    function famioChatStartPolling() {
        famioChatStopPolling();
        famioChatPull();
        famioChatPollTimer = setInterval(() => {
            if (document.hidden) return;
            famioChatPull();
        }, 1500);
    }

    function famioChatStopPolling() {
        if (famioChatPollTimer) {
            clearInterval(famioChatPollTimer);
            famioChatPollTimer = null;
        }
    }

    function renderChat(data, me) {
        const chat = (data.family_chat || []).slice(-80);
        let html = `<div class="section-top"><div class="section-title">Семейный чат</div></div>
            <div class="chat-container">
                <div class="chat-messages" id="chatMessages">`;
        if (!chat.length) {
            html += `<div class="features-empty" style="margin:auto">Напишите первое сообщение!</div>`;
        } else {
            chat.forEach(m => {
                const mine = me && m.author === me.name;
                const time = new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
                html += `<div class="chat-bubble ${mine ? 'mine' : 'other'}">
                    ${!mine ? `<div class="chat-author">${esc(m.author)}</div>` : ''}
                    ${m.quote ? `<div class="chat-quote">${esc(m.quote)}</div>` : ''}
                    ${m.text ? `<div>${esc(m.text)}</div>` : ''}
                    ${m.image ? `<img class="chat-img" src="${m.image}" alt="photo">` : ''}
                    <div class="chat-time">${time}</div>
                </div>`;
            });
        }
        html += `</div>
            <div class="chat-input-area">
const CHAT_URL = 'https://functions.yandexcloud.net/d4ede2drahq9o50ks764';
let famioChatPollTimer = null;
let famioChatLastSig = '';

async function famioChatPost(payload) {
    const res = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload),
    });

    const text = await res.text();
    if (!res.ok) {
        throw new Error('HTTP ' + res.status + ': ' + text);
    }

    let json = JSON.parse(text);
    if (json.body && typeof json.body === 'string') {
        try { json = JSON.parse(json.body); } catch (e) {}
    }
    return json;
}

function famioChatRepaint(scrollToBottom = true) {
    const data = getData();
    const me = getMe();
    const wrap = $('chatMessages');
    if (!data || !wrap) return;

    const chat = (data.family_chat || []).slice(-80);
    let html = '';
    if (!chat.length) {
        html = `<div class="features-empty" style="margin:auto">Напишите первое сообщение!</div>`;
    } else {
        chat.forEach(m => {
            const mine = me && m.author === me.name;
            const time = new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            html += `<div class="chat-bubble ${mine ? 'mine' : 'other'}">
                ${!mine ? `<div class="chat-author">${esc(m.author)}</div>` : ''}
                ${m.quote ? `<div class="chat-quote">${esc(m.quote)}</div>` : ''}
                ${m.text ? `<div>${esc(m.text)}</div>` : ''}
                ${m.image ? `<img class="chat-img" src="${m.image}" alt="photo">` : ''}
                <div class="chat-time">${time}</div>
            </div>`;
        });
    }
    wrap.innerHTML = html;
    if (scrollToBottom) wrap.scrollTop = wrap.scrollHeight;
    famioChatLastSig = chat.map(m => m.id + '|' + (m.createdAt || '')).join(',');
}

async function famioChatPull() {
    const s = getState();
    if (!s || !s.gistId || !$('chatMessages')) return;
    try {
        const res = await famioChatPost({ action: 'list', familyId: s.gistId });
        const incoming = Array.isArray(res.messages) ? res.messages : [];
        const data = getData();
        if (!data) return;

        if (incoming.length === 0 && (data.family_chat || []).length > 0) {
            return;
        }

        const newSig = incoming.map(m => m.id + '|' + (m.createdAt || '')).join(',');
        const changed = newSig !== famioChatLastSig;

        data.family_chat = incoming.slice(-80);
        famioChatLastSig = newSig;

        if (changed && $('chatMessages')) {
            famioChatRepaint(true);
        }
    } catch (e) {
        console.warn('[chat] pull error:', e.message);
    }
}

function famioChatStartPolling() {
    if (famioChatPollTimer) return;
    famioChatPull();
    famioChatPollTimer = setInterval(() => {
        if (document.hidden) return;
        famioChatPull();
    }, 1500);
}

function famioChatStopPolling() {
    if (famioChatPollTimer) {
        clearInterval(famioChatPollTimer);
        famioChatPollTimer = null;
    }
}

function renderChat(data, me) {
    setTimeout(famioChatStartPolling, 50);
    const chat = (data.family_chat || []).slice(-80);
    let html = `<div class="section-top"><div class="section-title">Семейный чат</div></div>
        <div class="chat-container">
            <div class="chat-messages" id="chatMessages">`;
    if (!chat.length) {
        html += `<div class="features-empty" style="margin:auto">Напишите первое сообщение!</div>`;
    } else {
        chat.forEach(m => {
            const mine = me && m.author === me.name;
            const time = new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            html += `<div class="chat-bubble ${mine ? 'mine' : 'other'}">
                ${!mine ? `<div class="chat-author">${esc(m.author)}</div>` : ''}
                ${m.quote ? `<div class="chat-quote">${esc(m.quote)}</div>` : ''}
                ${m.text ? `<div>${esc(m.text)}</div>` : ''}
                ${m.image ? `<img class="chat-img" src="${m.image}" alt="photo">` : ''}
                <div class="chat-time">${time}</div>
            </div>`;
        });
    }
    html += `</div>
        <div class="chat-input-area">
            <input type="file" id="chatFile" accept="image/*" style="display:none" onchange="famioChatSendPhoto()">
            <button class="chat-btn secondary" onclick="document.getElementById('chatFile').click()">${ic('camera',20)}</button>
            <input class="chat-input" id="chatInput" placeholder="Сообщение..." onkeydown="if(event.key==='Enter')famioChatSend()">
            <button class="chat-btn" onclick="famioChatSend()">${ic('send',18)}</button>
        </div>
    </div>`;
    return html;
}

window.famioChatSend = function () {
    const data = getData(); if (!data) return;
    const me = getMe(); if (!me) return;
    const s = getState(); if (!s || !s.gistId) return toast('Нет кода семьи', 'error');

    const input = $('chatInput');
    const text = input.value.trim();
    if (!text) return;

    const msg = { id: uid(), author: me.name, text, createdAt: new Date().toISOString() };
    data.family_chat = data.family_chat || [];
    data.family_chat.push(msg);
    if (data.family_chat.length > 80) data.family_chat = data.family_chat.slice(-80);

    input.value = '';
    famioChatRepaint();

    famioChatPost({
        action: 'send',
        familyId: s.gistId,
        message: msg,
    }).catch(err => {
        console.error('Chat send error:', err);
        const wrap = $('chatMessages');
        if (wrap) {
            wrap.innerHTML += `<div style="color:red; font-size:12px; padding:10px; background:rgba(255,0,0,0.1); border-radius:8px; margin-top:10px; word-break:break-all;">
                ОШИБКА ОТПРАВКИ: ${esc(err.message || 'Неизвестная ошибка')}
            </div>`;
            wrap.scrollTop = wrap.scrollHeight;
        }
    });
};

window.famioChatSend = function () {
    const data = getData(); if (!data) return;
    const me = getMe(); if (!me) return;
    const s = getState(); if (!s || !s.gistId) return toast('Нет кода семьи', 'error');

    const input = $('chatInput');
    const text = input.value.trim();
    if (!text) return;

    const msg = { id: uid(), author: me.name, text, createdAt: new Date().toISOString() };
    data.family_chat = data.family_chat || [];
    data.family_chat.push(msg);
    if (data.family_chat.length > 80) data.family_chat = data.family_chat.slice(-80);

    input.value = '';
    famioChatRepaint();

    famioChatPost({
        action: 'send',
        familyId: s.gistId,
        message: msg,
    }).catch(err => {
        console.error('Chat send error:', err);
        // 👇 Выводим ошибку прямо на экран!
        const wrap = $('chatMessages');
        if (wrap) {
            wrap.innerHTML += `<div style="color:red; font-size:12px; padding:10px; background:rgba(255,0,0,0.1); border-radius:8px; margin-top:10px; word-break:break-all;">
                ОШИБКА ОТПРАВКИ: ${esc(err.message || 'Неизвестная ошибка')}
            </div>`;
            wrap.scrollTop = wrap.scrollHeight;
        }
    });
};

    // ============================================================
    // 10. ИНТЕГРАЦИЯ С ADDONS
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
                setTimeout(() => { if (typeof window.renderCurrentTab === 'function') window.renderCurrentTab(); }, 100);
            };
            wrapped.__famioFeaturesWrapped = true;
            window.initAddons = wrapped;
        }
    }

    // Остановить опрос чата при уходе со страницы
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) famioChatStopPolling();
    });

    // Инициализация
    setTimeout(() => {
        injectStyles();
        wrapAddons();
        installParseHook();
        installRenderHook();
        installProfileHook();
        patchBottomNav();
    }, 150);

})();
