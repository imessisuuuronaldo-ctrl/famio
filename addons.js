/* ============================================================
   famio — addons.js
   Умная логика: лайки/дизлайки, кулинарный движок, ИИ-Шеф.
   Внедряет свои стили, не ломает index.html и Gist-синхронизацию.
   ============================================================ */

(function () {
    'use strict';

    // ============================================================
    // SVG-ИКОНКИ
    // ============================================================
    const ICONS = {
        thumbsUp:   '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/>',
        thumbsDown: '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z"/>',
        chef:       '<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><path d="M6 17h12"/>',
        sparkles:   '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
        lightbulb:  '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
        clock:      '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
        arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        shoppingCart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
        plus:       '<path d="M12 5v14"/><path d="M5 12h14"/>',
        close:      '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        save:       '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
        key:        '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
        user:       '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        edit:       '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
        trash:      '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
        check:      '<path d="M20 6 9 17l-5-5"/>',
        alert:      '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    };
    function icon(name, size = 18) {
        const path = ICONS[name] || ICONS.sparkles;
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
    }

    // ============================================================
    // БАЗА РЕЦЕПТОВ (40+)
    // ============================================================
    // Ингредиенты указываются в нижнем регистре в единственном числе
    // для упрощённого матчинга с запасами
    const RECIPES_DB = [
        // ЗАВТРАКИ
        { id:'r01', title:'Омлет с молоком', category:'Завтрак', time:10,
          ingredients:['яйца','молоко','масло','соль'],
          steps:['Взбейте 3 яйца с 100 мл молока и щепоткой соли.','Разогрейте сковороду с маслом, вылейте смесь.','Готовьте 3–4 минуты под крышкой на среднем огне.','Подавайте с зеленью или тостом.'] },
        { id:'r02', title:'Сырники из творога', category:'Завтрак', time:25,
          ingredients:['творог','яйца','мука','сахар','соль'],
          steps:['Смешайте 400 г творога, 1 яйцо, 2 ст.л. муки, 2 ст.л. сахара, щепотку соли.','Сформируйте небольшие лепёшки.','Обваляйте в муке, обжарьте по 2–3 минуты с каждой стороны.','Подавайте со сметаной или вареньем.'] },
        { id:'r03', title:'Блины на молоке', category:'Завтрак', time:20,
          ingredients:['мука','молоко','яйца','сахар','соль','масло'],
          steps:['Взбейте 2 яйца с 2 ст.л. сахара и щепоткой соли.','Добавьте 500 мл молока и 200 г муки, размешайте до однородности.','Добавьте 2 ст.л. растопленного масла.','Жарьте на разогретой сковороде по 1 минуте с каждой стороны.'] },
        { id:'r04', title:'Овсяная каша', category:'Завтрак', time:15,
          ingredients:['овсянка','молоко','соль','сахар'],
          steps:['Залейте 1 стакан овсянки 2 стаканами молока.','Доведите до кипения, убавьте огонь.','Варите 7–10 минут, помешивая.','Добавьте сахар и соль по вкусу. Подавайте с ягодами или мёдом.'] },
        { id:'r05', title:'Тост с яйцом и сыром', category:'Завтрак', time:8,
          ingredients:['хлеб','яйца','сыр','масло'],
          steps:['Обжарьте ломтик хлеба на масле.','Сверху положите ломтик сыра, дайте расплавиться.','Сверху — глазунью.','Посолите, поперчите, добавьте зелень.'] },

        // СУПЫ
        { id:'r10', title:'Куриный суп с лапшой', category:'Суп', time:40,
          ingredients:['курица','картофель','морковь','лук','лапша','соль','перец'],
          steps:['Сварите курицу (20–25 мин), снимите пену.','Добавьте нарезанный картофель, тёртую морковь, мелкий лук.','Варите 10 минут.','Добавьте лапшу, варите ещё 3–5 минут.','Посолите, поперчите, добавьте зелень.'] },
        { id:'r11', title:'Борщ', category:'Суп', time:60,
          ingredients:['свёкла','капуста','картофель','морковь','лук','мясо','соль','сметана'],
          steps:['Сварите мясной бульон.','Обжарьте лук и морковь, добавьте тёртую свёклу, тушите 10 мин.','В бульон добавьте картофель, через 10 мин — капусту и зажарку.','Варите 15 мин, посолите.','Подавайте со сметаной и зеленью.'] },
        { id:'r12', title:'Томатный суп', category:'Суп', time:30,
          ingredients:['помидор','лук','морковь','чеснок','масло','соль','перец'],
          steps:['Обжарьте лук и морковь на масле.','Добавьте нарезанные помидоры и чеснок, тушите 10 мин.','Залейте 1 л воды, доведите до кипения.','Проварите 10 мин, посолите, поперчите.','При желании взбейте блендером.'] },
        { id:'r13', title:'Суп-пюре из тыквы', category:'Суп', time:35,
          ingredients:['тыква','картофель','лук','морковь','сливки','соль'],
          steps:['Обжарьте лук и морковь.','Добавьте тыкву и картофель, залейте водой.','Варите 20 мин до мягкости.','Взбейте блендером, добавьте сливки.','Посолите, доведите до кипения.'] },

        // ГОРЯЧЕЕ
        { id:'r20', title:'Макароны с сыром', category:'Горячее', time:15,
          ingredients:['макароны','сыр','масло','соль'],
          steps:['Отварите макароны в подсоленной воде.','Слейте воду, добавьте масло.','Щедро посыпьте тёртым сыром.','Перемешайте и сразу подавайте.'] },
        { id:'r21', title:'Жареная картошка с луком', category:'Горячее', time:30,
          ingredients:['картофель','лук','масло','соль'],
          steps:['Нарежьте картофель соломкой, обсушите.','Обжарьте на масле до золотистой корочки.','Добавьте полукольца лука, жарьте 5 мин.','Посолите, посыпьте зеленью.'] },
        { id:'r22', title:'Курица с овощами', category:'Горячее', time:45,
          ingredients:['курица','перец','помидор','лук','чеснок','масло','соль'],
          steps:['Нарежьте курицу, обжарьте до румяной корочки.','Добавьте нарезанные овощи и чеснок.','Тушите 20–25 минут под крышкой.','Посолите, поперчите по вкусу.'] },
        { id:'r23', title:'Плов с курицей', category:'Горячее', time:50,
          ingredients:['рис','курица','морковь','лук','масло','соль'],
          steps:['Обжарьте курицу, добавьте нарезанные лук и морковь.','Всыпьте рис, перемешайте.','Залейте водой (1:2), посолите.','Тушите под крышкой 25–30 минут.'] },
        { id:'r24', title:'Запечённая рыба с картофелем', category:'Горячее', time:45,
          ingredients:['рыба','картофель','лимон','масло','соль','перец'],
          steps:['Нарежьте картофель дольками, смажьте маслом.','Запекайте 20 мин при 200°C.','Добавьте рыбу, сбрызните лимоном, посолите.','Запекайте ещё 20 минут.'] },
        { id:'r25', title:'Котлеты домашние', category:'Горячее', time:40,
          ingredients:['фарш','хлеб','яйца','лук','соль','перец'],
          steps:['Замочите хлеб в молоке или воде.','Смешайте фарш, отжатый хлеб, яйцо, мелкий лук.','Посолите, поперчите, сформируйте котлеты.','Обжарьте по 4–5 минут с каждой стороны.'] },
        { id:'r26', title:'Овощное рагу', category:'Горячее', time:35,
          ingredients:['картофель','морковь','лук','помидор','кабачок','масло','соль'],
          steps:['Нарежьте овощи кубиками.','Обжарьте лук и морковь.','Добавьте картофель, кабачок, помидор.','Тушите под крышкой 20 минут, посолите.'] },

        // САЛАТЫ
        { id:'r30', title:'Греческий салат', category:'Салат', time:10,
          ingredients:['огурец','помидор','сыр','маслины','масло'],
          steps:['Нарежьте огурец и помидор крупно.','Добавьте сыр кубиками и маслины.','Заправьте маслом, посолите.'] },
        { id:'r31', title:'Витаминный салат', category:'Салат', time:10,
          ingredients:['капуста','морковь','яблоко','лимон','масло'],
          steps:['Нашинкуйте капусту, натрите морковь и яблоко.','Сбрызните лимоном, добавьте масло.','Перемешайте и посолите.'] },
        { id:'r32', title:'Салат с курицей', category:'Салат', time:20,
          ingredients:['курица','листья салата','помидор','огурец','масло'],
          steps:['Отварите или обжарьте курицу.','Нарежьте овощи и листья.','Смешайте, заправьте маслом.'] },

        // ВЫПЕЧКА
        { id:'r40', title:'Шарлотка с яблоками', category:'Выпечка', time:50,
          ingredients:['яблоко','яйца','мука','сахар','соль'],
          steps:['Взбейте 4 яйца с 200 г сахара.','Добавьте 200 г муки и щепотку соли.','Вылейте половину теста в форму, выложите яблоки, залейте остальным.','Выпекайте 35–40 мин при 180°C.'] },
        { id:'r41', title:'Печенье простое', category:'Выпечка', time:30,
          ingredients:['мука','масло','сахар','яйца'],
          steps:['Смешайте 200 г мягкого масла с 150 г сахара.','Добавьте яйцо и 300 г муки.','Сформируйте шарики, разложите на противне.','Выпекайте 15 мин при 180°C.'] },
        { id:'r42', title:'Банан-хлеб', category:'Выпечка', time:60,
          ingredients:['банан','мука','сахар','яйца','масло','сода'],
          steps:['Разомните 2–3 спелых банана.','Добавьте 2 яйца, 100 г сахара, 100 г масла.','Всыпьте 200 г муки и 1 ч.л. соды.','Выпекайте 45 мин при 180°C.'] },

        // ДОПОЛНИТЕЛЬНЫЕ
        { id:'r50', title:'Паста с томатами', category:'Горячее', time:20,
          ingredients:['макароны','помидор','чеснок','масло','соль','базилик'],
          steps:['Отварите макароны.','Обжарьте чеснок, добавьте помидоры.','Тушите 10 мин, посолите.','Смешайте с пастой, добавьте базилик.'] },
        { id:'r51', title:'Рис с овощами', category:'Горячее', time:25,
          ingredients:['рис','морковь','лук','перец','масло','соль'],
          steps:['Обжарьте лук и морковь.','Добавьте рис и нарезанный перец.','Залейте водой (1:2), посолите.','Тушите под крышкой 15–20 мин.'] },
        { id:'r52', title:'Бутерброды с авокадо', category:'Завтрак', time:5,
          ingredients:['хлеб','авокадо','лимон','соль'],
          steps:['Разомните авокадо вилкой.','Добавьте лимонный сок и соль.','Намажьте на поджаренный хлеб.'] },
        { id:'r53', title:'Фруктовый салат', category:'Салат', time:10,
          ingredients:['яблоко','банан','апельсин','йогурт'],
          steps:['Нарежьте фрукты кубиками.','Заправьте йогуртом.','Перемешайте и сразу подавайте.'] },
        { id:'r54', title:'Грибной суп', category:'Суп', time:35,
          ingredients:['грибы','картофель','лук','морковь','соль'],
          steps:['Обжарьте лук и морковь, добавьте грибы.','В кастрюлю положите картофель, залейте водой.','Добавьте зажарку, варите 20 мин.','Посолите, добавьте зелень.'] },
        { id:'r55', title:'Сэндвич с сыром и томатом', category:'Завтрак', time:7,
          ingredients:['хлеб','сыр','помидор','масло'],
          steps:['Обжарьте хлеб на масле.','Положите сыр и ломтики помидора.','Накройте вторым ломтиком, обжарьте 2 мин.'] },
        { id:'r56', title:'Творожная запеканка', category:'Выпечка', time:50,
          ingredients:['творог','яйца','сахар','манка','молоко'],
          steps:['Смешайте 500 г творога, 2 яйца, 3 ст.л. сахара, 2 ст.л. манки.','Добавьте 100 мл молока, размешайте.','Выложите в форму, разровняйте.','Выпекайте 35 мин при 180°C.'] },
        { id:'r57', title:'Картофельное пюре', category:'Горячее', time:25,
          ingredients:['картофель','молоко','масло','соль'],
          steps:['Отварите картофель до мягкости.','Слейте воду, добавьте горячее молоко и масло.','Разомните в пюре, посолите.'] },
        { id:'r58', title:'Куриные котлеты на пару', category:'Горячее', time:35,
          ingredients:['курица','хлеб','яйца','лук','соль'],
          steps:['Пропустите курицу через мясорубку.','Смешайте с размоченным хлебом, яйцом и луком.','Сформируйте котлеты, готовьте на пару 25 мин.'] },
        { id:'r59', title:'Сырный суп', category:'Суп', time:30,
          ingredients:['сыр','картофель','морковь','лук','сливки'],
          steps:['Отварите картофель.','Обжарьте лук и морковь.','Добавьте в суп, расплавьте сыр.','Влейте сливки, доведите до кипения.'] },

        { id:'r60', title:'Шакшука', category:'Завтрак', time:20,
          ingredients:['яйца','помидор','перец','лук','чеснок','масло'],
          steps:['Обжарьте лук, перец и чеснок.','Добавьте нарезанные помидоры, тушите 8 мин.','Сделайте лунки, вбейте яйца.','Готовьте под крышкой 5 мин.'] },
        { id:'r61', title:'Салат «Цезарь»', category:'Салат', time:20,
          ingredients:['курица','листья салата','хлеб','сыр','масло'],
          steps:['Обжарьте курицу и сухарики.','Порвите листья.','Смешайте, посыпьте сыром.'] },
        { id:'r62', title:'Ленивые вареники', category:'Завтрак', time:20,
          ingredients:['творог','мука','яйца','сахар','соль'],
          steps:['Смешайте 400 г творога, яйцо, 100 г муки, 2 ст.л. сахара.','Раскатайте колбаской, нарежьте.','Варите в кипящей воде 1–2 мин.','Подавайте со сметаной.'] },
        { id:'r63', title:'Картофель по-деревенски', category:'Горячее', time:40,
          ingredients:['картофель','масло','паприка','соль','чеснок'],
          steps:['Нарежьте картофель дольками.','Смешайте с маслом и специями.','Выложите на противень.','Запекайте 30 мин при 200°C.'] },
        { id:'r64', title:'Молочный коктейль', category:'Напиток', time:5,
          ingredients:['молоко','банан','мёд'],
          steps:['Взбейте 300 мл молока с бананом и ложкой мёда.','Подавайте охлаждённым.'] },
        { id:'r65', title:'Томатный соус к пасте', category:'Горячее', time:20,
          ingredients:['помидор','чеснок','масло','базилик','соль'],
          steps:['Обжарьте чеснок на масле.','Добавьте измельчённые помидоры.','Тушите 15 мин, добавьте базилик.','Посолите, смешайте с пастой.'] },
    ];

    // ============================================================
    // УТИЛИТЫ
    // ============================================================
    function $(id) { return document.getElementById(id); }
    function escapeHtml(s) {
        if (s == null) return '';
        return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }
    function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
    function toast(msg, type) {
        if (typeof showToast === 'function') showToast(msg, type);
        else console.log('[famio]', msg);
    }
    function normalize(s) {
        return (s || '').toLowerCase().trim()
            .replace(/ё/g, 'е')
            .replace(/[.,;!?]/g, '');
    }
    // Сравнение продукта и ингредиента (упрощённое, но с учётом основ)
    function matchIngredient(ingredient, productsList) {
        const ing = normalize(ingredient);
        return productsList.some(p => {
            const n = normalize(p.name || '');
            if (!n) return false;
            // прямое вхождение
            if (n.includes(ing) || ing.includes(n)) return true;
            // по основе (первые 4 буквы)
            const base = ing.slice(0, Math.min(4, ing.length));
            return n.startsWith(base);
        });
    }
    // Совпадает ли ингредиент с дизлайком
    function matchesDislike(ingredient, dislikes) {
        const ing = normalize(ingredient);
        return dislikes.some(d => {
            const dn = normalize(d);
            if (!dn) return false;
            return ing.includes(dn) || dn.includes(ing);
        });
    }

    // ============================================================
    // ДОСТУП К state И saveData
    // ============================================================
    function getState() { return window.state || window.famioState || null; }
    function getData() {
        const s = getState();
        return s ? s.data : null;
    }
    function triggerSave() {
        if (typeof window.saveData === 'function') {
            try { return window.saveData(); } catch (e) { console.error(e); }
        }
        return Promise.resolve();
    }
    function rerender() {
        if (typeof window.renderCurrentTab === 'function') window.renderCurrentTab();
    }

    // ============================================================
    // СТИЛИ
    // ============================================================
    function injectStyles() {
        if (document.getElementById('famio-addons-smart-styles')) return;
        const style = document.createElement('style');
        style.id = 'famio-addons-smart-styles';
        style.textContent = `
            /* ---------- Плашки подсказок (рецепты) ---------- */
            .smart-suggestion-card {
                background: var(--card-soft);
                border: 1px solid var(--border);
                border-radius: 16px;
                padding: 14px 16px;
                margin-bottom: 10px;
                transition: transform .15s ease;
            }
            .smart-suggestion-card:active { transform: scale(.995); }
            .smart-suggestion-top {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                gap: 10px;
                margin-bottom: 8px;
            }
            .smart-suggestion-title {
                font-size: 15px;
                font-weight: 800;
                color: var(--text);
                line-height: 1.25;
                flex: 1;
            }
            .smart-suggestion-time {
                display: inline-flex; align-items: center; gap: 4px;
                font-size: 11px; font-weight: 700;
                color: var(--text-secondary);
                background: var(--card);
                padding: 4px 9px;
                border-radius: 999px;
                flex-shrink: 0;
                border: 1px solid var(--border);
            }
            .smart-suggestion-time svg { width: 12px; height: 12px; }
            .smart-suggestion-meta {
                font-size: 12px;
                color: var(--text-secondary);
                margin-bottom: 10px;
                line-height: 1.4;
            }
            .smart-suggestion-meta b { color: var(--success); font-weight: 800; }
            .smart-suggestion-meta .missing { color: var(--danger); font-weight: 700; }
            .smart-suggestion-actions {
                display: flex; gap: 8px;
            }
            .smart-suggestion-actions .btn {
                flex: 1;
                padding: 9px 12px;
                font-size: 12.5px;
                border-radius: 11px;
            }
            .smart-suggestion-actions .btn svg { width: 14px; height: 14px; }
            .smart-empty {
                background: transparent;
                border: 1px dashed var(--border);
                border-radius: 14px;
                padding: 22px 16px;
                text-align: center;
                font-size: 13px;
                color: var(--text-secondary);
                line-height: 1.5;
            }
            .smart-match-badge {
                display: inline-flex; align-items: center; gap: 4px;
                font-size: 10.5px; font-weight: 800;
                padding: 3px 8px; border-radius: 999px;
                background: var(--primary-light); color: var(--primary);
                margin-left: 6px;
            }
            .smart-match-badge.full { background: var(--success-light); color: var(--success); }
            .smart-dislike-warn {
                display: inline-flex; align-items: center; gap: 4px;
                font-size: 10.5px; font-weight: 700;
                padding: 3px 8px; border-radius: 999px;
                background: var(--danger-light); color: var(--danger);
                margin-left: 6px;
            }

            /* ---------- Карточка ИИ-Шефа ---------- */
            .ai-chef-card {
                background: var(--card);
                background-image: var(--card-gradient);
                border: 1px solid var(--border);
                border-radius: 20px;
                box-shadow: var(--shadow);
                padding: 18px;
                margin-bottom: 18px;
                position: relative;
                overflow: hidden;
                isolation: isolate;
            }
            .ai-chef-card::before {
                content: '';
                position: absolute; inset: 0;
                background:
                    radial-gradient(circle at 15% 10%, rgba(168,177,142,0.18), transparent 55%),
                    radial-gradient(circle at 85% 90%, rgba(121,91,69,0.10), transparent 60%);
                pointer-events: none; z-index: 0;
            }
            body[data-theme="wine"] .ai-chef-card::before {
                background:
                    radial-gradient(circle at 15% 10%, rgba(255,77,121,0.15), transparent 55%),
                    radial-gradient(circle at 85% 90%, rgba(184,41,82,0.10), transparent 60%);
            }
            body[data-theme="cyber-blue"] .ai-chef-card::before {
                background:
                    radial-gradient(circle at 15% 10%, rgba(0,216,255,0.14), transparent 55%),
                    radial-gradient(circle at 85% 90%, rgba(0,144,184,0.10), transparent 60%);
            }
            .ai-chef-card > * { position: relative; z-index: 1; }
            .ai-chef-title {
                display: flex; align-items: center; gap: 8px;
                font-size: 17px; font-weight: 800;
                letter-spacing: -0.3px;
                color: var(--text);
                margin-bottom: 4px;
            }
            .ai-chef-title svg { color: var(--primary); flex-shrink: 0; }
            .ai-chef-sub {
                font-size: 12px; color: var(--text-secondary);
                margin-bottom: 14px; line-height: 1.4;
                padding-left: 28px;
            }
            .ai-chef-input-row {
                display: flex; flex-direction: column; gap: 8px;
            }
            .ai-chef-input-row textarea,
            .ai-chef-input-row input {
                width: 100%;
                padding: 13px 14px;
                font-size: 14px;
                border: 1.5px solid var(--border);
                border-radius: 12px;
                background: var(--card-soft);
                color: var(--text);
                font-family: inherit;
                resize: none;
                outline: none;
                transition: all .18s ease;
                line-height: 1.4;
            }
            .ai-chef-input-row textarea:focus,
            .ai-chef-input-row input:focus {
                border-color: var(--primary);
                background: var(--bg);
                box-shadow: 0 0 0 4px rgba(101,116,81,0.15);
            }
            .ai-chef-status {
                font-size: 12px;
                margin-top: 10px;
                padding: 10px 12px;
                border-radius: 10px;
                line-height: 1.4;
                display: none;
            }
            .ai-chef-status.info { background: var(--primary-light); color: var(--primary); display: block; }
            .ai-chef-status.error { background: var(--danger-light); color: var(--danger); display: block; }
            .ai-chef-result {
                margin-top: 14px;
                background: var(--card-soft);
                border: 1px solid var(--border);
                border-radius: 14px;
                padding: 14px;
                font-size: 13.5px;
                line-height: 1.6;
                color: var(--text);
                white-space: pre-wrap;
                word-break: break-word;
                max-height: 380px;
                overflow-y: auto;
            }
            .ai-chef-result-actions {
                display: flex; gap: 8px; margin-top: 12px;
            }
            .ai-chef-result-actions .btn { flex: 1; padding: 10px 12px; font-size: 12.5px; border-radius: 11px; }
            .ai-chef-result-actions .btn svg { width: 14px; height: 14px; }
            .ai-chef-spinner {
                display: inline-block;
                width: 14px; height: 14px;
                border: 2px solid rgba(101,116,81,.25);
                border-top-color: var(--primary);
                border-radius: 50%;
                animation: aispin .7s linear infinite;
                vertical-align: -2px;
                margin-right: 6px;
            }
            @keyframes aispin { to { transform: rotate(360deg); } }

            /* ---------- Поле API-ключа в Настройках ---------- */
            .api-key-field { margin-bottom: 14px; }
            .api-key-field label {
                display: flex; align-items: center; gap: 6px;
                font-size: 13px; font-weight: 600;
                color: var(--text-secondary);
                margin-bottom: 7px; padding-left: 2px;
            }
            .api-key-field label svg { width: 14px; height: 14px; }
            .api-key-field .input { font-family: ui-monospace, monospace; font-size: 13px; }
            .api-key-hint {
                font-size: 11px; color: var(--text-muted);
                margin-top: 6px; line-height: 1.4; padding-left: 2px;
            }
            .api-key-hint a { color: var(--primary); text-decoration: none; font-weight: 700; }

            /* ---------- Модалка рецепта ---------- */
            .recipe-view-body {
                font-size: 14px;
                line-height: 1.65;
                color: var(--text);
            }
            .recipe-view-section { margin-bottom: 16px; }
            .recipe-view-section:last-child { margin-bottom: 0; }
            .recipe-view-label {
                font-size: 11px; font-weight: 800;
                color: var(--text-secondary);
                text-transform: uppercase;
                letter-spacing: 0.6px;
                margin-bottom: 8px;
                display: flex; align-items: center; gap: 6px;
            }
            .recipe-view-label svg { width: 14px; height: 14px; color: var(--primary); }
            .recipe-view-ingredients {
                display: flex; flex-direction: column; gap: 6px;
            }
            .recipe-view-ing {
                display: flex; align-items: center; gap: 8px;
                padding: 8px 12px;
                background: var(--card-soft);
                border-radius: 10px;
                font-size: 13.5px;
                border: 1px solid var(--border);
            }
            .recipe-view-ing.have { background: var(--success-light); border-color: transparent; color: var(--success); }
            .recipe-view-ing.missing { background: var(--danger-light); border-color: transparent; color: var(--danger); }
            .recipe-view-ing-badge {
                font-size: 10px; font-weight: 800;
                padding: 2px 7px; border-radius: 999px;
                background: var(--card);
                margin-left: auto;
            }
            .recipe-view-steps {
                display: flex; flex-direction: column; gap: 10px;
                counter-reset: step;
            }
            .recipe-view-step {
                display: flex; gap: 12px;
                padding: 10px 12px;
                background: var(--card-soft);
                border-radius: 12px;
                border: 1px solid var(--border);
                font-size: 13.5px;
                line-height: 1.5;
            }
            .recipe-view-step::before {
                counter-increment: step;
                content: counter(step);
                flex-shrink: 0;
                width: 24px; height: 24px;
                border-radius: 50%;
                background: var(--primary);
                color: #fff;
                font-size: 12px; font-weight: 800;
                display: flex; align-items: center; justify-content: center;
            }

            /* ---------- Кнопка ИИ на Главной ---------- */
            .ai-quick-btn {
                display: flex; align-items: center; gap: 10px;
                width: 100%;
                padding: 14px 16px;
                background: var(--card);
                background-image: var(--card-gradient);
                border: 1px solid var(--border);
                border-radius: 16px;
                box-shadow: var(--shadow);
                font-family: inherit;
                font-size: 14px; font-weight: 700;
                color: var(--text);
                cursor: pointer;
                margin-bottom: 16px;
                transition: all .18s ease;
                text-align: left;
            }
            .ai-quick-btn:active { transform: scale(.98); }
            .ai-quick-btn-icon {
                width: 38px; height: 38px;
                border-radius: 12px;
                background: linear-gradient(135deg, var(--primary), var(--accent));
                color: #fff;
                display: flex; align-items: center; justify-content: center;
                flex-shrink: 0;
            }
            .ai-quick-btn-text { flex: 1; }
            .ai-quick-btn-sub {
                font-size: 11px; color: var(--text-secondary);
                font-weight: 600; margin-top: 2px;
            }
            .ai-quick-btn svg { flex-shrink: 0; color: var(--text-secondary); }
        `;
        document.head.appendChild(style);
    }

    // ============================================================
    // 1. СИСТЕМА ЛАЙКОВ/ДИЗЛАЙКОВ (расширенная форма предпочтений)
    // ============================================================
    // Перехватываем openPrefsModal, чтобы показать расширенную форму
    function installPrefsHooks() {
        const originalOpen = window.openPrefsModal;
        const originalSave = window.savePrefs;

        window.openPrefsModal = function (id) {
            const data = getData();
            if (!data) return originalOpen && originalOpen(id);
            let p = null;
            if (id) p = (data.family_preferences || []).find(x => x.id === id);
            p = p || { name: (getState() && getState().userName) || '', likes: [], dislikes: [] };

            const html = `
                <div class="modal-header">
                    <div class="modal-title">${id ? 'Изменить предпочтения' : 'Добавить предпочтения'}</div>
                    <button class="modal-close" onclick="closeModal()">✕</button>
                </div>
                <div class="field"><label>Чьё это</label>
                    <input class="input" id="pref_name" placeholder="Имя" value="${escapeHtml(p.name || '')}"></div>
                <div class="field"><label>${icon('thumbsUp',14)} Любит (через запятую)</label>
                    <input class="input" id="pref_likes" placeholder="Паста, суши, шоколад" value="${escapeHtml((p.likes || []).join(', '))}"></div>
                <div class="field"><label>${icon('thumbsDown',14)} Не ест / Дизлайки (через запятую)</label>
                    <input class="input" id="pref_dislikes" placeholder="Лук, оливки, кинза" value="${escapeHtml((p.dislikes || []).join(', '))}"></div>
                <div class="modal-actions">
                    ${id ? `<button class="btn btn-danger-ghost" onclick="deletePrefs('${id}')">Удалить</button>` : ''}
                    <button class="btn btn-secondary" onclick="closeModal()">Отмена</button>
                    <button class="btn btn-primary" onclick="savePrefs('${id || ''}')">Сохранить</button>
                </div>
            `;
            if (typeof openModal === 'function') openModal(html);
            else if (originalOpen) originalOpen(id);
            setTimeout(() => $('pref_name') && $('pref_name').focus(), 100);
        };

        window.savePrefs = async function (id) {
            const data = getData();
            if (!data) return originalSave && originalSave(id);
            const name = $('pref_name').value.trim();
            if (!name) return toast('Введите имя', 'error');
            const likes = $('pref_likes').value.split(',').map(s => s.trim()).filter(Boolean);
            const dislikes = $('pref_dislikes').value.split(',').map(s => s.trim()).filter(Boolean);
            if (!data.family_preferences) data.family_preferences = [];
            if (id) {
                const p = data.family_preferences.find(x => x.id === id);
                if (p) Object.assign(p, { name, likes, dislikes });
            } else {
                data.family_preferences.push({ id: uid(), name, likes, dislikes });
            }
            if (typeof closeModal === 'function') closeModal();
            rerender();
            await triggerSave();
            toast('Предпочтения сохранены', 'success');
        };
    }

    // ============================================================
    // 2. КУЛИНАРНЫЙ ДВИЖОК
    // ============================================================
    function getAllDislikes() {
        const data = getData();
        if (!data || !Array.isArray(data.family_preferences)) return [];
        const all = [];
        data.family_preferences.forEach(p => {
            (p.dislikes || []).forEach(d => {
                if (d && !all.includes(normalize(d))) all.push(normalize(d));
            });
        });
        return all;
    }
    function getAllLikes() {
        const data = getData();
        if (!data || !Array.isArray(data.family_preferences)) return [];
        const all = [];
        data.family_preferences.forEach(p => {
            (p.likes || []).forEach(d => {
                if (d && !all.includes(normalize(d))) all.push(normalize(d));
            });
        });
        return all;
    }

    function suggestRecipes() {
        const data = getData();
        if (!data) return [];
        const products = data.products || [];
        const dislikes = getAllDislikes();
        const likes = getAllLikes();

        const scored = RECIPES_DB.map(r => {
            // 1. Проверка на дизлайки — жёсткое исключение
            const hasDislike = r.ingredients.some(ing => matchesDislike(ing, dislikes));
            if (hasDislike) return null;

            // 2. Считаем, сколько ингредиентов уже есть
            const have = [];
            const missing = [];
            r.ingredients.forEach(ing => {
                if (matchIngredient(ing, products)) have.push(ing);
                else missing.push(ing);
            });

            // 3. Очки
            let score = have.length * 10;
            // Бонус за лайки
            r.ingredients.forEach(ing => {
                if (likes.some(l => normalize(ing).includes(l) || l.includes(normalize(ing)))) score += 5;
            });
            // Бонус за продукты с истекающим сроком
            have.forEach(ing => {
                const p = products.find(x => matchIngredient(ing, [x]));
                if (p && p.expiry_date) {
                    const today = new Date(); today.setHours(0,0,0,0);
                    const d = new Date(p.expiry_date + 'T00:00:00');
                    const diff = Math.round((d - today) / 86400000);
                    if (diff >= 0 && diff <= 3) score += 8;
                }
            });
            // Бонус за полное совпадение
            if (missing.length === 0) score += 20;

            return { recipe: r, have, missing, score };
        }).filter(Boolean);

        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, 5);
    }

    // Отрисовка блока «Что приготовить из запасов?»
    function renderSmartSuggestions() {
        const block = document.querySelector('.suggestion-block');
        if (!block) return;
        const header = block.querySelector('.suggestion-header');
        const data = getData();
        if (!data) return;

        const products = data.products || [];
        if (!products.length) {
            // Оставляем пустое состояние из index.html — оно уже стилизовано
            return;
        }

        const suggestions = suggestRecipes();
        const dislikes = getAllDislikes();

        let html = '';
        if (!suggestions.length) {
            html = `<div class="smart-empty">
                ${icon('chef', 28)}<br>
                <div style="margin-top:8px;font-weight:700;color:var(--text)">Пока нечего предложить</div>
                <div style="margin-top:4px">Добавьте продукты или уберите дизлайки — и мы найдём идеи</div>
            </div>`;
        } else {
            suggestions.forEach(s => {
                const r = s.recipe;
                const total = r.ingredients.length;
                const haveCount = s.have.length;
                const allMatch = s.missing.length === 0;
                const missingText = allMatch
                    ? `<b>Всё есть дома!</b>`
                    : `Не хватает: <span class="missing">${s.missing.map(x => escapeHtml(x)).join(', ')}</span>`;
                html += `<div class="smart-suggestion-card">
                    <div class="smart-suggestion-top">
                        <div class="smart-suggestion-title">${escapeHtml(r.title)}
                            <span class="smart-match-badge ${allMatch ? 'full' : ''}">${haveCount}/${total}</span>
                        </div>
                        <div class="smart-suggestion-time">${icon('clock',12)} ${r.time} мин</div>
                    </div>
                    <div class="smart-suggestion-meta">${missingText}</div>
                    <div class="smart-suggestion-actions">
                        <button class="btn btn-secondary" onclick="famioShowRecipe('${r.id}')">${icon('chef',14)}<span>Рецепт</span></button>
                        <button class="btn btn-primary" onclick="famioAddMissingToShopping('${r.id}')">${icon('shoppingCart',14)}<span>+ В покупки</span></button>
                    </div>
                </div>`;
            });
        }

        // Заменяем всё после header
        block.innerHTML = '';
        if (header) block.appendChild(header);
        const wrap = document.createElement('div');
        wrap.innerHTML = html;
        block.appendChild(wrap);

        // Обновляем badge над списком
        const oldBadge = block.querySelector('.suggestion-badge');
        if (!oldBadge && suggestions.length) {
            const badge = document.createElement('div');
            badge.className = 'suggestion-badge';
            const soon = products.filter(p => {
                if (!p.expiry_date) return false;
                const today = new Date(); today.setHours(0,0,0,0);
                const d = new Date(p.expiry_date + 'T00:00:00');
                const diff = Math.round((d - today) / 86400000);
                return diff >= 0 && diff <= 3;
            });
            if (soon.length) {
                badge.classList.add('warn');
                badge.innerHTML = `${icon('clock',14)} Скоро истекает: ${soon.slice(0,3).map(p => escapeHtml(p.name)).join(', ')}`;
            } else {
                badge.innerHTML = `${icon('sparkles',14)} Идеи из того, что есть`;
            }
            block.insertBefore(badge, wrap);
        } else if (oldBadge && suggestions.length) {
            // Обновим содержимое существующего badge
            const soon = products.filter(p => {
                if (!p.expiry_date) return false;
                const today = new Date(); today.setHours(0,0,0,0);
                const d = new Date(p.expiry_date + 'T00:00:00');
                const diff = Math.round((d - today) / 86400000);
                return diff >= 0 && diff <= 3;
            });
            if (soon.length) {
                oldBadge.classList.add('warn');
                oldBadge.innerHTML = `${icon('clock',14)} Скоро истекает: ${soon.slice(0,3).map(p => escapeHtml(p.name)).join(', ')}`;
            } else {
                oldBadge.classList.remove('warn');
                oldBadge.innerHTML = `${icon('sparkles',14)} Идеи из того, что есть`;
            }
        }

        // Показываем информацию о дизлайках, если они есть
        if (dislikes.length) {
            const info = document.createElement('div');
            info.style.cssText = 'font-size:11px;color:var(--text-muted);margin-top:10px;padding-top:10px;border-top:1px dashed var(--border);line-height:1.4';
            info.innerHTML = `${icon('thumbsDown',12)} Исключены блюда с: ${dislikes.map(d => escapeHtml(d)).join(', ')}`;
            block.appendChild(info);
        }
    }

    // Модалка просмотра рецепта
    window.famioShowRecipe = function (recipeId) {
        const r = RECIPES_DB.find(x => x.id === recipeId);
        if (!r) return;
        const data = getData();
        const products = (data && data.products) || [];

        let ingHtml = '';
        r.ingredients.forEach(ing => {
            const have = matchIngredient(ing, products);
            ingHtml += `<div class="recipe-view-ing ${have ? 'have' : 'missing'}">
                <span>${escapeHtml(ing)}</span>
                <span class="recipe-view-ing-badge">${have ? '✓ есть' : 'купить'}</span>
            </div>`;
        });

        let stepsHtml = '';
        r.steps.forEach(st => {
            stepsHtml += `<div class="recipe-view-step">${escapeHtml(st)}</div>`;
        });

        const html = `
            <div class="modal-header">
                <div class="modal-title">${escapeHtml(r.title)}</div>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="recipe-view-body">
                <div class="recipe-view-section">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
                        <span class="item-badge">${escapeHtml(r.category)}</span>
                        <span class="item-badge">${icon('clock',12)} ${r.time} мин</span>
                    </div>
                </div>
                <div class="recipe-view-section">
                    <div class="recipe-view-label">${icon('package',14)} Ингредиенты</div>
                    <div class="recipe-view-ingredients">${ingHtml}</div>
                </div>
                <div class="recipe-view-section">
                    <div class="recipe-view-label">${icon('chef',14)} Приготовление</div>
                    <div class="recipe-view-steps">${stepsHtml}</div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Закрыть</button>
                <button class="btn btn-primary" onclick="famioAddMissingToShopping('${r.id}');closeModal()">${icon('shoppingCart',16)}<span>Добавить недостающее</span></button>
            </div>
        `;
        if (typeof openModal === 'function') openModal(html);
    };

    // Добавление недостающих ингредиентов в покупки
    window.famioAddMissingToShopping = async function (recipeId) {
        const r = RECIPES_DB.find(x => x.id === recipeId);
        if (!r) return;
        const data = getData();
        if (!data) return;
        const products = data.products || [];
        const missing = r.ingredients.filter(ing => !matchIngredient(ing, products));
        if (!missing.length) {
            toast('Все ингредиенты уже есть!', 'success');
            return;
        }
        if (!data.shopping_list) data.shopping_list = [];
        let added = 0;
        missing.forEach(ing => {
            const name = ing.charAt(0).toUpperCase() + ing.slice(1);
            const exists = data.shopping_list.some(i =>
                !i.is_bought && normalize(i.name) === normalize(ing)
            );
            if (!exists) {
                data.shopping_list.push({ id: uid(), name, is_bought: false });
                added++;
            }
        });
        rerender();
        await triggerSave();
        toast(added > 0 ? `Добавлено в покупки: ${added}` : 'Уже в списке покупок', 'success');
    };

    // ============================================================
    // 3. ИИ-ШЕФ
    // ============================================================
    const AI_KEY_LS = 'famio_ai_api_key';
    const AI_MODEL = 'meta-llama/llama-3.3-70b-instruct:free';
    const AI_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

    function getAiKey() {
        try { return localStorage.getItem(AI_KEY_LS) || ''; } catch (e) { return ''; }
    }
    function setAiKey(k) {
        try { if (k) localStorage.setItem(AI_KEY_LS, k); else localStorage.removeItem(AI_KEY_LS); } catch (e) {}
    }

    // Расширяем модалку профиля — добавляем поле API-ключа
    function installProfileHook() {
        const originalOpen = window.openProfileModal;
        if (!originalOpen) return;
        window.openProfileModal = function () {
            originalOpen();
            // Ищем место, куда вставить поле API-ключа — перед блоком family-info
            setTimeout(() => {
                const modal = $('modalSheet');
                if (!modal) return;
                if (modal.querySelector('.api-key-field')) return;
                const familyInfo = modal.querySelector('.profile-family-info');
                const key = getAiKey();

                const block = document.createElement('div');
                block.className = 'api-key-field';
                block.innerHTML = `
                    <label>${icon('key',14)} API-ключ ИИ-Шефа (необязательно)</label>
                    <input class="input" id="aiKeyInput" type="password" placeholder="sk-or-v1-..." value="${escapeHtml(key)}" autocomplete="off">
                    <div class="api-key-hint">
                        Для «ИИ-Шефа». Получить бесплатно:
                        <a href="https://openrouter.ai/keys" target="_blank">openrouter.ai/keys</a>.
                        Хранится только на этом устройстве.
                    </div>
                `;
                if (familyInfo && familyInfo.parentNode) {
                    familyInfo.parentNode.insertBefore(block, familyInfo);
                } else {
                    modal.appendChild(block);
                }

                const input = $('aiKeyInput');
                if (input) {
                    input.addEventListener('change', () => setAiKey(input.value.trim()));
                    input.addEventListener('blur', () => setAiKey(input.value.trim()));
                }
            }, 30);
        };
    }

    // Карточка ИИ-Шефа на вкладке Рецепты
    function renderAiChefCard() {
        const area = $('contentArea');
        if (!area) return;
        const state = getState();
        if (!state || state.currentTab !== 'recipes') return;
        if (area.querySelector('.ai-chef-card')) return;

        // Вставляем в начало contentArea (после subtabs, если есть)
        const card = document.createElement('div');
        card.className = 'ai-chef-card';
        card.innerHTML = `
            <div class="ai-chef-title">${icon('sparkles',20)}<span>ИИ-Шеф famio</span></div>
            <div class="ai-chef-sub">Спросите рецепт — учтём ваши запасы и дизлайки</div>
            <div class="ai-chef-input-row">
                <textarea id="aiChefQuery" rows="2" placeholder="Например: как приготовить тонкие блины на молоке..."></textarea>
                <button class="btn btn-primary" id="aiChefBtn" onclick="famioAskAiChef()">
                    ${icon('sparkles',16)}<span>Найти рецепт</span>
                </button>
            </div>
            <div class="ai-chef-status" id="aiChefStatus"></div>
            <div id="aiChefResultWrap"></div>
        `;

        const subtabs = area.querySelector('.subtabs');
        if (subtabs && subtabs.nextSibling) {
            area.insertBefore(card, subtabs.nextSibling);
        } else if (subtabs) {
            area.appendChild(card);
        } else {
            area.insertBefore(card, area.firstChild);
        }
    }

    window.famioAskAiChef = async function () {
        const query = ($('aiChefQuery')?.value || '').trim();
        if (!query) {
            showAiStatus('Введите запрос', 'error');
            return;
        }
        const apiKey = getAiKey();
        if (!apiKey) {
            showAiStatus('Добавьте API-ключ в Настройках (⚙️)', 'error');
            return;
        }

        const data = getData() || {};
        const products = (data.products || []).map(p => p.name).filter(Boolean);
        const dislikes = getAllDislikes();

        const systemPrompt = `Ты — уютный кулинарный ассистент famio. Отвечай по-русски, кратко и по делу.
Дай рецепт: название, ингредиенты (списком), время готовки и пошаговое приготовление (нумерованным списком).
${products.length ? 'Продукты, которые УЖЕ есть дома: ' + products.join(', ') + '. Постарайся предложить блюдо, где они пригодятся.' : ''}
${dislikes.length ? 'СТРОГО НЕ ИСПОЛЬЗУЙ следующие продукты (у семьи аллергия/нелюбовь): ' + dislikes.join(', ') + '.' : ''}
Не используй markdown-символы (**, *, #, -) — только чистый текст.`;

        const btn = $('aiChefBtn');
        const wrap = $('aiChefResultWrap');
        if (btn) { btn.disabled = true; }
        showAiStatus('<span class="ai-chef-spinner"></span>ИИ-Шеф готовит ответ...', 'info');
        if (wrap) wrap.innerHTML = '';

        try {
            const res = await fetch(AI_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + apiKey,
                    'HTTP-Referer': 'https://famio.app',
                    'X-Title': 'famio',
                },
                body: JSON.stringify({
                    model: AI_MODEL,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: query },
                    ],
                    temperature: 0.7,
                    max_tokens: 1200,
                }),
            });
            if (!res.ok) {
                const err = await res.text();
                throw new Error('HTTP ' + res.status + ': ' + err.slice(0, 200));
            }
            const json = await res.json();
            const text = json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
            if (!text) throw new Error('Пустой ответ');

            showAiStatus('', '');
            if (wrap) {
                wrap.innerHTML = `
                    <div class="ai-chef-result">${escapeHtml(text)}</div>
                    <div class="ai-chef-result-actions">
                        <button class="btn btn-secondary" onclick="famioSaveAiRecipe(${JSON.stringify(escapeHtml(text)).replace(/"/g, '&quot;')}, ${JSON.stringify(escapeHtml(query)).replace(/"/g, '&quot;')})">
                            ${icon('save',14)}<span>В книгу рецептов</span>
                        </button>
                        <button class="btn btn-ghost" onclick="document.getElementById('aiChefResultWrap').innerHTML=''">
                            ${icon('close',14)}<span>Скрыть</span>
                        </button>
                    </div>
                `;
            }
        } catch (err) {
            console.error('AI Chef error:', err);
            showAiStatus('Ошибка: ' + (err.message || 'не удалось получить рецепт'), 'error');
        } finally {
            if (btn) { btn.disabled = false; }
        }
    };

    function showAiStatus(html, type) {
        const el = $('aiChefStatus');
        if (!el) return;
        el.className = 'ai-chef-status' + (type ? ' ' + type : '');
        el.innerHTML = html || '';
    }

    window.famioSaveAiRecipe = async function (text, query) {
        const data = getData();
        if (!data) return;
        if (!data.recipes) data.recipes = [];
        // Пытаемся выделить название из первой строки
        const firstLine = (text || '').split('\n').map(s => s.trim()).find(Boolean) || ('Рецепт: ' + (query || 'ИИ-Шеф'));
        const title = firstLine.length > 60 ? firstLine.slice(0, 60) + '…' : firstLine;
        data.recipes.push({
            id: uid(),
            title: title,
            ingredients: '',
            instructions: text,
        });
        rerender();
        await triggerSave();
        toast('Сохранено в книгу рецептов', 'success');
    };

    // Кнопка быстрого вызова ИИ на Главной
    function renderAiQuickButton() {
        const area = $('contentArea');
        if (!area) return;
        const state = getState();
        if (!state || state.currentTab !== 'home') return;
        if (area.querySelector('.ai-quick-btn')) return;

        const btn = document.createElement('button');
        btn.className = 'ai-quick-btn';
        btn.innerHTML = `
            <div class="ai-quick-btn-icon">${icon('sparkles',20)}</div>
            <div class="ai-quick-btn-text">
                <div>Спросить ИИ-Шефа</div>
                <div class="ai-quick-btn-sub">Рецепт под вашу семью</div>
            </div>
            ${icon('arrowRight',18)}
        `;
        btn.onclick = () => {
            if (typeof switchMainTab === 'function') switchMainTab('recipes');
            setTimeout(() => {
                const card = document.querySelector('.ai-chef-card');
                if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const q = $('aiChefQuery');
                if (q) q.focus();
            }, 100);
        };

        // Вставляем в конец contentArea (после блоков)
        area.appendChild(btn);
    }

    // ============================================================
    // МУТАЦИИ И ЖИЗНЕННЫЙ ЦИКЛ
    // ============================================================
    function afterRender() {
        renderSmartSuggestions();
        renderAiChefCard();
        renderAiQuickButton();
    }

    // Перехватываем renderCurrentTab, чтобы после отрисовки добавить наши блоки
    function installRenderHook() {
        if (typeof window.renderCurrentTab !== 'function') return;
        const original = window.renderCurrentTab;
        window.renderCurrentTab = function () {
            original();
            setTimeout(afterRender, 0);
        };
    }

    // MutationObserver как страховка (на случай динамических изменений)
    function setupObserver() {
        let scheduled = false;
        const obs = new MutationObserver(() => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                afterRender();
            });
        });
        obs.observe(document.body, { childList: true, subtree: true });
    }

    // ============================================================
    // ИНИЦИАЛИЗАЦИЯ
    // ============================================================
    window.initAddons = function () {
        injectStyles();
        installPrefsHooks();
        installProfileHook();
        installRenderHook();
        setupObserver();
        setTimeout(afterRender, 100);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(window.initAddons, 50));
    } else {
        setTimeout(window.initAddons, 50);
    }
})();
