(function () {
    'use strict';
    var AI_URL = 'https://functions.' + 'yandexcloud.net' + '/d4eojlagviqs4h5133mu';

    function uid() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    function addDaysStr(days) {
        var d = new Date();
        d.setDate(d.getDate() + (parseInt(days, 10) || 7));
        return d.toISOString().slice(0, 10);
    }

    async function callAI(system, user) {
        var res = await fetch(AI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify({
                model: 'aliceai-llm',
                messages: [
                    { role: 'system', content: system },
                    { role: 'user', content: user }
                ],
                temperature: 0.6,
                max_tokens: 1200
            })
        });
        var j = await res.json();
        return j.choices[0].message.content;
    }
    window.famioRescueExpiring = async function () {
        var prods = (window.state && window.state.data && window.state.data.products) || [];
        var today = new Date(); today.setHours(0, 0, 0, 0);
        var soon = prods.filter(function (p) {
            if (!p.expiry_date) return false;
            var diff = Math.round((new Date(p.expiry_date + 'T00:00:00') - today) / 86400000);
            return diff <= 3;
        }).map(function (p) { return p.name; });

        var q = document.getElementById('aiChefQuery');
        if (!q) return;
        q.value = soon.length
            ? 'Срочно спаси продукты, у которых истекает срок годности: ' + soon.join(', ') + '. Придумай 2 простых блюда!'
            : 'Придумай 2 быстрых ужина из того, что есть дома.';
        if (typeof window.famioAskAiChef === 'function') window.famioAskAiChef();
    };

    window.famioWeeklyMenu = function () {
        var q = document.getElementById('aiChefQuery');
        if (!q) return;
        q.value = 'Составь сбалансированное меню на неделю (Завтрак, Обед, Ужин на 7 дней) с учётом наших запасов и предпочтений.';
        if (typeof window.famioAskAiChef === 'function') window.famioAskAiChef();
    };
    window.famioOpenImport = function () {
        if (typeof window.openModal !== 'function') return;
        window.openModal(
           '<div class="modal-header"><div class="modal-title">Импорт из доставки / чека</div>' +

            '<button class="modal-close" onclick="closeModal()">✕</button></div>' +
            '<div class="field"><label>Вставьте текст заказа или список продуктов</label>' +
            '<textarea class="input" id="v2ImpTxt" rows="5" placeholder="Молоко 1л, Куриное филе 500г, Сыр..."></textarea></div>' +
            '<div class="modal-actions"><button class="btn btn-secondary" onclick="closeModal()">Отмена</button>' +
            '<button class="btn btn-primary" id="v2ImpBtn" onclick="famioRunImport()">Распознать ИИ</button></div>'
        );
    };
    window.famioRunImport = async function () {
        var txt = (document.getElementById('v2ImpTxt') || {}).value || '';
        var btn = document.getElementById('v2ImpBtn');
        if (!txt.trim() || !btn) return;
        btn.disabled = true; btn.textContent = 'ИИ разбирает...';
        try {
            var sys = 'Извлеки продукты из текста. Верни ТОЛЬКО JSON-массив: [{"name":"Молоко","days":5}]. Без текста и кавычек.';
            var ans = await callAI(sys, txt);
            var m = ans.match(/\[[\s\S]*\]/);
            var items = JSON.parse(m ? m[0] : ans);
            if (!window.state.data.products) window.state.data.products = [];
            items.forEach(function (it) {
                if (it && it.name) window.state.data.products.push({ id: uid(), name: String(it.name), expiry_date: addDaysStr(it.days || 7) });
            });
            if (typeof window.closeModal === 'function') window.closeModal();
            if (typeof window.renderCurrentTab === 'function') window.renderCurrentTab();
            if (typeof window.saveData === 'function') await window.saveData();
            if (typeof window.showToast === 'function') window.showToast('Добавлено: ' + items.length, 'success');
        } catch (e) { btn.disabled = false; btn.textContent = 'Распознать ИИ'; alert('Не удалось распознать'); }
    };
        function svg(d) {
        return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:5px">' + d + '</svg>';
    }
    
    var v2Room = 'general';
    var v2OrigFetch = window.fetch;
    window.fetch = function (url, opts) {
        if (typeof url === 'string' && url.indexOf('d4ede2drahq9o50ks764') !== -1 && opts && opts.body) {
            try {
                var p = JSON.parse(opts.body);
                if (p.familyId && v2Room !== 'general') {
                    var me = (window.state && window.state.userName || '').toLowerCase();
                    var pair = [me, v2Room.toLowerCase()].sort().join('_');
                    p.familyId = p.familyId + '_dm_' + pair;
                    opts = Object.assign({}, opts, { body: JSON.stringify(p) });
                }
            } catch (e) {}
        }
        return v2OrigFetch.apply(this, arguments);
    };

        window.v2SetRoom = function (r) {
        v2Room = r;
        var bar = document.getElementById('v2RoomBar');
        if (bar) bar.remove();
        var wrap = document.getElementById('chatMessages');
        if (wrap) wrap.innerHTML = '<div class="features-empty" style="margin:auto">Загрузка...</div>';
        if (typeof window.famioChatPull === 'function') window.famioChatPull();
    };

    window.v2SmartAction = async function (mode, encoded) {
        var txt = decodeURIComponent(encoded);
        if (window.showToast) window.showToast('Обработка...', 'info');
        try {
            var sys = mode === 's'
                ? 'Выпиши только названия продуктов через запятую без цифр.'
                : 'Верни JSON {"title":"Событие","date":"YYYY-MM-DD"}. Сегодня ' + new Date().toISOString().slice(0, 10);
            var out = await callAI(sys, txt);
            if (mode === 's') {
                var arr = window.state.data.shopping_list || (window.state.data.shopping_list = []);
                out.split(',').forEach(function (x) { if (x.trim()) arr.push({ id: uid(), name: x.trim(), is_bought: false }); });
            } else {
                var obj = JSON.parse((out.match(/\{[\s\S]*\}/) || [out])[0]);
                var evs = window.state.data.family_events || (window.state.data.family_events = []);
                evs.push({ id: uid(), type: 'event', title: obj.title || txt.slice(0, 30), date: obj.date || addDaysStr(1), votes: {} });
            }
            if (window.saveData) await window.saveData();
            if (window.showToast) window.showToast('Готово', 'success');
        } catch (e) { if (window.showToast) window.showToast('Ошибка', 'error'); }
    };
    function mountChatExtras() {
                var box = document.querySelector('.chat-container');
        var mems = (window.state && window.state.data && window.state.data.family_members) || [];
        var me = (window.state && window.state.userName) || '';
        var list = ['general'].concat(mems.map(function (m) { return m.name; }).filter(function (n) { return n && n.toLowerCase() !== me.toLowerCase(); }));
        if (box && list.length > 1 && !document.getElementById('v2RoomBar')) {

            var bar = document.createElement('div');
            bar.id = 'v2RoomBar';
            bar.style.cssText = 'display:flex;gap:6px;padding:8px 10px;border-bottom:1px solid var(--border);overflow-x:auto;';
            bar.innerHTML = list.map(function (r) {
                var cls = 'home-pill' + (r === v2Room ? ' active' : '');
                return '<button class="' + cls + '" style="padding:5px 11px;font-size:12px" onclick="v2SetRoom(\'' + r + '\')">' + (r === 'general' ? 'Общий' : r) + '</button>';
            }).join('');
            box.insertAdjacentElement('afterbegin', bar);
        }
        document.querySelectorAll('#chatMessages .chat-bubble').forEach(function (b) {
            if (b.dataset.v2c) return;
            b.dataset.v2c = '1';
            var t = b.textContent || '';
            var enc = encodeURIComponent(t);
            if (/купи|молоко|хлеб|яйца|сыр|масло|список/i.test(t)) b.insertAdjacentHTML('beforeend', '<div><button class="mini-btn" style="font-size:10px;padding:3px 7px;margin-top:5px" onclick="v2SmartAction(\'s\',\'' + enc + '\')">+ В покупки</button></div>');
            else if (/театр|кино|пойд|завтра|воскрес|суббот|врач|встреч/i.test(t)) b.insertAdjacentHTML('beforeend', '<div><button class="mini-btn" style="font-size:10px;padding:3px 7px;margin-top:5px" onclick="v2SmartAction(\'e\',\'' + enc + '\')">+ В Афишу</button></div>');
        });
    }
    setInterval(mountChatExtras, 500);

         function mountV2() {
        var sub = document.querySelector('.ai-chef-sub');
        if (!sub || document.getElementById('v2Bar')) return;
        var bar = document.createElement('div');
        bar.id = 'v2Bar';
        bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;';
        var s = 'flex:1;min-width:110px;padding:8px 10px;font-size:12px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;';
        var iClock = svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>');
        var iCal = svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>');
        var iBox = svg('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>');
        bar.innerHTML =
            '<button class="btn btn-secondary" style="' + s + '" onclick="famioRescueExpiring()">' + iClock + 'Спасти продукты</button>' +
            '<button class="btn btn-secondary" style="' + s + '" onclick="famioWeeklyMenu()">' + iCal + 'Меню на неделю</button>' +
            '<button class="btn btn-secondary" style="' + s + '" onclick="famioOpenImport()">' + iBox + 'Из доставки</button>';
        sub.insertAdjacentElement('afterend', bar);
    }

    function fixAutoLogin() {
        var box = document.querySelector('#setupScreen .info-box, #setupScreen .hint, #setupScreen [class*="hint"]');
        if (box && box.textContent.indexOf('GitHub') !== -1) {
            box.textContent = 'Код семьи — быстрая синхронизация для всех участников.';
        }
        if (window.state && window.state.gistId && window.state.userName) {
            var scr = document.getElementById('setupScreen');
            if (scr && scr.classList.contains('active') && typeof window.enterMain === 'function') {
                if (typeof window.pullRemote === 'function') window.pullRemote(true);
                window.enterMain();
            }
        }
    }

        document.addEventListener('click', function () { setTimeout(mountV2, 50); });
    setTimeout(mountV2, 400);

    setTimeout(fixAutoLogin, 150);
    setTimeout(fixAutoLogin, 500);
})();
