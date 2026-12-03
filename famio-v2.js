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
    var CHAT_V2_URL = 'https://functions.' + 'yandexcloud.net' + '/d4eojlagviqs4h5133mu'.replace('d4eojlagviqs4h5133mu', 'd4ede2drahq9o50ks764');
    var v2ChatRoom = 'general';
    var v2ReplyQuote = '';
    var v2Unread = 0;
    var v2LastSeenId = localStorage.getItem('famio_last_msg') || '';
var v2Cache = {};

    function getRoomId() {
        var gid = window.state && window.state.gistId;
        var me = (window.state && window.state.userName) || '';
        if (!gid) return '';
        if (v2ChatRoom === 'general') return gid;
        var pair = [me.toLowerCase(), v2ChatRoom.toLowerCase()].sort().join('_');
        return gid + '_dm_' + pair;
    }

    async function chatPostV2(payload) {
        var res = await fetch(CHAT_V2_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify(payload)
        });
        var j = JSON.parse(await res.text());
        return (j.body && typeof j.body === 'string') ? JSON.parse(j.body) : j;
    }
    window.v2SetReply = function (author, text) {
        v2ReplyQuote = author + ': ' + text.slice(0, 60);
        var bar = document.getElementById('v2ReplyBar');
        if (bar) {
            bar.style.display = 'flex';
            bar.querySelector('span').textContent = 'Ответ: ' + v2ReplyQuote;
        }
        var inp = document.getElementById('chatInput');
        if (inp) inp.focus();
    };

    window.v2AiFromChat = async function (type, text) {
        if (typeof window.showToast === 'function') window.showToast('ИИ обрабатывает...', 'info');
        try {
            if (type === 'shop') {
                var ans = await callAI('Извлеки названия товаров для покупки через запятую. Только слова.', text);
                if (!window.state.data.shopping_list) window.state.data.shopping_list = [];
                ans.split(',').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (name) {
                    window.state.data.shopping_list.push({ id: uid(), name: name, is_bought: false });
                });
                if (typeof window.saveData === 'function') await window.saveData();
                if (typeof window.showToast === 'function') window.showToast('Добавлено в покупки', 'success');
            } else {
                var raw = await callAI('Верни ТОЛЬКО JSON: {"title":"Название","date":"YYYY-MM-DD"}', 'Сегодня ' + new Date().toISOString().slice(0, 10) + '. Текст: ' + text);
                var ev = JSON.parse((raw.match(/\{[\s\S]*\}/) || [raw])[0]);
                if (!window.state.data.family_events) window.state.data.family_events = [];
                window.state.data.family_events.push({ id: uid(), type: 'event', title: ev.title || text.slice(0, 30), date: ev.date || addDaysStr(1), votes: {} });
                if (typeof window.saveData === 'function') await window.saveData();
                if (typeof window.showToast === 'function') window.showToast('Добавлено в Афишу', 'success');
            }
        } catch (e) { if (typeof window.showToast === 'function') window.showToast('Не удалось распознать', 'error'); }
    };
    window.v2SwitchRoom = function (room) {
     v2ChatRoom = room;
     var rbar = document.getElementById('v2Rooms');
     if (rbar) rbar.remove();
     v2PullRoom(true);
 };


    window.famioChatSend = function () {
        var inp = document.getElementById('chatInput');
        var me = (window.state && window.state.userName) || '';
        var roomId = getRoomId();
        var text = (inp && inp.value || '').trim();
        if (!text || !me || !roomId) return;
        var msg = { id: uid(), author: me, text: text, createdAt: new Date().toISOString() };
        if (v2ReplyQuote) { msg.quote = v2ReplyQuote; v2ReplyQuote = ''; }
        var bar = document.getElementById('v2ReplyBar');
        if (bar) bar.style.display = 'none';
        inp.value = '';
        chatPostV2({ action: 'send', familyId: roomId, message: msg }).then(function () { v2PullRoom(true); });
    };
    function v2RenderMessages(list, forceScroll) {
        var wrap = document.getElementById('v2ChatList');
        if (!wrap) return;
        var me = (window.state && window.state.userName) || '';
        wrap.innerHTML = list.slice(-80).map(function (m) {
            var mine = m.author === me;
            var ini = (m.author || '?').charAt(0).toUpperCase();
            var t = new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            var q = m.quote ? '<div class="chat-quote">' + m.quote.replace(/</g, '&lt;') + '</div>' : '';
            var txt = (m.text || '').replace(/</g, '&lt;');
            var safe = txt.replace(/'/g, "\\'");
            var isShop = /купи|молоко|хлеб|яйца|сыр|масло|список/i.test(txt);
            var isEv = /театр|кино|пойд|завтра|воскрес|суббот|врач|встреч/i.test(txt);
            var aiBtn = isShop ? '<button class="mini-btn" style="font-size:10px;padding:3px 7px;margin-top:5px" onclick="v2AiFromChat(\'shop\',\'' + safe + '\')">+ В покупки</button>' :
                        (isEv ? '<button class="mini-btn" style="font-size:10px;padding:3px 7px;margin-top:5px" onclick="v2AiFromChat(\'ev\',\'' + safe + '\')">+ В Афишу</button>' : '');
            var av = !mine ? '<div style="width:26px;height:26px;border-radius:50%;background:var(--primary);color:var(--bg);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0">' + ini + '</div>' : '';
            return '<div style="display:flex;gap:8px;align-items:flex-end;' + (mine ? 'justify-content:flex-end' : '') + '">' + av +
                '<div class="chat-bubble ' + (mine ? 'mine' : 'other') + '" style="margin:0">' +
                (!mine ? '<div class="chat-author">' + m.author + '</div>' : '') + q + '<div>' + txt + '</div>' + aiBtn +
                '<div class="chat-time" style="display:flex;justify-content:space-between;gap:8px">' +
                '<span style="cursor:pointer;opacity:.7" onclick="v2SetReply(\'' + m.author + '\',\'' + safe + '\')">Ответить</span><span>' + t + '</span></div></div></div>';
        }).join('') || '<div class="features-empty" style="margin:auto">Напишите первое сообщение</div>';
        if (forceScroll) wrap.scrollTop = wrap.scrollHeight;
    }
    async function v2PullRoom(force) {
         async function v2PullRoom(force) {
     var rid = getRoomId();
     if (!rid) return;
     if (v2Cache[rid] && document.getElementById('v2ChatList')) v2RenderMessages(v2Cache[rid], force);
     try {
         var res = await chatPostV2({ action: 'list', familyId: rid });
         var list = (res && res.messages) || [];
         v2Cache[rid] = list;

        var rid = getRoomId();
        if (!rid) return;
        try {
            var res = await chatPostV2({ action: 'list', familyId: rid });
            var list = (res && res.messages) || [];
            if (document.getElementById('v2ChatList')) {
                v2RenderMessages(list, force);
                if (list.length && v2ChatRoom === 'general') {
                    v2LastSeenId = list[list.length - 1].id;
                    localStorage.setItem('famio_last_msg', v2LastSeenId);
                    v2Unread = 0;
                }
            } else if (list.length && v2ChatRoom === 'general' && list[list.length - 1].id !== v2LastSeenId) {
                v2Unread = 1;
            }
            var box = document.querySelector('.chat-container');
            if (box && !document.getElementById('v2Rooms')) {
                var mems = (window.state && window.state.data && window.state.data.family_members) || [];
                var me = (window.state && window.state.userName) || '';
                var pills = ['general'].concat(mems.map(function (m) { return m.name; }).filter(function (n) { return n && n.toLowerCase() !== me.toLowerCase(); }));
                var rbar = document.createElement('div'); rbar.id = 'v2Rooms';
                rbar.style.cssText = 'display:flex;gap:6px;padding:8px 10px;border-bottom:1px solid var(--border);overflow-x:auto;';
                rbar.innerHTML = pills.map(function (r) {
                    var act = r === v2ChatRoom;
                    return '<button class="home-pill' + (act ? ' active' : '') + '" style="padding:5px 11px;font-size:12px" onclick="v2SwitchRoom(\'' + r + '\')">' + (r === 'general' ? 'Общий' : r) + '</button>';
                }).join('');
                box.insertAdjacentElement('afterbegin', rbar);
                var rep = document.createElement('div'); rep.id = 'v2ReplyBar';
                rep.style.cssText = 'display:none;justify-content:space-between;align-items:center;padding:6px 12px;background:var(--primary-light);font-size:12px;color:var(--primary);';
                rep.innerHTML = '<span></span><button class="mini-btn" onclick="v2ReplyQuote=\'\';this.parentNode.style.display=\'none\'">✕</button>';
                document.querySelector('.chat-input-area').insertAdjacentElement('beforebegin', rep);
            }
            var chatPill = document.querySelector('.home-pill[onclick*="chat"]');
            if (chatPill && v2Unread && !chatPill.querySelector('.pill-badge')) chatPill.innerHTML += '<span class="pill-badge">•</span>';
        } catch (e) {}
    }
    setInterval(function () { if (!document.hidden) v2PullRoom(false); }, 1800);
        function applyChatV2() {
        var oldWrap = document.getElementById('chatMessages');
        if (oldWrap) { oldWrap.id = 'v2ChatList'; v2PullRoom(true); }
        var inp = document.getElementById('chatInput');
        if (inp && !inp.dataset.v2) {
            inp.dataset.v2 = '1';
            inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); window.famioChatSend(); } };
            var sendBtn = inp.parentNode.querySelector('.chat-btn:last-child');
            if (sendBtn) sendBtn.onclick = function (e) { e.preventDefault(); window.famioChatSend(); };
        }
    }

         setInterval(function () {
        if (window.renderCurrentTab && !window.renderCurrentTab.__noChatWipe) {
            var orig = window.renderCurrentTab;
            window.renderCurrentTab = function () {
                if (window.state && window.state.currentTab === 'shopping' && document.getElementById('v2ChatList')) {
                    return;
                }
                orig.apply(this, arguments);
                applyChatV2();
            };
            window.renderCurrentTab.__noChatWipe = true;
        }
        if (!document.getElementById('v2ChatList')) applyChatV2();
    }, 100);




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

    setInterval(mountV2, 600);
    setTimeout(fixAutoLogin, 150);
    setTimeout(fixAutoLogin, 500);
})();
