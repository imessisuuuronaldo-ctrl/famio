/* ============================================================
   famio — addons.js
   Минималистичные визуальные улучшения.
   Основная логика и темы теперь в index.html/theme.css.
   ============================================================ */

(function () {
    'use strict';

    // ---------- ПУБЛИЧНЫЕ ХУКИ (вызываются из index.html) ----------
    window.initAddons = function () {
        // Применяем сохранённую тему при старте (на случай если index.html ещё не применил)
        try {
            const saved = localStorage.getItem('famio_theme') || 'choco-home';
            document.body.setAttribute('data-theme', saved);
        } catch (e) {}

        // Небольшая полировка: мягкое появление элементов
        injectPolish();
    };

    window.renderAddons = function () {};
    window.renderAddonsSummary = function () {};

    // ---------- МИКРО-ПОЛИРОВКА ----------
    function injectPolish() {
        if (document.getElementById('famio-addons-styles')) return;
        const style = document.createElement('style');
        style.id = 'famio-addons-styles';
        style.textContent = `
            /* Мягкое появление карточек */
            .summary-card, .ready-meal-card, .item-card, .recipe-card,
            .meal-day, .expense-card, .checkbox-item, .budget-total-card {
                animation: famioPop .28s ease both;
            }
            @keyframes famioPop {
                from { opacity: 0; transform: translateY(6px); }
                to   { opacity: 1; transform: translateY(0); }
            }
            /* Плавное появление нижней панели */
            .bottom-nav .nav-item .nav-icon {
                transition: transform .18s ease;
            }
            /* Улучшенный скролл */
            .content-area { scroll-behavior: smooth; }
        `;
        document.head.appendChild(style);
    }

    // Автозапуск
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.initAddons);
    } else {
        window.initAddons();
    }
})();
