/* ============================================================
   famio — addons.js
   Автоматическая замена системных эмодзи на тонкие контурные
   SVG-иконки (стиль Lucide Icons, stroke-width="1.75").
   ============================================================ */

(function () {
    'use strict';

    // ---------- БИБЛИОТЕКА SVG-ИКОНОК ----------
    const ICONS = {
        home:          '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
        package:       '<path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05"/><path d="M12 22.08V12"/>',
        shoppingBag:   '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
        bookOpen:      '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
        wallet:        '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
        apple:         '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/>',
        clockAlert:    '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/><path d="M20.5 3.5 18 6"/><path d="M3.5 3.5 6 6"/>',
        settings:      '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
        utensils:      '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Z"/><path d="M21 15v7"/>',
        soup:          '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/>',
        fridge:        '<path d="M5 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/><path d="M5 10h14"/><path d="M8 7v3"/><path d="M8 14v3"/>',
        box:           '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
        shoppingCart:  '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
        plus:          '<path d="M12 5v14"/><path d="M5 12h14"/>',
        edit:          '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
        trash:         '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
        check:         '<path d="M20 6 9 17l-5-5"/>',
        copy:          '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
        logout:        '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
        save:          '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
        // Дополнительные иконки для продуктов
        milk:          '<path d="M8 2h8"/><path d="M9 2v2.79a2 2 0 0 0 .8 1.6l.4.3a2 2 0 0 1 .8 1.6V20a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V8.29a2 2 0 0 1 .8-1.6l.4-.3a2 2 0 0 0 .8-1.6V2"/><path d="M8 12h8"/><path d="M8 16h8"/>',
        meat:          '<path d="M12.5 2a8.5 8.5 0 0 0 0 17 3 3 0 0 0 3-3 8.5 8.5 0 0 0-3-14Z"/><circle cx="10" cy="10" r="1.5"/>',
        fish:          '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/>',
        bread:         '<path d="M4 12a5 5 0 0 1 5-5 5 5 0 0 1 10 0 5 5 0 0 1 1 9.89V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3.11A5 5 0 0 1 4 12Z"/><path d="M8 10v.01"/><path d="M12 10v.01"/><path d="M16 10v.01"/>',
        egg:           '<path d="M12 22c-4.42 0-8-4.03-8-9 0-5.5 4-11 8-11s8 5.5 8 11c0 4.97-3.58 9-8 9Z"/>',
        coffee:        '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2"/><path d="M10 2v2"/><path d="M14 2v2"/>',
        bottle:        '<path d="M9 2h6l-.5 4.5c1.1.8 2 2.1 2 3.5v10a2 2 0 0 1-2 2H9.5a2 2 0 0 1-2-2V10c0-1.4.9-2.7 2-3.5Z"/><path d="M8.5 12h7"/>',
        chocolate:     '<path d="M3 6h18v12H3z"/><path d="M3 12h18"/><path d="M9 6v12"/><path d="M15 6v12"/>',
        pepper:        '<path d="M15 4c-3 0-5 2-5 5 0 1-.5 1.5-1.5 1.5S7 11 7 9H4c0 5 3 10 8 10 4 0 7-3 7-7 0-4-2-8-4-8Z"/><path d="M11 20c-1.5-1.5-2-3.5-2-6"/>'
    };

    // ---------- ПАТТЕРНЫ ЗАМЕНЫ ----------
    // [CSS-селектор, эмодзи, имя иконки, размер, класс-обёртка]
    const REPLACEMENTS = [
        // Нижняя навигация
        { sel: '.nav-item[data-tab="home"] .nav-icon', emoji: '🏠', icon: 'home', size: 22, cls: 'nav-svg' },
        { sel: '.nav-item[data-tab="stocks"] .nav-icon', emoji: '📦', icon: 'package', size: 22, cls: 'nav-svg' },
        { sel: '.nav-item[data-tab="shopping"] .nav-icon', emoji: '🛒', icon: 'shoppingBag', size: 22, cls: 'nav-svg' },
        { sel: '.nav-item[data-tab="recipes"] .nav-icon', emoji: '🍳', icon: 'bookOpen', size: 22, cls: 'nav-svg' },
        { sel: '.nav-item[data-tab="budget"] .nav-icon', emoji: '💰', icon: 'wallet', size: 22, cls: 'nav-svg' },

        // Сводки на Главной
        { sel: '.summary-card:nth-child(1) .summary-emoji', emoji: '📦', icon: 'apple', size: 22, cls: 'summary-svg' },
        { sel: '.summary-card:nth-child(2) .summary-emoji', emoji: '⏳', icon: 'clockAlert', size: 22, cls: 'summary-svg' },
        { sel: '.summary-card:nth-child(3) .summary-emoji', emoji: '🛒', icon: 'shoppingBag', size: 22, cls: 'summary-svg' },
        { sel: '.summary-card:nth-child(4) .summary-emoji', emoji: '💰', icon: 'wallet', size: 22, cls: 'summary-svg' },

        // Шапка
        { sel: '#profileBtn', emoji: '⚙️', icon: 'settings', size: 20, cls: 'btn-svg', replaceHtml: true },

        // Заголовки
        { text: '🍽 Что покушать?', icon: 'utensils', size: 20, cls: 'title-svg', inline: true },

        // Пустое состояние готовых блюд
        { sel: '.ready-meals-block .empty-emoji', emoji: '🍲', icon: 'soup', size: 44, cls: 'empty-svg' },

        // Кнопки и заголовки в модалках/секциях
        { text: '+ Блюдо', icon: 'plus', size: 16, cls: 'inline-svg', inline: true, prepend: true },
        { text: '🍳 Что приготовить из того, что есть дома?', icon: 'utensils', size: 18, cls: 'inline-svg', inline: true },
        { text: '📖 Рецепты', icon: 'bookOpen', size: 16, cls: 'inline-svg', inline: true },
        { text: '📅 Меню на неделю', icon: 'clockAlert', size: 16, cls: 'inline-svg', inline: true },

        // Пустые состояния
        { sel: '#contentArea .empty-emoji', emoji: '📦', icon: 'box', size: 44, cls: 'empty-svg' },
        { sel: '#contentArea .empty-emoji', emoji: '🛒', icon: 'shoppingCart', size: 44, cls: 'empty-svg' },
        { sel: '#contentArea .empty-emoji', emoji: '🍳', icon: 'bookOpen', size: 44, cls: 'empty-svg' },
        { sel: '#contentArea .empty-emoji', emoji: '📅', icon: 'clockAlert', size: 44, cls: 'empty-svg' },
        { sel: '#contentArea .empty-emoji', emoji: '💰', icon: 'wallet', size: 44, cls: 'empty-svg' },

        // Эмодзи внутри карточек продуктов (заменяем на иконки категорий)
        { dynamicProduct: true }
    ];

    // ---------- ПОСТРОЕНИЕ SVG ----------
    function buildSvg(iconName, size) {
        const path = ICONS[iconName];
        if (!path) return '';
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="famio-icon" aria-hidden="true">${path}</svg>`;
    }

    // ---------- ЗАМЕНА ЭМОДЗИ ----------
    function replaceInSelector(rule) {
        if (!rule.sel) return;
        let elements;
        try { elements = document.querySelectorAll(rule.sel); } catch (e) { return; }
        elements.forEach(el => {
            if (el.dataset.famioIcon === '1') return;
            // Если элемент — кнопка, и заменяем html
            if (rule.replaceHtml) {
                const btn = el;
                const title = btn.getAttribute('title') || '';
                btn.innerHTML = buildSvg(rule.icon, rule.size);
                btn.dataset.famioIcon = '1';
                if (title) btn.setAttribute('title', title);
                return;
            }
            const txt = (el.textContent || '').trim();
            if (txt === rule.emoji || txt.startsWith(rule.emoji)) {
                el.innerHTML = buildSvg(rule.icon, rule.size);
                el.classList.add(rule.cls || 'famio-icon-wrap');
                el.dataset.famioIcon = '1';
            }
        });
    }

    // Замена текста "🍽 Что покушать?" на иконку + текст
    function replaceInlineText(rule) {
        if (!rule.text) return;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: (node) => {
                if (node.parentElement && node.parentElement.dataset.famioIcon === '1') return NodeFilter.FILTER_REJECT;
                if (node.nodeValue.includes(rule.text)) return NodeFilter.FILTER_ACCEPT;
                return NodeFilter.FILTER_REJECT;
            }
        });
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) nodes.push(n);

        nodes.forEach(node => {
            const parent = node.parentElement;
            if (!parent) return;
            if (parent.querySelector && parent.querySelector('.famio-icon')) return;
            const svgHtml = buildSvg(rule.icon, rule.size);
            if (rule.prepend) {
                // Вставляем иконку перед текстом (например, в кнопке "+ Блюдо")
                const cleaned = node.nodeValue.replace(rule.text, rule.text.replace(/^[^\wа-яА-Я+]+/u, '').trim());
                // Заменяем сам узел на span с иконкой + текст
                const wrapper = document.createElement('span');
                wrapper.className = 'famio-inline';
                wrapper.innerHTML = svgHtml + ' ' + cleaned.trim();
                parent.replaceChild(wrapper, node);
            } else {
                // Заменяем "🍽 Что покушать?" на иконку + "Что покушать?"
                const replaced = node.nodeValue.replace(
                    rule.text,
                    rule.text.replace(/^[^\wа-яА-Я]+/u, '').trim()
                );
                const wrapper = document.createElement('span');
                wrapper.className = 'famio-inline';
                wrapper.innerHTML = svgHtml + ' ' + replaced.trim();
                parent.replaceChild(wrapper, node);
            }
        });
    }

    // ---------- ДИНАМИЧЕСКИЕ ПРОДУКТЫ ----------
    function replaceProductEmojis() {
        document.querySelectorAll('.item-emoji').forEach(el => {
            if (el.dataset.famioIcon === '1') return;
            const name = (el.closest('.item-card')?.querySelector('.item-title')?.textContent || '').toLowerCase();
            let icon = 'box';
            if (/молок|кефир|сливк|йогурт|творог|сыр/.test(name)) icon = 'milk';
            else if (/мяс|куриц|фарш|колбас|сосис|бекон|ветчин/.test(name)) icon = 'meat';
            else if (/рыб|лосос|тунец|селед|креветк/.test(name)) icon = 'fish';
            else if (/хлеб|батон|булк|багет/.test(name)) icon = 'bread';
            else if (/яблок|банан|апельс|груш|лимон|ягод|малин|клубник/.test(name)) icon = 'apple';
            else if (/овощ|помидор|огурц|картош|морков|лук|капуст|перец/.test(name)) icon = 'pepper';
            else if (/яйц/.test(name)) icon = 'egg';
            else if (/кофе|чай|какао/.test(name)) icon = 'coffee';
            else if (/вода|сок|вино|пиво|напит/.test(name)) icon = 'bottle';
            else if (/шокол|конфет|печен|торт|десерт/.test(name)) icon = 'chocolate';
            else if (/сахар|соль|мук|круп|рис|греч|макарон/.test(name)) icon = 'package';

            el.innerHTML = buildSvg(icon, 24);
            el.dataset.famioIcon = '1';
            el.classList.add('product-svg');
        });
    }

    // ---------- ЗАМЕНА КНОПОК ДЕЙСТВИЙ ----------
    function replaceActionButtons() {
        // Кнопки в карточках продуктов
        document.querySelectorAll('.mini-btn').forEach(btn => {
            if (btn.dataset.famioIcon === '1') return;
            const txt = (btn.textContent || '').trim();
            let icon = null;
            if (txt === '✏️') icon = 'edit';
            else if (txt === '🗑️') icon = 'trash';
            else if (txt === '✓') icon = 'check';
            if (icon) {
                btn.innerHTML = buildSvg(icon, 16);
                btn.dataset.famioIcon = '1';
                btn.classList.add('action-svg');
            }
        });

        // Чекбокс в списке покупок
        document.querySelectorAll('.checkbox.checked').forEach(cb => {
            if (cb.dataset.famioIcon === '1') return;
            if ((cb.textContent || '').trim() === '✓') {
                cb.innerHTML = buildSvg('check', 16);
                cb.dataset.famioIcon = '1';
            }
        });

        // Чекбокс - пустой (не заменяем, там пусто)

        // Кнопки копирования, выхода и т.п. в модалке профиля
        document.querySelectorAll('#modalSheet .btn').forEach(btn => {
            if (btn.dataset.famioIcon === '1') return;
            const txt = (btn.textContent || '').trim();
            if (txt.includes('📋 Скопировать')) {
                btn.innerHTML = buildSvg('copy', 18) + ' Скопировать код семьи';
                btn.dataset.famioIcon = '1';
                btn.classList.add('action-svg');
            } else if (txt.includes('🚪 Выйти')) {
                btn.innerHTML = buildSvg('logout', 18) + ' Выйти из семьи';
                btn.dataset.famioIcon = '1';
                btn.classList.add('action-svg');
            } else if (txt.includes('💾 Сохранить имя')) {
                btn.innerHTML = buildSvg('save', 18) + ' Сохранить имя';
                btn.dataset.famioIcon = '1';
                btn.classList.add('action-svg');
            }
        });
    }

    // ---------- ГЛАВНЫЙ ПРОХОД ----------
    function runReplacements() {
        // 1. По селекторам
        REPLACEMENTS.forEach(rule => {
            if (rule.dynamicProduct) return;
            if (rule.text) {
                replaceInlineText(rule);
            } else if (rule.sel) {
                replaceInSelector(rule);
            }
        });

        // 2. Динамические продукты
        replaceProductEmojis();

        // 3. Кнопки действий
        replaceActionButtons();
    }

    // ---------- СТИЛИ ----------
    function injectStyles() {
        if (document.getElementById('famio-icon-styles')) return;
        const style = document.createElement('style');
        style.id = 'famio-icon-styles';
        style.textContent = `
            .famio-icon {
                display: inline-block;
                vertical-align: middle;
                transition: color .18s ease, transform .18s ease;
            }
            .nav-item .nav-icon .famio-icon,
            .nav-item .nav-icon svg {
                width: 22px; height: 22px;
            }
            .nav-item.active .nav-icon svg {
                transform: scale(1.05);
            }
            .summary-emoji .famio-icon,
            .summary-emoji svg {
                width: 22px; height: 22px;
                display: inline-block;
            }
            .summary-emoji {
                display: flex; align-items: center; justify-content: center;
                height: 24px;
            }
            .empty-emoji .famio-icon,
            .empty-emoji svg {
                width: 44px; height: 44px;
                display: inline-block;
            }
            .empty-emoji {
                display: flex; align-items: center; justify-content: center;
                height: 48px;
            }
            .icon-btn svg {
                width: 18px; height: 18px;
                display: block;
            }
            #profileBtn {
                display: flex; align-items: center; justify-content: center;
            }
            .mini-btn svg {
                display: block;
            }
            .checkbox svg {
                display: block;
            }
            .famio-inline {
                display: inline-flex;
                align-items: center;
                gap: 6px;
            }
            .famio-inline svg {
                flex-shrink: 0;
            }
            .item-emoji .famio-icon,
            .item-emoji svg {
                width: 24px; height: 24px;
                display: block;
            }
            .item-emoji {
                display: flex; align-items: center; justify-content: center;
            }
            /* Заголовок «Что покушать?» с иконкой */
            .ready-meals-title .famio-inline {
                font-size: inherit;
            }
            .ready-meals-title svg {
                width: 20px; height: 20px;
                margin-right: 4px;
                vertical-align: -3px;
                color: var(--primary);
            }
            /* Кнопки с иконкой */
            .btn .famio-inline {
                gap: 6px;
            }
            .btn .famio-inline svg {
                width: 16px; height: 16px;
            }
            /* Subtabs */
            .subtab .famio-inline svg {
                width: 16px; height: 16px;
            }
            /* Иконки в модалке профиля */
            #modalSheet .btn svg {
                width: 18px; height: 18px;
                flex-shrink: 0;
            }
            /* Плавная смена цвета */
            .nav-item .famio-icon {
                color: inherit;
            }
            /* Иконки в пустых состояниях — мягкий цвет */
            .empty-emoji svg {
                color: var(--text-muted);
                opacity: 0.7;
            }
            /* Иконки в заголовке «Что покушать?» */
            .ready-meals-title {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 4px;
            }
            .ready-meals-title .famio-inline {
                display: inline-flex;
                align-items: center;
            }
        `;
        document.head.appendChild(style);
    }

        function setupObserver() {
        let scheduled = false;
        const observer = new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                runReplacements();
            });
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: false,
        });
        return observer;
    }

    // ---------- ИНИЦИАЛИЗАЦИЯ ----------
    window.initAddons = function () {
        try {
            const saved = localStorage.getItem('famio_theme') || 'choco-home';
            document.body.setAttribute('data-theme', saved);
        } catch (e) {}

        injectStyles();
        runReplacements();
        setupObserver();
    };

    window.renderAddons = function () {
        if (window._famioAddonsTimer) clearTimeout(window._famioAddonsTimer);
        window._famioAddonsTimer = setTimeout(runReplacements, 50);
    };
    window.renderAddonsSummary = window.renderAddons;

    // ---------- АВТОЗАПУСК ----------
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.initAddons);
    } else {
        window.initAddons();
    }
})();
