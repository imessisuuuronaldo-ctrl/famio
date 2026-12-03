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
