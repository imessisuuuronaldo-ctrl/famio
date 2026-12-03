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
