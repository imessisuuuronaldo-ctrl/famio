/* ============================================================
   famio — темы (4 шт.)
   data-theme="choco-home" | "warm-home" | "wine" | "cyber-blue"
   ============================================================ */

/* ---------- CHOCO HOME (по умолчанию) ---------- */
:root, body[data-theme="choco-home"] {
    --bg: #1D1815;
    --card: #29221E;
    --card-soft: #332B26;
    --primary: #657451;
    --primary-dark: #4F5B3E;
    --primary-light: #3D3A28;
    --accent: #A8B18E;
    --text: #EFE6D8;
    --text-secondary: #B8A896;
    --text-muted: #8A7866;
    --border: #4A3E36;
    --success: #A8B18E;
    --success-light: #3A3F2C;
    --warning: #D4A85A;
    --warning-light: #3A2E1C;
    --danger: #D17A6A;
    --danger-light: #3A221E;
    --shadow: 0 4px 18px rgba(0,0,0,0.35);
    --shadow-lg: 0 12px 32px rgba(0,0,0,0.55);
    --radius: 20px;
    --radius-sm: 14px;
    --header-bg: #1A1512;
    --nav-bg: #221C18;
    --modal-bg: #221C18;
    --card-gradient: linear-gradient(135deg, #2E2823 0%, #29221E 100%);
    --watercolor: radial-gradient(circle at 15% 10%, rgba(168,177,142,.12), transparent 55%),
                  radial-gradient(circle at 90% 90%, rgba(101,116,81,.10), transparent 60%);
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* ---------- WARM HOME ---------- */
body[data-theme="warm-home"] {
    --bg: #F5F0E6;
    --card: #E6D8C4;
    --card-soft: #EFE6D6;
    --primary: #657451;
    --primary-dark: #4F5B3E;
    --primary-light: #D8DCC8;
    --accent: #A8B18E;
    --text: #795B45;
    --text-secondary: #8F7259;
    --text-muted: #A89180;
    --border: #D6C9B3;
    --success: #7A8C5A;
    --success-light: #DDE3CD;
    --warning: #C8954A;
    --warning-light: #F4E2C2;
    --danger: #B85B4A;
    --danger-light: #F0D4CE;
    --shadow: 0 4px 18px rgba(121,91,69,.10);
    --shadow-lg: 0 12px 32px rgba(121,91,69,.18);
    --radius: 20px;
    --radius-sm: 14px;
    --header-bg: #F5F0E6;
    --nav-bg: #EFE6D6;
    --modal-bg: #FBF7EE;
    --card-gradient: linear-gradient(135deg, #EFE6D6 0%, #E6D8C4 100%);
    --watercolor: radial-gradient(circle at 20% 10%, rgba(168,177,142,.28), transparent 55%),
                  radial-gradient(circle at 90% 90%, rgba(101,116,81,.15), transparent 60%);
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* ---------- WINE ---------- */
body[data-theme="wine"] {
    --bg: #140B0E;
    --card: #221218;
    --card-soft: #2A1620;
    --primary: #FF4D79;
    --primary-dark: #B82952;
    --primary-light: #3A1A28;
    --accent: #B82952;
    --text: #F7EBF0;
    --text-secondary: #C9A8B8;
    --text-muted: #8E6878;
    --border: #3A1D28;
    --success: #66D49A;
    --success-light: #163526;
    --warning: #F0B85A;
    --warning-light: #3A2A12;
    --danger: #FF6B8A;
    --danger-light: #3A121E;
    --shadow: 0 4px 18px rgba(0,0,0,0.6), 0 0 0 1px rgba(184,41,82,0.18);
    --shadow-lg: 0 12px 32px rgba(0,0,0,0.8), 0 0 24px rgba(255,77,121,0.20);
    --radius: 20px;
    --radius-sm: 14px;
    --header-bg: #1A0F14;
    --nav-bg: #1E1218;
    --modal-bg: #1E1218;
    --card-gradient: linear-gradient(135deg, #2A1620 0%, #221218 100%);
    --watercolor: radial-gradient(circle at 20% 10%, rgba(184,41,82,.30), transparent 55%),
                  radial-gradient(circle at 90% 90%, rgba(255,77,121,.18), transparent 60%);
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* ---------- CYBER BLUE ---------- */
body[data-theme="cyber-blue"] {
    --bg: #09111E;
    --card: #111E33;
    --card-soft: #16263F;
    --primary: #00D8FF;
    --primary-dark: #0090B8;
    --primary-light: #103650;
    --accent: #00D8FF;
    --text: #E6F4FF;
    --text-secondary: #A8C6E0;
    --text-muted: #6B87A8;
    --border: #1B2D4A;
    --success: #4DFFB0;
    --success-light: #0F3328;
    --warning: #FFC94D;
    --warning-light: #33280F;
    --danger: #FF5A7A;
    --danger-light: #33101A;
    --shadow: 0 4px 18px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,216,255,0.15);
    --shadow-lg: 0 12px 32px rgba(0,0,0,0.85), 0 0 28px rgba(0,216,255,0.20);
    --radius: 20px;
    --radius-sm: 14px;
    --header-bg: #0C1828;
    --nav-bg: #0E1A2C;
    --modal-bg: #0E1A2C;
    --card-gradient: linear-gradient(135deg, #16263F 0%, #111E33 100%);
    --watercolor: radial-gradient(circle at 20% 10%, rgba(0,216,255,.22), transparent 55%),
                  radial-gradient(circle at 90% 90%, rgba(0,144,184,.15), transparent 60%);
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* ============================================================
   БАЗА
   ============================================================ */
* { margin:0; padding:0; box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
html, body { height:100%; overflow:hidden; }
body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--text);
    display:flex; justify-content:center; width:100%;
    transition: background-color .3s ease, color .3s ease;
}
body::before {
    content:''; position:fixed; inset:0;
    background: var(--watercolor);
    pointer-events:none; z-index:0;
}
#app {
    width:100%; max-width:480px; height:100%; height:100dvh;
    display:flex; flex-direction:column; position:relative;
    background: var(--bg); overflow:hidden; z-index:1;
}

.screen { display:none; flex-direction:column; flex:1; height:100%; overflow:hidden; animation: fadeIn .25s ease; }
.screen.active { display:flex; }
@keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

.auth-container { flex:1; display:flex; flex-direction:column; justify-content:center; padding:24px 22px; overflow-y:auto; }
.logo-block { text-align:center; margin-bottom:26px; }
.logo-icon {
    width:74px; height:74px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    border-radius:22px; display:inline-flex; align-items:center; justify-content:center;
    font-size:38px; box-shadow: 0 8px 24px rgba(101,116,81,.35);
    margin-bottom:14px;
}
.logo-title {
    font-size:30px; font-weight:800; letter-spacing:-.5px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
}
.logo-subtitle { font-size:14px; color: var(--text-secondary); margin-top:4px; }

.card {
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius); box-shadow: var(--shadow);
    padding:20px; margin-bottom:16px; border: 1px solid var(--border);
}
.field { margin-bottom:14px; }
.field:last-child { margin-bottom:0; }
.field label {
    display:block; font-size:13px; font-weight:600; color: var(--text-secondary);
    margin-bottom:7px; padding-left:2px;
}
.input {
    width:100%; padding:15px 16px; font-size:16px;
    border:1.5px solid var(--border); border-radius: var(--radius-sm);
    background: var(--card-soft); color: var(--text);
    outline:none; transition: all .18s ease; font-family: inherit;
}
.input::placeholder { color: var(--text-muted); }
.input:focus {
    border-color: var(--primary);
    background: var(--bg);
    box-shadow: 0 0 0 4px rgba(101,116,81,.18);
}
.hint { font-size:12px; color: var(--text-muted); margin-top:6px; padding-left:2px; line-height:1.4; }
.hint a { color: var(--primary); text-decoration:none; font-weight:600; }

.btn {
    width:100%; padding:15px; font-size:15px; font-weight:700;
    border:none; border-radius: var(--radius-sm); cursor:pointer;
    transition: all .18s ease; font-family: inherit;
    display:flex; align-items:center; justify-content:center; gap:8px;
}
.btn:active { transform: scale(.97); }
.btn:disabled { opacity:.55; pointer-events:none; }
.btn-primary {
    background: linear-gradient(135deg, var(--primary), var(--primary-dark));
    color: var(--bg); box-shadow: 0 4px 16px rgba(101,116,81,.35);
}
body[data-theme="warm-home"] .btn-primary { color: #fff; }
body[data-theme="wine"] .btn-primary { color: #fff; box-shadow: 0 0 16px rgba(255,77,121,.40); }
body[data-theme="cyber-blue"] .btn-primary { color: var(--bg); box-shadow: 0 0 16px rgba(0,216,255,.40); }
.btn-secondary { background: var(--primary-light); color: var(--accent); }
body[data-theme="warm-home"] .btn-secondary { color: var(--primary-dark); }
.btn-ghost { background: transparent; color: var(--text-secondary); font-weight:600; }
.btn-small { padding:9px 14px; font-size:13px; width:auto; }
.btn-danger-ghost { background: var(--danger-light); color: var(--danger); }

.tabs {
    display:flex; background: var(--card-soft);
    border-radius: var(--radius-sm); padding:4px; margin-bottom:20px;
    border: 1px solid var(--border);
}
.tab {
    flex:1; padding:11px; text-align:center; font-size:15px; font-weight:600;
    color: var(--text-secondary); border-radius: 11px; cursor:pointer;
    transition: all .2s ease; border:none; background: transparent; font-family: inherit;
}
.tab.active { background: var(--card); color: var(--text); box-shadow: 0 2px 8px rgba(0,0,0,.15); }

.app-header {
    background: var(--header-bg);
    padding: calc(12px + env(safe-area-inset-top)) 16px 12px;
    display:flex; align-items:center; justify-content:space-between; gap:10px;
    box-shadow: 0 1px 8px rgba(0,0,0,.15);
    z-index:10; flex-shrink:0;
    border-bottom: 1px solid var(--border);
}
.header-brand { display:flex; align-items:center; gap:10px; min-width:0; flex:1; }
.header-logo-mark {
    display:inline-flex; align-items:center; justify-content:center;
    width:32px; height:32px; border-radius:10px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: var(--bg); flex-shrink:0;
    box-shadow: 0 4px 12px rgba(101,116,81,.30);
}
body[data-theme="warm-home"] .header-logo-mark { color: #fff; }
body[data-theme="wine"] .header-logo-mark { color: #fff; box-shadow: 0 0 14px rgba(255,77,121,.40); }
body[data-theme="cyber-blue"] .header-logo-mark { color: var(--bg); box-shadow: 0 0 14px rgba(0,216,255,.45); }
.header-brand-text { min-width:0; }
.header-logo-text {
    font-size:17px; font-weight:800; letter-spacing:-.4px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
    line-height:1.1;
}
.header-family-name {
    font-size:11px; color: var(--text-secondary);
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    margin-top:1px; font-weight: 600;
}
.header-right { display:flex; align-items:center; gap:8px; flex-shrink:0; }
.header-greeting {
    font-size:12px; color: var(--text-secondary);
    text-align:right; max-width: 160px;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    font-weight: 600;
}
.icon-btn {
    border:none; background: var(--card-soft); color: var(--text);
    font-size:16px; padding:8px 10px; border-radius:10px; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    transition: all .18s ease; min-width: 38px; min-height: 38px;
    border: 1px solid var(--border);
}
.icon-btn:active { transform: scale(.92); }

.content-area { flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch; padding:18px 16px 24px; }

.section-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; gap: 8px; }
.section-title { font-size:20px; font-weight:800; letter-spacing:-.3px; }

/* ---------- СВОДКИ ---------- */
.summary-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-bottom: 18px;
}
.summary-card {
    background: var(--card); background-image: var(--card-gradient);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 12px 6px;
    text-align: center;
    box-shadow: var(--shadow);
}
.summary-card.warn { border-color: var(--warning); box-shadow: 0 0 0 1px var(--warning), 0 4px 14px rgba(212,168,90,.20); }
.summary-card.accent { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary), 0 4px 14px rgba(101,116,81,.25); }
.summary-card.money { border-color: var(--success); box-shadow: 0 0 0 1px var(--success), 0 4px 14px rgba(122,140,90,.25); }
.summary-emoji { font-size:18px; margin-bottom:4px; }
.summary-value { font-size:20px; font-weight:800; letter-spacing:-.5px; line-height:1.1; color: var(--text); }
.summary-card.warn .summary-value { color: var(--warning); }
.summary-card.accent .summary-value { color: var(--primary); }
.summary-card.money .summary-value { color: var(--success); }
.summary-unit { font-size: 12px; margin-left: 1px; opacity: 0.75; }
.summary-label { font-size: 10px; color: var(--text-secondary); margin-top:3px; font-weight:600; line-height:1.3; }

/* ---------- ЧТО ПОКУШАТЬ ---------- */
.ready-meals-block {
    background: var(--card); background-image: var(--card-gradient);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    padding: 16px;
    margin-bottom: 18px;
}
.ready-meals-header {
    display: flex; justify-content: space-between; align-items: flex-start;
    gap: 10px; margin-bottom: 14px;
}
.ready-meals-title { font-size: 18px; font-weight: 800; letter-spacing: -0.3px; }
.ready-meals-sub { font-size: 12px; color: var(--text-secondary); margin-top: 3px; line-height: 1.4; }

.ready-meal-card {
    background: var(--card-soft);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 12px 14px;
    margin-bottom: 10px;
}
.ready-meal-card:last-child { margin-bottom: 0; }
.ready-meal-top { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom: 6px; }
.ready-meal-name { font-size: 15px; font-weight: 800; flex: 1; word-break: break-word; }
.ready-meal-portions {
    font-size: 16px; font-weight: 800; color: var(--primary);
    background: var(--primary-light); padding: 3px 10px; border-radius: 10px;
    display: flex; align-items: baseline; gap: 3px; flex-shrink: 0;
}
.ready-meal-portions span { font-size: 10px; font-weight: 600; opacity: 0.8; }
.ready-meal-meta {
    font-size: 12px; color: var(--text-secondary);
    display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: center;
    margin-bottom: 8px;
}
.ready-meal-comment {
    font-size: 12px; color: var(--text-secondary);
    background: var(--bg); padding: 6px 10px; border-radius: 8px;
    margin-bottom: 10px; line-height: 1.4;
}
.ready-meal-actions { display: flex; gap: 8px; }
.ready-meal-actions .btn { flex: 1; }

.empty-state-soft {
    background: transparent !important;
    box-shadow: none !important;
    border: 1px dashed var(--border) !important;
    padding: 28px 18px !important;
}

/* ---------- ПРОЧИЕ СПИСКИ ---------- */
.empty-state {
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius); box-shadow: var(--shadow);
    padding:40px 24px; text-align:center;
    border: 1px solid var(--border);
}
.empty-emoji { font-size:48px; margin-bottom:14px; }
.empty-title { font-size:16px; font-weight:700; margin-bottom:6px; }
.empty-text { font-size:13px; color: var(--text-secondary); line-height:1.5; }

.item-card {
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius-sm); box-shadow: var(--shadow);
    padding: 12px 14px; margin-bottom:10px;
    display:flex; align-items:center; gap:12px;
    border: 1px solid var(--border);
}
.item-emoji {
    font-size: 26px; width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    background: var(--card-soft); border-radius: 12px; flex-shrink: 0;
}
.item-main { flex:1; min-width:0; }
.item-title { font-size:15px; font-weight:700; margin-bottom:3px; word-break:break-word; }
.item-meta { font-size:12px; color: var(--text-secondary); display:flex; flex-wrap:wrap; gap:4px 10px; align-items:center; }
.item-badge {
    display:inline-block; font-size:11px; font-weight:700;
    padding:3px 8px; border-radius:7px;
    background: var(--primary-light); color: var(--accent);
}
body[data-theme="warm-home"] .item-badge { color: var(--primary-dark); }

.item-badge.loc-Холодильник { background: rgba(0,216,255,.14); color: #4FBED4; }
.item-badge.loc-Морозилка { background: rgba(77,255,176,.14); color: #4DBE8A; }
.item-badge.loc-Шкаф { background: rgba(255,201,77,.16); color: #D4A85A; }
.item-badge.loc-Стол { background: rgba(212,168,90,.16); color: #D4A85A; }
body[data-theme="warm-home"] .item-badge.loc-Холодильник { background:#DCE6E8; color:#4A6A75; }
body[data-theme="warm-home"] .item-badge.loc-Морозилка { background:#D8E5DC; color:#4A6F58; }
body[data-theme="warm-home"] .item-badge.loc-Шкаф,
body[data-theme="warm-home"] .item-badge.loc-Стол { background:#F0E2C4; color:#8A6B2E; }
body[data-theme="wine"] .item-badge.loc-Холодильник { background:#2A1620; color:#FF4D79; }
body[data-theme="wine"] .item-badge.loc-Морозилка { background:#1E2820; color:#66D49A; }
body[data-theme="wine"] .item-badge.loc-Шкаф,
body[data-theme="wine"] .item-badge.loc-Стол { background:#2E2418; color:#F0B85A; }

.item-badge.expiry-ok { background: var(--success-light); color: var(--success); }
.item-badge.expiry-soon { background: var(--warning-light); color: var(--warning); }
.item-badge.expiry-expired { background: var(--danger-light); color: var(--danger); }

.item-actions { display:flex; gap:6px; flex-shrink:0; }
.mini-btn {
    width:34px; height:34px; border-radius:10px; border: 1px solid var(--border);
    background: var(--card-soft); color: var(--text-secondary);
    font-size:16px; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    transition: all .15s ease;
}
.mini-btn:active { transform: scale(.9); }
.mini-btn.danger { background: var(--danger-light); color: var(--danger); }

/* ---------- МОДАЛКИ ---------- */
.modal-overlay {
    position:fixed; inset:0; background: rgba(0,0,0,.55);
    display:none; align-items:flex-end; justify-content:center;
    z-index:1000; animation: fadeIn .2s ease;
    backdrop-filter: blur(4px);
}
.modal-overlay.show { display:flex; }
.modal-sheet {
    background: var(--modal-bg);
    width:100%; max-width:480px;
    border-radius: 22px 22px 0 0;
    padding: 22px 20px calc(22px + env(safe-area-inset-bottom));
    max-height: 90vh; overflow-y:auto;
    animation: slideUp .25s ease;
    border-top: 1px solid var(--border);
}
@keyframes slideUp { from{transform:translateY(30px);opacity:.6} to{transform:translateY(0);opacity:1} }
.modal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; }
.modal-title { font-size:18px; font-weight:800; letter-spacing:-.3px; }
.modal-close {
    border:none; background: var(--card-soft);
    width:34px; height:34px; border-radius:10px;
    font-size:18px; cursor:pointer; color: var(--text-secondary);
    border: 1px solid var(--border);
}
.modal-actions { display:flex; gap:10px; margin-top:18px; }
.modal-actions .btn { flex:1; }

.select {
    width:100%; padding:15px 16px; font-size:16px;
    border:1.5px solid var(--border); border-radius: var(--radius-sm);
    background: var(--card-soft); color: var(--text);
    outline:none; font-family: inherit;
    appearance:none; -webkit-appearance:none;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23B8A896' stroke-width='3'><path d='M6 9l6 6 6-6'/></svg>");
    background-repeat:no-repeat; background-position: right 16px center;
    padding-right:44px;
}
.select:focus { border-color: var(--primary); background-color: var(--bg); }
body[data-theme="warm-home"] .select {
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238F7259' stroke-width='3'><path d='M6 9l6 6 6-6'/></svg>");
}
body[data-theme="wine"] .select {
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23C9A8B8' stroke-width='3'><path d='M6 9l6 6 6-6'/></svg>");
}
body[data-theme="cyber-blue"] .select {
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23A8C6E0' stroke-width='3'><path d='M6 9l6 6 6-6'/></svg>");
}

.checkbox-item {
    display:flex; align-items:center; gap:12px;
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius-sm); box-shadow: var(--shadow);
    padding:14px 16px; margin-bottom:10px;
    cursor:pointer; transition: all .15s ease;
    border: 1px solid var(--border);
}
.checkbox-item.bought { opacity:.55; }
.checkbox {
    width:26px; height:26px; border-radius:50%;
    border:2px solid var(--border);
    display:flex; align-items:center; justify-content:center;
    flex-shrink:0; transition: all .18s ease;
}
.checkbox.checked { background: var(--success); border-color: var(--success); color: var(--bg); font-size:15px; }
body[data-theme="warm-home"] .checkbox.checked { color: #fff; }
.checkbox-item .item-title { margin-bottom:0; }

/* ---------- РЕЦЕПТЫ ---------- */
.subtabs {
    display: flex; gap: 6px; margin-bottom: 16px;
    background: var(--card-soft); padding: 4px; border-radius: var(--radius-sm);
    border: 1px solid var(--border);
}
.subtab {
    flex: 1; padding: 10px 12px; text-align: center; font-size: 13px; font-weight: 700;
    background: transparent; border: none; border-radius: 10px;
    color: var(--text-secondary); cursor: pointer; font-family: inherit;
    transition: all .18s ease;
}
.subtab.active { background: var(--card); color: var(--text); box-shadow: 0 2px 6px rgba(0,0,0,.15); }

.recipe-card {
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius-sm); box-shadow: var(--shadow);
    padding:16px; margin-bottom:10px;
    border: 1px solid var(--border);
}
.recipe-row { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; }
.recipe-content { flex:1; min-width:0; }
.recipe-actions { display:flex; flex-direction:column; gap:6px; flex-shrink:0; }
.recipe-title { font-size:16px; font-weight:800; margin-bottom:6px; }
.recipe-ingredients { font-size:12px; color: var(--text-secondary); margin-bottom:10px; line-height:1.5; }
.recipe-instructions { font-size:13px; line-height:1.55; color: var(--text); white-space:pre-wrap; }

.meal-day {
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius-sm); box-shadow: var(--shadow);
    padding:14px 16px; margin-bottom:10px;
    border: 1px solid var(--border);
}
.meal-day-title {
    font-size:12px; font-weight:800; color: var(--primary);
    margin-bottom:10px; text-transform:uppercase; letter-spacing:.5px;
}
.meal-row {
    display:flex; align-items:center; gap:10px;
    padding:8px 0; border-bottom:1px solid var(--border); font-size:14px;
}
.meal-row:last-child { border-bottom:none; }
.meal-type { font-size:12px; font-weight:700; color: var(--text-secondary); min-width:70px; }
.meal-dish { flex:1; font-weight:600; word-break:break-word; }
.meal-dish.empty { color: var(--text-muted); font-weight:500; font-style:italic; }

/* ---------- БЮДЖЕТ ---------- */
.budget-total-card {
    background: var(--card); background-image: var(--card-gradient);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 22px 20px;
    box-shadow: var(--shadow);
    margin-bottom: 18px;
    text-align: center;
}
.budget-total-label { font-size: 13px; color: var(--text-secondary); font-weight: 600; text-transform: capitalize; }
.budget-total-value {
    font-size: 34px; font-weight: 800; letter-spacing: -1px;
    color: var(--success); margin-top: 6px;
    line-height: 1.1;
}
.budget-total-value span { font-size: 18px; opacity: 0.75; }

.expense-card {
    background: var(--card); background-image: var(--card-gradient);
    border-radius: var(--radius-sm); box-shadow: var(--shadow);
    padding: 14px 16px; margin-bottom: 10px;
    display: flex; align-items: center; gap: 12px;
    border: 1px solid var(--border);
}
.expense-main { flex: 1; min-width: 0; }
.expense-amount { font-size: 17px; font-weight: 800; color: var(--text); margin-bottom: 4px; }
.expense-meta { font-size: 12px; color: var(--text-secondary); display: flex; flex-wrap: wrap; gap: 4px 10px; }

/* ---------- НИЖНЯЯ ПАНЕЛЬ ---------- */
.bottom-nav {
    background: var(--nav-bg);
    display:flex;
    padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
    box-shadow: 0 -2px 16px rgba(0,0,0,.20);
    flex-shrink:0;
    border-top: 1px solid var(--border);
}
.nav-item {
    flex:1; border:none; background: transparent;
    display:flex; flex-direction:column; align-items:center; gap:3px;
    padding:7px 2px; cursor:pointer; font-family: inherit;
    color: var(--text-secondary);
    transition: all .18s ease; border-radius: 10px;
}
.nav-item .nav-icon { font-size:20px; line-height:1; transition: transform .18s ease; }
.nav-item .nav-label { font-size:10px; font-weight:600; letter-spacing:-.2px; }
.nav-item.active { color: var(--primary); }
.nav-item.active .nav-icon { transform: scale(1.18); }
.nav-item.active .nav-label { font-weight:800; }

/* ---------- ТОСТЫ, СПИННЕРЫ ---------- */
.toast {
    position:fixed; bottom:100px; left:50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--text); color: var(--bg);
    font-size:14px; font-weight:700; padding:12px 22px;
    border-radius:30px; box-shadow: var(--shadow-lg);
    opacity:0; pointer-events:none;
    transition: all .3s cubic-bezier(.4,0,.2,1);
    z-index:9999; max-width:90%; text-align:center;
}
.toast.show { opacity:1; transform: translateX(-50%) translateY(0); }
.toast.success { background: var(--success); color: var(--bg); }
body[data-theme="warm-home"] .toast.success { color: #fff; }
.toast.error { background: var(--danger); color: #fff; }

.spinner {
    width:20px; height:20px; border:2.5px solid rgba(255,255,255,.35);
    border-top-color:#fff; border-radius:50%;
    animation: spin .7s linear infinite;
}
.spinner.dark { border-color: rgba(101,116,81,.25); border-top-color: var(--primary); }
@keyframes spin { to{transform:rotate(360deg)} }

.loading-screen {
    position:absolute; inset:0; background: var(--bg);
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:16px; z-index:100; transition: opacity .3s ease;
}
.loading-screen.hide { opacity:0; pointer-events:none; }
.loading-screen .spinner { width:34px; height:34px; border-width:3.5px; }
.loading-text { color: var(--text-secondary); font-size:14px; font-weight:600; }

.error-text {
    color: var(--danger); font-size:13px; font-weight:600;
    margin-top:10px; text-align:center;
    padding:10px 14px; background: var(--danger-light);
    border-radius:11px; display:none; line-height:1.4;
}
.error-text.show { display:block; animation: fadeIn .2s ease; }

.info-banner {
    background: var(--primary-light); border-radius:12px;
    padding:12px 14px; font-size:12px;
    color: var(--accent); line-height:1.5; margin-bottom:14px;
    border: 1px solid var(--border);
}
body[data-theme="warm-home"] .info-banner { color: var(--primary-dark); }
.info-banner b { font-weight:800; }
.link-reset { color: var(--primary); font-weight:700; margin-left:6px; text-decoration:none; }

.fab-add {
    position:absolute; right:16px;
    bottom: calc(78px + env(safe-area-inset-bottom));
    width:54px; height:54px; border-radius:18px;
    background: linear-gradient(135deg, var(--primary), var(--primary-dark));
    color: var(--bg); border:none; font-size:28px; font-weight:300; line-height:1;
    cursor:pointer; display:flex; align-items:center; justify-content:center;
    box-shadow: 0 8px 24px rgba(101,116,81,.45);
    transition: transform .18s ease; z-index:5;
}
body[data-theme="warm-home"] .fab-add { color: #fff; }
body[data-theme="wine"] .fab-add { color: #fff; box-shadow: 0 0 22px rgba(255,77,121,.55); }
body[data-theme="cyber-blue"] .fab-add { color: var(--bg); box-shadow: 0 0 22px rgba(0,216,255,.55); }
.fab-add:active { transform: scale(.9); }

.matcher-hint { font-size:13px; color: var(--text-secondary); margin-bottom:14px; line-height:1.5; }
.matcher-item { cursor:pointer; }
.matcher-emoji { font-size:18px; }

/* ---------- ТЕМЫ В ПРОФИЛЕ ---------- */
.theme-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
}
.theme-option {
    display: flex; align-items: center; gap: 8px;
    padding: 12px 14px;
    background: var(--card-soft);
    border: 1.5px solid var(--border);
    border-radius: 12px;
    font-family: inherit; font-size: 13px; font-weight: 700;
    color: var(--text-secondary);
    cursor: pointer; transition: all .18s ease;
    text-align: left;
}
.theme-option:active { transform: scale(.97); }
.theme-option.active {
    background: var(--primary);
    color: var(--bg);
    border-color: var(--primary);
    box-shadow: 0 4px 14px rgba(101,116,81,.35);
}
body[data-theme="warm-home"] .theme-option.active { color: #fff; }
body[data-theme="wine"] .theme-option.active { color: #fff; box-shadow: 0 0 16px rgba(255,77,121,.55); }
body[data-theme="cyber-blue"] .theme-option.active { color: var(--bg); box-shadow: 0 0 16px rgba(0,216,255,.55); }
.theme-option-icon { font-size: 18px; line-height: 1; }
.theme-option-label { font-size: 12px; font-weight: 700; }

.profile-family-info {
    background: var(--card-soft);
    border-radius: 12px;
    padding: 12px 14px;
    margin-top: 14px;
    border: 1px solid var(--border);
}
.profile-family-label { font-size: 11px; color: var(--text-secondary); font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
.profile-family-name { font-size: 16px; font-weight: 800; margin-top: 4px; }
