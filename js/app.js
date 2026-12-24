(function (root) {
  'use strict';

  var Store = root.Store;
  var Sound = root.Sound;
  var Chat = root.Chat;

  var appEl = document.getElementById('app');
  var sheetEl = document.getElementById('sheet');
  var reminderEl = document.getElementById('reminder');
  var toastEl = document.getElementById('toast');
  var fileEl = document.getElementById('memory-file');

  var App = {
    data: null,
    route: {},
    chatPending: false,
    chatCount: 0,
    relax: null,
    sleeping: false,
    musicTimer: null,
    ambienceKind: '',
    sleepTimer: null,
    sleepTimerEnd: 0,
    sleepTimerMinutes: 0,
    sleepTick: null,
    operaId: 'jingju',
    operaLive: 0,
    operaPlaying: false,
    recognition: null,
    sosTimer: null,
    sosCount: 3,
    sosLocation: '',
    memoryDraft: null,
    musicTimerMinutes: 0,
    reminderDose: null,
    chatPrefill: '',
    lastRoute: '',
    lastHash: ''
  };

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><path d="M10 20v-5h4v5"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V6l9-2v10"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="15.5" cy="15.5" r="2.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 3v-5.5A7.5 7.5 0 0 1 11.5 4h1A7.5 7.5 0 0 1 20 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.2-6 7-6s6.2 2 7 6"/></svg>',
    sishi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.6" height="6.6" rx="2"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="2"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="2"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="2"/></svg>',
    scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5.2" r="2.4"/><path d="M12 8.4v6.4M12 10.6 7.8 13M12 10.6l4.2 2.4M12 14.8l-3 5M12 14.8l3 5"/></svg>',
    opera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5c2.2 1.3 4.4 1.3 6.6 0v4.2c0 4.6-2.8 7.8-6.6 7.8-1.6 0-2.6-1-2.6-2.6V6.6C2.4 5.4 3.4 4.6 5 4.5Z"/><path d="M8.3 8.1h.01M8.3 12.4c1.4.9 2.6.5 3.3-.4"/><path d="M15 6.5c2.6-.5 4.6.6 5.4 2.7.9 2.4-.7 5-3.3 5.9"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9c2.2 0 2.2 2 4.4 2S9.6 9 11.8 9s2.2 2 4.4 2 2.2-2 4.4-2"/><path d="M3 14.5c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/></svg>',
    pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5.2" y="8.8" width="13.6" height="6.4" rx="3.2" transform="rotate(-45 12 12)"/><path d="M8.2 8.2 15.8 15.8"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8.8c0 5-8 10.2-8 10.2S4 13.8 4 8.8A4.3 4.3 0 0 1 12 6.6a4.3 4.3 0 0 1 8 2.2Z"/></svg>',
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4.5 17 4.8-4.5 3 2.8 3-3.2 4.2 4.9"/></svg>',
    story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5c3-1 6-.5 8 1v13c-2-1.5-5-2-8-1z"/><path d="M20 5.5c-3-1-6-.5-8 1v13c2-1.5 5-2 8-1z"/></svg>',
    breath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5h3l1.5 4-2 1.5a13 13 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9.5h3l4-3.5v12l-4-3.5h-3z"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 18.5 9.5 9 19H5v-4z"/><path d="m13 7 4 4"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 20 4l-4 16-4-6z"/><path d="m12 14 8-10"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19C5 10 11 5 20 5c0 9-5 15-14 15Z"/><path d="M5 19c3-5 6-8 11-10"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 21 20H3Z"/><path d="M12 9v5M12 17.2h.01"/></svg>'
  };

  var SCENE =
    '<svg class="scene-svg" viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="wqPaper" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#F4ECDB"/><stop offset="1" stop-color="#EDE2CC"/>' +
        '</linearGradient>' +
        '<linearGradient id="wqDusk" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#EACDA3"/><stop offset="1" stop-color="#D8A276"/>' +
        '</linearGradient>' +
        '<g id="wqPlumV">' +
          '<circle cx="0" cy="-3.6" r="2.5" fill="#CE7B58"/><circle cx="3.4" cy="-1.1" r="2.5" fill="#CE7B58"/>' +
          '<circle cx="2.1" cy="2.9" r="2.5" fill="#CE7B58"/><circle cx="-2.1" cy="2.9" r="2.5" fill="#CE7B58"/>' +
          '<circle cx="-3.4" cy="-1.1" r="2.5" fill="#CE7B58"/><circle cx="0" cy="0" r="1.3" fill="#B98A4A"/>' +
        '</g>' +
        '<g id="wqPlumC">' +
          '<circle cx="0" cy="-3.3" r="2.3" fill="#F6E9D0"/><circle cx="3.1" cy="-1" r="2.3" fill="#F6E9D0"/>' +
          '<circle cx="1.9" cy="2.7" r="2.3" fill="#F6E9D0"/><circle cx="-1.9" cy="2.7" r="2.3" fill="#F6E9D0"/>' +
          '<circle cx="-3.1" cy="-1" r="2.3" fill="#F6E9D0"/><circle cx="0" cy="0" r="1.2" fill="#8A6248"/>' +
        '</g>' +
        '<g id="wqCloud" stroke="#8A7A5F" fill="none" stroke-linecap="round">' +
          '<path d="M0 10c1.5-7 7-10 12-8 2-5 9-6 13-2 5-1 9 2 10 6" stroke-width="1.4"/>' +
          '<path d="M8 14.5c4-3 9-3 13 0" stroke-width="1.1" opacity=".65"/>' +
        '</g>' +
        '<g id="wqBird" stroke="#4A4036" fill="none" stroke-linecap="round" stroke-width="1.3">' +
          '<path d="M0 0c2.6-2.6 5-2.6 7 0 2-2.6 4.4-2.6 7 0"/>' +
        '</g>' +
        '<pattern id="wqMeander" width="16" height="11" patternUnits="userSpaceOnUse">' +
          '<path d="M2 9V2h12v5H7V4.5h4" fill="none" stroke="#8A6248" stroke-width="1.1"/>' +
        '</pattern>' +
      '</defs>' +
      '<rect width="390" height="300" fill="url(#wqPaper)"/>' +
      '<circle cx="72" cy="54" r="62" fill="#E5D5B8" opacity=".5"/>' +
      '<circle cx="300" cy="168" r="88" fill="url(#wqDusk)" opacity=".95"/>' +
      '<circle cx="300" cy="168" r="70" fill="none" stroke="#F2E2C4" stroke-width="1.2" opacity=".6"/>' +
      '<use href="#wqBird" transform="translate(262 106) scale(.9)"/>' +
      '<use href="#wqBird" transform="translate(292 88) scale(.62)"/>' +
      '<path d="M94 240v-64a64 64 0 0 1 128 0v64z" fill="#2A4438"/>' +
      '<path d="M108 240v-60a50 50 0 0 1 100 0v60z" fill="#F2E9D6"/>' +
      '<path d="M112 224c15-19 29-28 46-28 17 0 31 9 43 20" stroke="#B4A383" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M128 228c10-10 19-15 29-15" stroke="#CBBFA2" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<use href="#wqBird" transform="translate(148 152) scale(.72)"/>' +
      '<rect x="16" y="240" width="358" height="9" rx="2.5" fill="#D8C6A8"/>' +
      '<path d="M24 257h342" stroke="#5E675F" stroke-width=".9" opacity=".22"/>' +
      '<rect x="218" y="272" width="150" height="11" fill="url(#wqMeander)" opacity=".42"/>' +
      '<path d="M24 210c10-15 16-21 28-21s18 6 28 21l5 6H19z" fill="#24382F"/>' +
      '<path d="M52 187v-7" stroke="#24382F" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="52" cy="177" r="2.4" fill="#24382F"/>' +
      '<path d="M34 216v24M70 216v24" stroke="#24382F" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M31 227h42" stroke="#24382F" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M392 32c-30 6-48 20-64 38s-36 36-66 44c-22 6-40 3-58 11" stroke="#3A2E24" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M262 114c-20 8-40 8-58 11" stroke="#3A2E24" stroke-width="4.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M328 70c8-12 20-20 34-25" stroke="#3A2E24" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M300 86c7-13 5-26-1-38" stroke="#3A2E24" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M262 114c-8-10-11-22-9-34" stroke="#3A2E24" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<use href="#wqPlumV" transform="translate(358 44)"/>' +
      '<use href="#wqPlumC" transform="translate(334 54) scale(.92)"/>' +
      '<use href="#wqPlumV" transform="translate(324 76) scale(.9)"/>' +
      '<use href="#wqPlumC" transform="translate(300 88)"/>' +
      '<use href="#wqPlumV" transform="translate(306 46) scale(.75)"/>' +
      '<use href="#wqPlumC" transform="translate(362 46) scale(.8)"/>' +
      '<use href="#wqPlumV" transform="translate(278 100) scale(.9)"/>' +
      '<use href="#wqPlumC" transform="translate(262 114) scale(.85)"/>' +
      '<use href="#wqPlumV" transform="translate(240 122) scale(.95)"/>' +
      '<use href="#wqPlumC" transform="translate(218 130) scale(.8)"/>' +
      '<use href="#wqPlumV" transform="translate(226 140) scale(.7)"/>' +
      '<use href="#wqCloud" transform="translate(30 128) scale(.9)"/>' +
      '<use href="#wqCloud" transform="translate(212 66) scale(.75)"/>' +
    '</svg>';

  /* 诗笺上的云肩小纹：八瓣放射，向非遗云肩致意。 */
  var POEM_ORN =
    '<svg viewBox="0 0 60 60" fill="none" aria-hidden="true">' +
      '<g stroke="#8A6248" stroke-width="1">' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.16)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.05)" transform="rotate(45 30 30)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.16)" transform="rotate(90 30 30)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.05)" transform="rotate(135 30 30)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.16)" transform="rotate(180 30 30)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.05)" transform="rotate(225 30 30)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.16)" transform="rotate(270 30 30)"/>' +
        '<path d="M30 30C26.5 23 26.5 15 30 8c3.5 7 3.5 15 0 22z" fill="rgba(166,72,47,.05)" transform="rotate(315 30 30)"/>' +
      '</g>' +
      '<circle cx="30" cy="30" r="2.4" fill="#8A6248"/>' +
    '</svg>';

  function icon(name) { return ICONS[name] || ''; }

  function esc(value) {
    return String(value === undefined || value === null ? '' : value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function dialect() {
    return App.data && App.data.settings ? App.data.settings.dialect : 'mandarin';
  }

  function dialectLabel(value) {
    if (value === 'cantonese') return '粤语';
    if (value === 'sichuan') return '四川话';
    return '普通话';
  }

  function seal(cls) {
    return '<img class="seal ' + (cls || '') + '" src="assets/logo.svg" alt="晚晴" />';
  }

  function topbar(opts) {
    var back = opts && opts.back
      ? '<button class="back-btn" data-action="go" data-href="' + opts.back + '">' + icon('back') + '<span>返回</span></button>'
      : '';
    return (
      '<header class="topbar">' +
        '<div class="brand">' + seal('seal-sm') + '</div>' +
        '<div class="top-actions">' + back + (opts && opts.right ? opts.right : '') + '</div>' +
      '</header>'
    );
  }

  function tabbar(role, active) {
    var tabs = role === 'child'
      ? [
          { key: 'today', label: '今日', href: '/child/today', icon: 'home' },
          { key: 'meds', label: '药单', href: '/child/meds', icon: 'pill' },
          { key: 'health', label: '健康', href: '/child/health', icon: 'heart' },
          { key: 'settings', label: '设置', href: '/child/settings', icon: 'me' }
        ]
      : [
          { key: 'today', label: '今日', href: '/elder/today', icon: 'home' },
          { key: 'sishi', label: '四时', href: '/elder/sishi', icon: 'sishi' },
          { key: 'me', label: '我的', href: '/elder/me', icon: 'me' }
        ];
    return (
      '<nav class="tabbar" aria-label="主导航">' +
        tabs.map(function (tab) {
          var on = tab.key === active ? ' on' : '';
          return '<button class="tab' + on + '" data-action="go" data-href="' + tab.href + '">' +
            '<span class="tab-ico">' + icon(tab.icon) + '</span><span class="tab-label">' + tab.label + '</span>' +
          '</button>';
        }).join('') +
      '</nav>'
    );
  }

  function tabFor(name) {
    if (name === 'elder-today') return { role: 'elder', key: 'today' };
    if (name.indexOf('elder-') === 0) {
      var map = { 'elder-sishi': 'sishi', 'elder-me': 'me' };
      return map[name] ? { role: 'elder', key: map[name] } : null;
    }
    if (name.indexOf('child-') === 0) {
      var cmap = { 'child-today': 'today', 'child-meds': 'meds', 'child-health': 'health', 'child-settings': 'settings' };
      return cmap[name] ? { role: 'child', key: cmap[name] } : null;
    }
    return null;
  }

  function parseRoute() {
    var path = (root.location.hash || '').replace(/^#/, '') || '/';
    var role = App.data && App.data.account ? App.data.account.role : null;
    if (path === '/' || path === '' || path === '/welcome') {
      if (!role) return { name: 'welcome', role: 'elder' };
      return role === 'child' ? { name: 'child-today', role: 'child' } : { name: 'elder-today', role: 'elder' };
    }
    var map = {
      '/elder/today': 'elder-today',
      '/elder/meds': 'elder-meds',
      '/elder/sishi': 'elder-sishi',
      '/elder/music': 'elder-music',
      '/elder/chat': 'elder-chat',
      '/elder/me': 'elder-me',
      '/elder/sleep': 'elder-sleep',
      '/elder/opera': 'elder-opera',
      '/elder/health': 'elder-health',
      '/elder/memories': 'elder-memories',
      '/elder/story': 'elder-story',
      '/child/today': 'child-today',
      '/child/meds': 'child-meds',
      '/child/health': 'child-health',
      '/child/settings': 'child-settings'
    };
    if (map[path]) return { name: map[path], role: path.indexOf('/child/') === 0 ? 'child' : 'elder' };
    if (path.indexOf('/elder/story/') === 0) {
      return { name: 'elder-story-detail', role: 'elder', id: parseInt(path.split('/').pop(), 10) || 0 };
    }
    return { name: role === 'child' ? 'child-today' : 'elder-today', role: role || 'elder' };
  }

  var PAGE_TITLES = {
    welcome: '晚晴 · 日子慢慢过',
    'elder-today': '晚晴 · 今天',
    'elder-meds': '晚晴 · 今天的药',
    'elder-sishi': '晚晴 · 四时',
    'elder-music': '晚晴 · 梅 · 听曲',
    'elder-chat': '晚晴 · 兰 · 小婉',
    'elder-me': '晚晴 · 我的',
    'elder-sleep': '晚晴 · 竹 · 安睡',
    'elder-opera': '晚晴 · 菊 · 听戏',
    'elder-health': '晚晴 · 记一笔身体',
    'elder-memories': '晚晴 · 回忆',
    'elder-story': '晚晴 · 老故事',
    'elder-story-detail': '晚晴 · 老故事',
    'child-today': '晚晴 · 家人',
    'child-meds': '晚晴 · 药单',
    'child-health': '晚晴 · 健康记录',
    'child-settings': '晚晴 · 设置'
  };

  function go(path) {
    if (root.location.hash === '#' + path) render();
    else root.location.hash = path;
  }

  function render() {
    App.route = parseRoute();
    var html = '';
    switch (App.route.name) {
      case 'welcome': html = viewWelcome(); break;
      case 'elder-today': html = viewToday(); break;
      case 'elder-meds': html = viewMeds(); break;
      case 'elder-sishi': html = viewSishi(); break;
      case 'elder-music': html = viewMusic(); break;
      case 'elder-chat': html = viewChat(); break;
      case 'elder-me': html = viewMe(); break;
      case 'elder-sleep': html = viewSleep(); break;
      case 'elder-opera': html = viewOpera(); break;
      case 'elder-health': html = viewHealth(); break;
      case 'elder-memories': html = viewMemories(); break;
      case 'elder-story': html = viewStory(); break;
      case 'elder-story-detail': html = viewStoryDetail(App.route.id); break;
      case 'child-today': html = viewChildToday(); break;
      case 'child-meds': html = viewChildMeds(); break;
      case 'child-health': html = viewChildHealth(); break;
      case 'child-settings': html = viewChildSettings(); break;
      default: html = viewWelcome();
    }

    var tab = tabFor(App.route.name);
    if (tab) html += tabbar(tab.role, tab.key);

    var routeChanged = root.location.hash !== App.lastHash;
    appEl.innerHTML = html;
    appEl.className = 'app role-' + App.route.role + (routeChanged ? ' page-in' : '');
    if (routeChanged) {
      root.requestAnimationFrame(function () { appEl.classList.add('in'); });
      App.lastHash = root.location.hash;
    }

    document.documentElement.dataset.role = App.route.role;
    document.documentElement.style.setProperty('--fs', Math.round(22 * (App.data.settings.fontScale || 100) / 100) + 'px');
    document.documentElement.style.setProperty('--ui-scale', App.route.role === 'child' ? 1 : (App.data.settings.fontScale || 100) / 100);
    document.title = PAGE_TITLES[App.route.name] || PAGE_TITLES.welcome;

    if (App.route.name !== 'elder-chat') Sound.stopSpeak();
    if (App.lastRoute === 'elder-music' && App.route.name !== 'elder-music') {
      Sound.stopMusic();
      if (App.musicTimer) { root.clearTimeout(App.musicTimer); App.musicTimer = null; }
      App.musicTimerMinutes = 0;
    }
    if (App.route.name !== 'elder-sleep') {
      Sound.ambienceStop();
      App.ambienceKind = '';
      App.sleeping = false;
      stopSleepTimer();
    }
    if (App.route.name !== 'elder-opera') stopOpera();

    closeSheet();
    if (routeChanged) root.scrollTo(0, 0);
    if (App.route.name === 'elder-chat') {
      var stream = document.getElementById('chat-stream');
      if (stream) stream.scrollTop = stream.scrollHeight;
      if (App.chatPrefill) {
        var input = document.getElementById('chat-input');
        if (input) input.value = App.chatPrefill;
        App.chatPrefill = '';
      }
    }
    updateClock();
    App.lastRoute = App.route.name;
    root.setTimeout(checkReminders, 900);
  }

  function updateClock() {
    var timeEls = document.querySelectorAll('[data-live="time"]');
    var dateEls = document.querySelectorAll('[data-live="date"]');
    for (var i = 0; i < timeEls.length; i += 1) timeEls[i].textContent = Store.nowTime();
    for (var j = 0; j < dateEls.length; j += 1) dateEls[j].textContent = Store.cnDate();
    var left = document.getElementById('sleep-left');
    if (left) left.textContent = sleepTimerLabel();
  }

  /* ---------- 欢迎 ---------- */
  function viewWelcome() {
    return (
      '<div class="welcome-landing">' +
        '<img class="welcome-photo" src="assets/music.jpg" alt="" />' +
        '<div class="welcome-veil"></div>' +
        '<header class="welcome-nav">' +
          '<span class="welcome-tile">' + seal('seal-md') + '</span>' +
          '<span class="welcome-nav-text">晚晴 · 给长辈的四时陪伴</span>' +
        '</header>' +
        '<section class="welcome-copy">' +
          '<p class="eyebrow">日子慢慢过</p>' +
          '<h1>把日子<br/>过成四时。</h1>' +
          '<p class="welcome-lead">药有人提醒，话有人听，遇事能喊人。<br/>听曲、说话、安睡、听戏，都在一处。</p>' +
        '</section>' +
        '<section class="welcome-sheet">' +
          '<div class="welcome-sheet-head"><span>选择身份</span><i>01 — 02</i></div>' +
          '<button class="welcome-role" data-action="choose-role" data-role="elder">' +
            '<span class="wr-no">01</span>' +
            '<span class="wr-body"><b>我是长辈</b><i>大字、大按钮，自己就能用</i></span>' +
            '<span class="wr-chev">' + icon('chev') + '</span>' +
          '</button>' +
          '<button class="welcome-role" data-action="choose-role" data-role="child">' +
            '<span class="wr-no">02</span>' +
            '<span class="wr-body"><b>我是家人</b><i>看今天、改药单、留句话</i></span>' +
            '<span class="wr-chev">' + icon('chev') + '</span>' +
          '</button>' +
          '<p class="fineprint">演示版 · 记录只存在这台设备上</p>' +
        '</section>' +
      '</div>'
    );
  }

  /* ---------- 老人端：今天 ---------- */
  function todayBreathMinutes() {
    return App.data.breathDay === Store.dateKey() ? (App.data.breathMinutes || 0) : 0;
  }

  function addBreathMinutes(minutes) {
    var dk = Store.dateKey();
    if (App.data.breathDay !== dk) {
      App.data.breathDay = dk;
      App.data.breathMinutes = 0;
    }
    App.data.breathMinutes = (App.data.breathMinutes || 0) + minutes;
    Store.save(App.data);
  }

  function noteCard(note) {
    var d = note.ts ? new Date(note.ts) : new Date();
    var hh = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    var from = note.from || App.data.profile.childName || '家人';
    return (
      '<div class="note-card">' +
        '<div class="note-head">' +
          '<span class="note-avatar">' + esc(from.slice(0, 1)) + '</span>' +
          '<span class="note-from">' + esc(from) + ' 留的话</span>' +
          '<span class="note-time">' + esc(note.dk || '') + ' ' + hh + '</span>' +
        '</div>' +
        '<p class="note-text">' + esc(note.text) + '</p>' +
        '<button class="btn tiny" data-action="note-ack">听到了</button>' +
      '</div>'
    );
  }

  function quoteCardHtml() {
    var Poems = root.Poems;
    if (!Poems || !Poems.card) return '';
    var card = Poems.card();
    var poem = card.poem;
    var saved = (App.data.quotes || []).some(function (q) { return q.dayKey === card.dayKey; });
    return (
      '<section class="quote-card">' +
        '<div class="poem-head"><span class="eyebrow">今日一句</span><span class="poem-orn">' + POEM_ORN + '</span></div>' +
        '<p class="poem-lines">' + poem.lines.map(function (line) { return esc(line); }).join('<br/>') + '</p>' +
        '<div class="poem-meta">' + esc(poem.author) + '《' + esc(poem.title) + '》</div>' +
        (poem.note ? '<p class="poem-note">' + esc(poem.note) + '</p>' : '') +
        '<div class="quote-actions">' +
          '<button class="quote-save' + (saved ? ' saved' : '') + '" data-action="quote-save">' + (saved ? '已存好，想再看就在这儿' : '存起来') + '</button>' +
        '</div>' +
      '</section>'
    );
  }

  function viewToday() {
    var next = Store.nextDose(App.data);
    var plan = Store.dayPlan(App.data, Store.dateKey());
    var meds = plan.filter(function (item) { return item.type === 'med'; });
    var taken = meds.filter(function (item) { return item.status === 'done'; }).length;
    var note = Store.unreadNote(App.data);
    var mood = App.data.mood[Store.dateKey()];
    var sidePlan = plan.filter(function (item) {
      return !(next && item.type === 'med' && item.dose && item.dose.medId === next.medId && item.dose.time === next.time && item.dose.dk === next.dk);
    });
    var pending = sidePlan.filter(function (item) { return item.status !== 'done'; }).length;
    var term = root.Poems && root.Poems.card ? root.Poems.card().term : '';

    return (
      '<div class="page today-page">' +
        topbar({ right: '<button class="sos-top" data-action="sos"><span>' + icon('phone') + '求助</span><i>一键喊人</i></button>' }) +
        '<section class="home-poster">' +
          '<div class="home-poster-art">' + SCENE + '</div>' +
          '<div class="home-poster-copy">' +
            '<div class="eyebrow"><span data-live="date">' + Store.cnDate() + '</span> · ' + esc(term) + ' · <span data-live="time">' + Store.nowTime() + '</span></div>' +
            '<h1>' + Store.greeting() + '，<br/>' + esc(App.data.profile.name) + '。</h1>' +
          '</div>' +
        '</section>' +
        (note ? noteCard(note) : '') +
        medCard(next) +
        '<section class="care-card">' +
          '<div class="side-head"><h2>今天的照护</h2><span class="side-count">' + pending + ' 件待办</span></div>' +
          '<ol class="mini-timeline">' + sidePlan.map(miniItem).join('') + '</ol>' +
          '<div class="side-note">到点会轻声提醒，不催您。</div>' +
        '</section>' +
        '<button class="jr-entry" data-action="go" data-href="/elder/memories">' +
          '<span class="jr-entry-seal">拍</span>' +
          '<span class="jr-entry-body"><span class="eyebrow">回忆 · 照片与话</span><b>留个念想</b><i>拍张照、写句话，给以后看</i></span>' +
          '<span class="chev">' + icon('chev') + '</span>' +
        '</button>' +
        '<div class="today-strip">' +
          '<div class="ts-cell"><b>' + taken + '<i>/' + meds.length + '</i></b><span>今天用药</span></div>' +
          '<div class="ts-cell"><b>' + todayBreathMinutes() + '<i>分</i></b><span>放松</span></div>' +
          '<div class="ts-cell"><b>' + (App.data.memories || []).length + '<i>条</i></b><span>回忆</span></div>' +
        '</div>' +
        '<div class="mood-card">' +
          '<div class="card-head"><h3>今天心情怎么样？</h3><span>点一下就好</span></div>' +
          '<div class="mood-row">' +
            ['好', '一般', '不太好'].map(function (v) {
              return '<button class="mood-btn' + (mood === v ? ' on' : '') + '" data-action="mood" data-value="' + v + '">' +
                '<span class="mood-ico">' + (v === '好' ? icon('leaf') : v === '一般' ? icon('clock') : icon('alert')) + '</span>' +
                '<b>' + v + '</b></button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="quick-row">' +
          '<button class="quick-pill" data-action="pain-open"><span>' + icon('heart') + '</span>我疼</button>' +
          '<button class="quick-pill" data-action="go" data-href="/elder/chat"><span>' + icon('chat') + '</span>找小婉说说话</button>' +
        '</div>' +
        quoteCardHtml() +
      '</div>'
    );
  }

  /* ---------- 老人端：用药 ---------- */
  function viewMeds() {
    var plan = Store.dayPlan(App.data, Store.dateKey()).filter(function (item) { return item.type === 'med'; });
    var taken = plan.filter(function (item) { return item.status === 'done'; }).length;
    var pct = plan.length ? Math.round(taken / plan.length * 100) : 0;
    return (
      '<div class="page meds-page">' +
        topbar({ back: '/elder/today' }) +
        '<div class="page-head compact"><p class="eyebrow">用药 · 今天</p><h1>今天的药</h1><p class="page-sub">到点会响，吃完点一下就行。</p></div>' +
        '<div class="med-progress-card">' +
          '<div class="mp-top"><span>今天已确认 ' + taken + ' / ' + plan.length + ' 项</span><b>' + pct + '%</b></div>' +
          '<div class="mp-bar"><i style="width:' + pct + '%"></i></div>' +
          '<p>按医嘱吃，不着急。吃完点一下，家人那边就能看到。</p>' +
        '</div>' +
        (plan.length
          ? plan.map(function (item) {
              var dose = item.dose;
              return '<article class="med-full-card' + (dose.taken ? ' taken' : '') + '">' +
                '<div class="mf-top"><span class="mf-time">' + dose.time + '</span><span class="mf-state ' + (dose.taken ? ' ok' : ' wait') + '">' + (dose.taken ? '已吃好' : '待服药') + '</span></div>' +
                '<h2>' + esc(dose.name) + '</h2>' +
                '<p>' + esc(dose.dose) + ' · ' + esc(dose.instruction) + '</p>' +
                (dose.taken
                  ? '<div class="mf-done">' + icon('check') + '已经记下了</div>'
                  : '<button class="btn primary wide" data-action="take-dose" data-med="' + dose.medId + '" data-time="' + dose.time + '" data-dk="' + dose.dk + '">我吃了，记一下</button>') +
              '</article>';
            }).join('')
          : '<div class="empty-card"><div class="empty-seal">' + icon('pill') + '</div><h2>今天还没有用药</h2><p>让家人帮您加一个，或者告诉小婉。</p></div>') +
        '<button class="btn ghost wide" data-action="go" data-href="/elder/chat">说不清？让小婉帮我记</button>' +
        '<button class="btn ghost wide" data-action="go" data-href="/elder/health">看看这周的记录</button>' +
        '<p class="fineprint">用药请严格遵照医嘱。这里只做提醒，不替代医生。</p>' +
      '</div>'
    );
  }

  function gapLabel(minutes) {
    if (minutes <= 0) return '就是现在';
    if (minutes < 60) return '还有 ' + minutes + ' 分钟';
    var h = Math.floor(minutes / 60);
    var m = minutes % 60;
    return '还有 ' + h + ' 小时' + (m ? ' ' + m + ' 分钟' : '');
  }

  function medCard(next) {
    if (!next) {
      return (
        '<section class="med-card empty">' +
          '<div class="med-kicker">今天</div>' +
          '<h2>今天的药都吃好了</h2>' +
          '<p>没有要吃的药了，安心歇一会儿。</p>' +
        '</section>'
      );
    }
    var count = next.overdue ? '晚了一点，先吃吧' : gapLabel(next.minutes);
    var isToday = next.dayLabel === '今天';
    return (
      '<section class="med-card' + (next.overdue ? ' due' : '') + '">' +
        '<div class="med-kicker-row"><div class="med-kicker">下一顿药 · ' + next.dayLabel + '</div><button class="text-link" data-action="go" data-href="/elder/meds">全部用药</button></div>' +
        '<div class="med-main">' +
          '<div class="pill-art"><span></span></div>' +
          '<div class="med-copy"><h2>' + esc(next.name) + '</h2><p>' + esc(next.dose) + ' · ' + esc(next.instruction || '按医嘱吃') + '</p></div>' +
          '<div class="med-time">' + next.time + '</div>' +
        '</div>' +
        '<div class="med-foot">' +
          '<span class="med-count">' + count + '</span>' +
          '<div class="med-actions">' +
            (isToday
              ? '<button class="btn primary" data-action="take-next">已吃</button>'
              : '<button class="btn ghost" data-action="tomorrow-ok">明早提醒我</button>') +
            '<button class="btn ghost" data-action="preview-remind">试听提醒</button>' +
          '</div>' +
        '</div>' +
        (next.note ? '<button class="voice-note" data-action="play-note" data-med="' + next.medId + '">' +
          icon('speaker') + '听孩子说：' + esc(next.note.slice(0, 18)) + (next.note.length > 18 ? '…' : '') + '</button>' : '') +
      '</section>'
    );
  }

  function miniItem(item) {
    var status = item.status === 'done' ? '好了' : item.status === 'now' ? '现在' : item.status === 'late' ? '已过点' : '';
    var action = item.type === 'med'
      ? 'data-action="open-dose" data-med="' + item.dose.medId + '" data-time="' + item.dose.time + '" data-dk="' + item.dose.dk + '"'
      : 'data-action="go" data-href="' + (item.href || '#/elder/today') + '"';
    return (
      '<li class="tl-item ' + item.status + '" ' + action + '>' +
        '<span class="tl-time">' + item.time + '</span>' +
        '<span class="tl-dot ' + item.type + '">' + icon(item.icon) + '</span>' +
        '<span class="tl-body"><b>' + esc(item.title) + '</b><i>' + esc(item.sub) + '</i></span>' +
        '<span class="tl-status">' + status + '</span>' +
      '</li>'
    );
  }

  /* ---------- 老人端：四时 ---------- */
  function viewSishi() {
    var cards = [
      { key: 'mei', char: '梅', en: 'PLUM', season: '冬 · 梅', title: '听曲', sub: '古琴、琵琶、古筝<br/>三段现场合成', poem: '松风吹解带，山月照弹琴。', href: '/elder/music' },
      { key: 'lan', char: '兰', en: 'ORCHID', season: '春 · 兰', title: '小婉', sub: '说说话，她一直在<br/>普通话、粤语、四川话', poem: '有人说话，日子就暖。', href: '/elder/chat' },
      { key: 'zhu', char: '竹', en: 'BAMBOO', season: '夏 · 竹', title: '安睡', sub: '雨声、呼吸、身体扫描<br/>陪着您慢慢睡', poem: '雨落竹窗，慢慢睡。', href: '/elder/sleep' },
      { key: 'ju', char: '菊', en: 'CHRYSANTHEMUM', season: '秋 · 菊', title: '听戏', sub: '京剧、黄梅戏<br/>越剧、昆曲', poem: '锣鼓一响，戏就开了。', href: '/elder/opera' }
    ];
    return (
      '<div class="page sishi-page">' +
        topbar({}) +
        '<div class="page-head sishi-head">' +
          '<p class="eyebrow">四时 · 梅兰竹菊</p>' +
          '<h1>四时，各有一处。</h1>' +
          '<p class="page-sub">听曲、说话、安睡、听戏。想做什么，点一下。</p>' +
        '</div>' +
        '<div class="sishi-grid">' +
          cards.map(function (c) {
            return '<button class="sishi-card ' + c.key + '" data-action="go" data-href="' + c.href + '">' +
              '<span class="sishi-ghost">' + c.char + '</span>' +
              '<span class="sishi-top"><span class="sishi-seal">' + c.char + '</span><span class="sishi-season">' + c.season + '</span><span class="sishi-en">' + c.en + '</span></span>' +
              '<span class="sishi-copy"><b>' + c.title + '</b><i>' + c.sub + '</i></span>' +
              '<span class="sishi-poem">' + c.poem + '</span>' +
              '<span class="sishi-foot"><span>进去看看</span><span class="sishi-arrow">' + icon('chev') + '</span></span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<p class="sishi-note">四时轮转，晚晴都在。</p>' +
      '</div>'
    );
  }

  /* ---------- 老人端：听曲 ---------- */
  function viewMusic() {
    var playing = Sound.isPlaying();
    var current = Sound.currentTrack();
    var track = Sound.TRACKS[current];
    var hour = new Date().getHours();
    var slot = hour < 5 ? '夜深' : hour < 11 ? '晨起' : hour < 18 ? '午后' : '睡前';
    var sealChar = track.instrument === '古琴' ? '琴' : track.instrument === '琵琶' ? '琶' : '筝';
    return (
      '<div class="page music-page">' +
        topbar({ back: '/elder/sishi' }) +
        '<div class="page-head compact"><p class="eyebrow">梅 · 听曲 · ' + slot + '</p><h1>此刻，听一段。</h1><p class="page-sub">三段现场合成，每一次都不太一样。</p></div>' +
        '<div class="scroll-card">' +
          '<div class="scroll-roller top"></div>' +
          '<div class="scroll-art"><img src="assets/music.jpg" alt="" />' +
            '<button class="play-orb' + (playing ? ' on' : '') + '" data-action="music-toggle">' +
              (playing ? '<span class="pause-bars"><i></i><i></i></span>' : '<span class="play-tri"></span>') +
            '</button>' +
          '</div>' +
          '<div class="scroll-caption">' +
            '<div class="eyebrow">' + esc(track.en) + '</div>' +
            '<h2>' + esc(track.title) + '</h2>' +
            '<p>' + esc(track.poem) + '</p>' +
            '<div class="caption-foot"><span class="instrument">' + esc(track.instrument) + ' · 现场合成</span>' +
            '<button class="chip' + ((App.data.favorites || []).indexOf(track.id) >= 0 ? ' on' : '') + '" data-action="music-fav">' + ((App.data.favorites || []).indexOf(track.id) >= 0 ? '已收进匣子' : '收进匣子') + '</button></div>' +
          '</div>' +
          '<div class="scroll-roller bottom"></div>' +
        '</div>' +
        '<button class="music-now" data-action="music-toggle">' +
          '<span class="mn-play">' + (playing ? '<span class="pause-bars"><i></i><i></i></span>' : '<span class="play-tri"></span>') + '</span>' +
          '<span class="mn-copy"><span class="eyebrow">NOW PLAYING</span><b>第 ' + (current + 1) + ' 首 · 共 ' + Sound.TRACKS.length + ' 首</b><i>' + esc(track.instrument) + ' · 现场合成</i></span>' +
          '<span class="mn-orn">' + POEM_ORN + '</span>' +
          '<span class="mn-seal">' + sealChar + '</span>' +
        '</button>' +
        '<div class="music-controls">' +
          '<button class="round-btn" data-action="music-prev" aria-label="上一首">' + icon('back') + '</button>' +
          '<button class="btn primary music-play" data-action="music-toggle">' + (playing ? '暂停' : '播放') + '</button>' +
          '<button class="round-btn" data-action="music-next" aria-label="下一首">' + icon('chev') + '</button>' +
        '</div>' +
        '<div class="timer-row"><span>定时关闭</span>' +
          [15, 30, 60].map(function (m) {
            return '<button class="chip' + (App.musicTimerMinutes === m ? ' on' : '') + '" data-action="music-timer" data-min="' + m + '">' + m + ' 分钟</button>';
          }).join('') +
        '</div>' +
        '<div class="music-section-head"><span></span><b>今日曲目</b><i>03</i><span></span></div>' +
        '<div class="track-list">' +
          Sound.TRACKS.map(function (t, i) {
            return '<button class="track-row' + (i === current ? ' on' : '') + '" data-action="music-track" data-index="' + i + '">' +
              '<span class="track-no">0' + (i + 1) + '</span>' +
              '<span class="track-body"><b>' + esc(t.title) + '</b><i>' + esc(t.instrument) + ' · ' + esc(t.en) + '</i></span>' +
              (i === current && playing ? '<span class="track-live"><i></i><i></i><i></i></span>' : '<span class="track-chev">' + icon('chev') + '</span>') +
            '</button>';
          }).join('') +
        '</div>' +
        '<p class="music-foot">每一次合成都不太一样。戴上耳机，声音更轻。</p>' +
      '</div>'
    );
  }

  /* ---------- 老人端：小婉 ---------- */
  var CAT_SVG =
    '<svg class="cat-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">' +
      '<path d="M22 46c-3-14 0-25 5-32 8 5 14 12 18 20z" fill="#F2E3CC"/>' +
      '<path d="M27 38c-2-8 0-14 3-18 4 3 7 8 9 12z" fill="#E5AC8F"/>' +
      '<path d="M98 46c3-14 0-25-5-32-8 5-14 12-18 20z" fill="#E8A15C"/>' +
      '<path d="M93 38c2-8 0-14-3-18-4 3-7 8-9 12z" fill="#D98F4E"/>' +
      '<ellipse cx="60" cy="60" rx="32" ry="29" fill="#F6E7D4"/>' +
      '<path d="M73 42c8 1 14 7 15 16-6 3-13 3-18-1-4-4-4-11 3-15z" fill="#E8A15C" opacity=".55"/>' +
      '<path d="M46 36c6-3 13-4 19-2-6 3-13 4-19 2z" fill="#E8A15C" opacity=".45"/>' +
      '<ellipse cx="48" cy="60" rx="3.6" ry="4.3" fill="#2A2622"/>' +
      '<ellipse cx="72" cy="60" rx="3.6" ry="4.3" fill="#2A2622"/>' +
      '<circle cx="49.4" cy="58.4" r="1.2" fill="#FFF8ED"/>' +
      '<circle cx="73.4" cy="58.4" r="1.2" fill="#FFF8ED"/>' +
      '<circle cx="38" cy="69" r="4.6" fill="#E9B27C" opacity=".45"/>' +
      '<circle cx="82" cy="69" r="4.6" fill="#E9B27C" opacity=".45"/>' +
      '<path d="M57.6 67h4.8L60 69.9z" fill="#C97B5E"/>' +
      '<path d="M60 70.6c-1.4 2.6-5.4 2.6-7 .4M60 70.6c1.4 2.6 5.4 2.6 7 .4" stroke="#8C5C46" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M30 61c-6-1.5-11-1.5-16 0M31 67c-5 1-9.5 3-13 6" stroke="#B99B78" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M90 61c6-1.5 11-1.5 16 0M89 67c5 1 9.5 3 13 6" stroke="#B99B78" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M22 120c2-21 17-32 38-32s36 11 38 32z" fill="#3E6B57"/>' +
      '<path d="M52 88h16l-3 9h-10z" fill="#F3E4CB"/>' +
      '<path d="M42 92c11 5 25 5 36 0l-2 8c-10 4-22 4-32 0z" fill="#8A6248"/>' +
      '<circle cx="60" cy="103" r="5.2" fill="#E7B27E"/>' +
      '<path d="M56.8 103h6.4" stroke="#8A6432" stroke-width="1.4" stroke-linecap="round"/>' +
      '<circle cx="60" cy="105.6" r="1.2" fill="#8A6432"/>' +
      '<path d="M38 38c0-13 9.6-21 22-21s22 8 22 21z" fill="#35574B"/>' +
      '<rect x="34.5" y="31" width="51" height="7" rx="3.5" fill="#24382F"/>' +
      '<path d="M39 34.5h42" stroke="#A77B58" stroke-width="1.3" opacity=".85"/>' +
      '<path d="M60 17.5v-2" stroke="#A77B58" stroke-width="1.6"/>' +
      '<circle cx="60" cy="11.5" r="3.6" fill="#8A6248"/>' +
    '</svg>';

  function catAvatar(cls) {
    return '<span class="cat-avatar ' + (cls || '') + '">' + CAT_SVG + '</span>';
  }

  function viewChat() {
    var messages = App.data.chat || [];
    var speechOn = App.data.settings.speech;
    var hasChat = messages.length > 0;
    return (
      '<div class="page chat-page">' +
        topbar({ back: '/elder/sishi', right: '<button class="chip' + (speechOn ? ' on' : '') + '" data-action="toggle-speech">朗读 ' + (speechOn ? '开' : '关') + '</button>' }) +
        '<div class="chat-shell">' +
          '<header class="chat-head">' +
            '<span class="chat-head-avatar">' + catAvatar('sm') + '</span>' +
            '<div class="chat-head-copy"><b>小婉</b><i>在呢，慢慢说</i></div>' +
            '<div class="dialect-row chat-dialects">' +
              [['mandarin', '普通话'], ['cantonese', '粤语'], ['sichuan', '四川话']].map(function (d) {
                return '<button class="chip' + (dialect() === d[0] ? ' on' : '') + '" data-action="dialect" data-value="' + d[0] + '">' + d[1] + '</button>';
              }).join('') +
            '</div>' +
          '</header>' +
          '<div class="chat-stream' + (hasChat ? ' has-chat' : '') + '" id="chat-stream">' +
            (hasChat ? messages.map(chatBubble).join('') :
              '<div class="chat-empty">' +
                '<div class="chat-empty-cat">' + catAvatar('xl') + '</div>' +
                '<h1>今天想聊点什么？</h1>' +
                '<p>点一句想说的，或者按麦克风慢慢说。</p>' +
              '</div>') +
            (App.chatPending ? '<div class="bubble-row bot"><span class="bubble-avatar">' + catAvatar('xs') + '</span><div class="bubble typing"><i></i><i></i><i></i></div></div>' : '') +
          '</div>' +
          '<div class="chat-topics">' +
            Chat.topics(dialect()).map(function (t) {
              return '<button class="chip" data-action="chat-topic" data-text="' + esc(t) + '">' + esc(t) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="chat-bar">' +
            '<button class="mic-big" data-action="chat-mic">' + icon('mic') + '<span>点一下说话</span></button>' +
            '<input id="chat-input" class="chat-input" placeholder="说点什么，我在听…" autocomplete="off" />' +
            '<button class="send-btn" data-action="send-chat" aria-label="发送">' + icon('send') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function chatBubble(m) {
    if (m.role === 'user') {
      return '<div class="bubble-row me"><div class="bubble me">' + esc(m.text) + '</div></div>';
    }
    return '<div class="bubble-row bot"><span class="bubble-avatar">' + catAvatar('xs') + '</span><div class="bubble bot">' + esc(m.text) + '</div></div>';
  }

  /* ---------- 老人端：我的 ---------- */
  function fontLabel(value) {
    if (value <= 94) return '小一点';
    if (value <= 108) return '刚刚好';
    if (value <= 122) return '大一些';
    return '很大';
  }

  function viewMe() {
    var s = App.data.settings;
    var scale = s.fontScale || 100;
    return (
      '<div class="page me-page">' +
        topbar({}) +
        '<div class="profile-card">' +
          '<div class="profile-avatar">' + esc((App.data.profile.name || '王').slice(0, 1)) + '</div>' +
          '<div class="profile-body"><h2>' + esc(App.data.profile.name) + '</h2><p>' + App.data.profile.age + ' 岁 · 爱听戏，也爱听小婉说话</p></div>' +
          '<button class="chip" data-action="role-switch">切换家人端</button>' +
        '</div>' +
        '<section class="setting-card">' +
          '<div class="setting-row"><div class="setting-label">字号</div><div class="setting-sub">拖住拉环，调到眼睛舒服为止</div></div>' +
          '<div class="font-slider">' +
            '<span class="fs-cap min">A</span>' +
            '<input id="font-range" type="range" min="90" max="135" step="1" value="' + scale + '" aria-label="调整字号" />' +
            '<span class="fs-cap max">A</span>' +
          '</div>' +
          '<div class="font-scale-note"><span class="font-dot"></span><b id="font-value">' + fontLabel(scale) + '</b><span id="font-percent">' + scale + '%</span></div>' +
        '</section>' +
        '<section class="setting-card">' +
          '<div class="setting-row"><div><div class="setting-label">小婉的口音</div><div class="setting-sub">普通话、粤语、四川话</div></div></div>' +
          '<div class="dialect-row">' +
            [['mandarin', '普通话'], ['cantonese', '粤语'], ['sichuan', '四川话']].map(function (d) {
              return '<button class="chip' + (s.dialect === d[0] ? ' on' : '') + '" data-action="dialect" data-value="' + d[0] + '">' + d[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="switch-row"><span>声音</span><button class="switch' + (s.sound ? ' on' : '') + '" data-action="toggle-sound" aria-label="声音"></button></div>' +
          '<div class="switch-row"><span>朗读</span><button class="switch' + (s.speech ? ' on' : '') + '" data-action="toggle-speech" aria-label="朗读"></button></div>' +
        '</section>' +
        '<section class="setting-card">' +
          '<button class="link-row" data-action="go" data-href="/elder/meds"><span>' + icon('pill') + '今日用药</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="go" data-href="/elder/health"><span>' + icon('heart') + '身体记录</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="go" data-href="/elder/memories"><span>' + icon('photo') + '我的回忆</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="go" data-href="/elder/story"><span>' + icon('story') + '老故事</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="about"><span>' + icon('leaf') + '关于晚晴</span>' + icon('chev') + '</button>' +
        '</section>' +
        '<button class="btn ghost danger" data-action="reset">清空演示数据</button>' +
        '<p class="fineprint">晚晴 · 演示版<br/>记录只存在这台设备上</p>' +
      '</div>'
    );
  }

  /* ---------- 老人端：睡眠 ---------- */
  /* ---------- 老人端：竹 · 安睡 ---------- */
  var SLEEP_SCENES = [
    { id: 'moon', name: '月下竹影', sub: '月亮挂在竹梢上，风很轻。' },
    { id: 'rain', name: '雨落窗棂', sub: '雨点轻轻敲窗，一下，又一下。' },
    { id: 'sea', name: '海上月出', sub: '一浪一浪，慢慢退回去。' }
  ];

  var SLEEP_SOUNDS = [
    { id: 'rain', name: '雨声', sub: '细细的雨' },
    { id: 'wave', name: '海浪', sub: '一浪一浪' },
    { id: 'pine', name: '竹风', sub: '风吹竹林' }
  ];

  function sceneInfo(id) {
    for (var i = 0; i < SLEEP_SCENES.length; i += 1) {
      if (SLEEP_SCENES[i].id === id) return SLEEP_SCENES[i];
    }
    return SLEEP_SCENES[0];
  }

  function sceneArt(kind) {
    var k = kind || 'moon';
    if (k === 'rain') {
      return (
        '<div class="scene scene-rain" aria-hidden="true">' +
          '<div class="rain-fall"></div>' +
          '<div class="rain-window"><i></i><i></i><i></i><i></i></div>' +
          '<div class="rain-sill"></div>' +
        '</div>'
      );
    }
    if (k === 'sea') {
      return (
        '<div class="scene scene-sea" aria-hidden="true">' +
          '<div class="sea-moon"></div>' +
          '<div class="sea-shine"></div>' +
          '<svg class="sea-waves" viewBox="0 0 400 140" preserveAspectRatio="none">' +
            '<path class="wave w1" d="M0 52c34-14 66 14 100 6s66-26 100-16 66 26 100 18 66-24 100-18v98H0z"/>' +
            '<path class="wave w2" d="M0 78c38-16 72 12 110 4s72-24 110-14 72 24 110 16 50-14 70-12v68H0z"/>' +
            '<path class="wave w3" d="M0 102c44-12 84 10 128 4s84-18 128-10 84 18 144 12v32H0z"/>' +
          '</svg>' +
        '</div>'
      );
    }
    return (
      '<div class="scene scene-moon" aria-hidden="true">' +
        '<div class="moon-orb"></div>' +
        '<div class="moon-cloud c1"></div>' +
        '<div class="moon-cloud c2"></div>' +
        '<svg class="bamboo-silhouette" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice">' +
          '<path d="M52 240V66M76 240V34M104 240V96" stroke="#2F5541" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M52 150c-18-6-30-18-36-34M76 112c16-10 26-24 30-42M104 168c18-4 30-12 38-24M76 176c-16-4-28-12-36-24" stroke="#2F5541" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M40 116c-12-10-18-22-18-36 14 2 26 12 30 26M106 70c4-16 14-26 28-30-2 16-10 28-24 34M142 144c12-6 24-6 34 0-10 10-22 12-34 6" fill="#2F5541" opacity=".7"/>' +
          '<path d="M0 214c60-18 120-14 180 2s140 18 220-4v28H0z" fill="#2F5541" opacity=".22"/>' +
        '</svg>' +
        '<div class="scene-ground"></div>' +
      '</div>'
    );
  }

  function sleepTimerLabel() {
    if (!App.sleepTimerEnd) return App.ambienceKind ? '一直放着' : (App.sleeping ? '安静睡' : '还没开声音');
    var minutes = Math.max(0, Math.ceil((App.sleepTimerEnd - Date.now()) / 60000));
    return '还有 ' + minutes + ' 分钟';
  }

  function viewSleep() {
    var scene = sceneInfo(App.data.settings.sleepScene || 'moon');
    var log = (App.data.sleep || [])[0];
    if (App.sleeping) {
      var soundName = App.ambienceKind ? (App.ambienceKind === 'rain' ? '雨声' : App.ambienceKind === 'wave' ? '海浪' : '竹风') : '安静';
      return (
        '<div class="sleep-mode">' +
          '<div class="sleep-mode-scene">' + sceneArt(scene.id) + '</div>' +
          '<div class="sleep-mode-body">' +
            '<p class="eyebrow">竹 · 安睡</p>' +
            '<h1>晚安，' + esc(App.data.profile.name) + '。</h1>' +
            '<p class="sleep-mode-sub">' + esc(scene.sub) + '<br/>' + soundName + '陪着您，慢慢睡。</p>' +
            '<div class="sleep-mode-timer" id="sleep-left">' + sleepTimerLabel() + '</div>' +
            '<div class="sleep-mode-actions">' +
              '<button class="btn ghost small" data-action="sleep-help">需要帮忙？</button>' +
              '<button class="sleep-wake" data-action="sleep-wake">我醒了</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="page sleep-page">' +
        topbar({ back: '/elder/sishi', right: '<button class="chip" data-action="sleep-log">' + (log ? '昨晚记录' : '记昨晚') + '</button>' }) +
        '<div class="page-head compact sleep-head"><p class="eyebrow">竹 · 安睡</p><h1>把灯关小，慢慢睡。</h1><p class="page-sub">不检测睡眠。听点声音，跟着呼吸，松下来就好。</p></div>' +
        '<div class="sleep-hero-card">' +
          '<div class="sleep-scene">' + sceneArt(scene.id) + '</div>' +
          '<div class="sleep-hero-copy">' +
            '<p class="eyebrow">今晚 · ' + Store.cnDate() + '</p>' +
            '<h2>' + esc(scene.name) + '</h2>' +
            '<p>' + esc(scene.sub) + '</p>' +
            '<div class="sleep-hero-actions">' +
              '<button class="btn primary" data-action="sleep-start">睡吧，陪我一会儿</button>' +
              '<button class="btn ghost" data-action="sleep-log">' + (log ? '看昨晚记录' : '记昨晚') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<section class="sleep-block">' +
          '<div class="block-head"><h2>今晚的画面</h2><span>换一个，心里静一点</span></div>' +
          '<div class="scene-picker">' +
            SLEEP_SCENES.map(function (s) {
              return '<button class="scene-chip' + (scene.id === s.id ? ' on' : '') + '" data-action="sleep-scene" data-kind="' + s.id + '">' +
                '<span class="scene-thumb">' + sceneArt(s.id) + '</span><b>' + s.name + '</b></button>';
            }).join('') +
          '</div>' +
        '</section>' +
        '<section class="sleep-block">' +
          '<div class="block-head"><h2>助眠声景</h2><span>雨声、海浪、竹风，现场生成</span></div>' +
          '<div class="sound-grid">' +
            SLEEP_SOUNDS.map(function (s) {
              return '<button class="sound-card' + (App.ambienceKind === s.id ? ' on' : '') + '" data-action="sleep-sound" data-kind="' + s.id + '">' +
                '<span>' + icon(s.id === 'wave' ? 'wave' : 'music') + '</span><b>' + s.name + '</b><i>' + s.sub + '</i></button>';
            }).join('') +
          '</div>' +
          '<div class="timer-row"><span>定时关闭</span>' +
            [15, 30, 60].map(function (m) {
              return '<button class="chip' + (App.sleepTimerMinutes === m ? ' on' : '') + '" data-action="sleep-timer" data-min="' + m + '">' + m + ' 分钟</button>';
            }).join('') +
            '<button class="chip' + (!App.sleepTimerMinutes ? ' on' : '') + '" data-action="sleep-timer" data-min="0">一直放着</button>' +
          '</div>' +
        '</section>' +
        '<section class="sleep-block">' +
          '<div class="block-head"><h2>呼吸与放松</h2><span>跟着做，不用使劲</span></div>' +
          '<div class="relax-list">' +
            '<button class="relax-card" data-action="relax-breath" data-kind="478">' +
              '<span class="relax-num">4·7·8</span>' +
              '<span class="relax-copy"><b>慢慢呼吸</b><i>吸 4 秒，停 7 秒，呼 8 秒</i></span>' +
              '<span class="relax-go">开始</span>' +
            '</button>' +
            '<button class="relax-card" data-action="relax-breath" data-kind="446">' +
              '<span class="relax-num">4·4·6</span>' +
              '<span class="relax-copy"><b>轻一点呼吸</b><i>吸 4 秒，停 4 秒，呼 6 秒</i></span>' +
              '<span class="relax-go">开始</span>' +
            '</button>' +
            '<button class="relax-card scan" data-action="relax-scan">' +
              '<span class="relax-num">' + icon('scan') + '</span>' +
              '<span class="relax-copy"><b>身体扫描</b><i>跟着声音，从头顶松到脚趾</i></span>' +
              '<span class="relax-go">开始</span>' +
            '</button>' +
          '</div>' +
        '</section>' +
        '<section class="sleep-block">' +
          '<div class="block-head"><h2>昨晚睡得怎么样</h2><button class="chip" data-action="sleep-log">' + (log ? '再记一次' : '记一下') + '</button></div>' +
          (log
            ? '<div class="sleep-record"><b>' + esc(log.quality) + '</b><span>醒 ' + esc(log.wakeups) + ' 次 · ' + esc(log.dreams) + '</span><i>' + esc(log.dk) + '</i></div>'
            : '<p class="muted">三个小问题：睡得好不好、做没做梦、醒了几次。</p>') +
        '</section>' +
        '<section class="sleep-block">' +
          '<div class="block-head"><h2>还想听点别的</h2><span>在新页面打开</span></div>' +
          '<div class="external-list">' +
            '<a class="external-row" href="https://search.bilibili.com/all?keyword=%E5%8A%A9%E7%9C%A0%E9%9B%A8%E5%A3%B0" target="_blank" rel="noopener">' +
              '<span class="external-badge">B</span><span class="external-copy"><b>B 站 · 助眠雨声</b><i>真实的雨声、白噪音视频</i></span>' + icon('chev') +
            '</a>' +
            '<a class="external-row" href="https://www.ximalaya.com/search/%E5%8A%A9%E7%9C%A0" target="_blank" rel="noopener">' +
              '<span class="external-badge warm">喜</span><span class="external-copy"><b>喜马拉雅 · 助眠电台</b><i>人声引导、睡前故事</i></span>' + icon('chev') +
            '</a>' +
          '</div>' +
          '<p class="external-note">外部内容，会在新页面打开。看完按返回，就回到晚晴。</p>' +
        '</section>' +
      '</div>'
    );
  }

  /* ---------- 老人端：菊 · 听戏 ---------- */
  var OPERA_CHANNELS = [
    {
      id: 'jingju', char: '京', name: '京剧', en: 'JINGJU OPERA',
      piece: '皮黄 · 一段', desc: '生旦净丑，锣鼓一响，戏就开了。',
      file: 'assets/opera/opera-c.mp3', credit: 'xserra · CC BY 4.0',
      lines: []
    },
    {
      id: 'huangmei', char: '黄', name: '黄梅戏', en: 'HUANGMEI OPERA',
      piece: '天仙配 · 树上的鸟儿成双对', desc: '采茶调出身，词好懂，腔软糯。',
      file: '', credit: '',
      lines: ['树上的鸟儿成双对，', '绿水青山带笑颜。']
    },
    {
      id: 'yueju', char: '越', name: '越剧', en: 'YUEJU OPERA',
      piece: '梁祝 · 十八相送', desc: '吴侬软语，多是才子佳人。',
      file: '', credit: '',
      lines: ['书房门前一枝梅，', '树上鸟儿对打对。']
    },
    {
      id: 'kunqu', char: '昆', name: '昆曲', en: 'KUNQU OPERA',
      piece: '牡丹亭 · 游园', desc: '水磨腔，一个字能转出几个弯。',
      file: '', credit: '',
      lines: ['原来姹紫嫣红开遍，', '似这般都付与断井颓垣。']
    },
    {
      id: 'live', char: '拾', name: '戏台拾音', en: 'FIELD RECORDING',
      piece: '开锣 · 过门', desc: '台下现场，锣鼓点、叫好声，都在里头。',
      file: 'assets/opera/opera-a.mp3', file2: 'assets/opera/opera-b.mp3',
      credit: 'thegreatbelow、bodawei · CC0', lines: []
    }
  ];

  function currentOpera() {
    for (var i = 0; i < OPERA_CHANNELS.length; i += 1) {
      if (OPERA_CHANNELS[i].id === App.operaId) return OPERA_CHANNELS[i];
    }
    return OPERA_CHANNELS[0];
  }

  function operaFile() {
    var channel = currentOpera();
    if (channel.id === 'live') return App.operaLive === 1 ? channel.file2 : channel.file;
    return channel.file;
  }

  var operaAudio = null;
  var operaBlobUrls = {};
  var operaBlobStatus = {};

  function prepareOperaFile(file) {
    if (!file || operaBlobUrls[file] || operaBlobStatus[file] === 'loading') return;
    operaBlobStatus[file] = 'loading';
    updateOperaStatus();
    fetch(file)
      .then(function (res) { return res.ok ? res.blob() : null; })
      .then(function (blob) {
        if (blob) {
          operaBlobUrls[file] = URL.createObjectURL(blob);
          operaBlobStatus[file] = 'ready';
        } else {
          operaBlobStatus[file] = 'error';
        }
        updateOperaStatus();
        if (operaBlobUrls[file] && App.operaPendingPlay && App.route.name === 'elder-opera') {
          App.operaPendingPlay = false;
          toggleOpera();
        }
      })
      .catch(function () {
        operaBlobStatus[file] = 'error';
        updateOperaStatus();
      });
  }

  function updateOperaStatus() {
    var el = document.getElementById('opera-status');
    if (!el) return;
    var file = operaFile();
    var status = file ? operaBlobStatus[file] : '';
    if (status === 'loading') {
      el.textContent = '音源准备中，稍等一下';
      el.hidden = false;
    } else if (status === 'error') {
      el.textContent = '网络有点慢，点了会边下边放';
      el.hidden = false;
    } else {
      el.textContent = '';
      el.hidden = true;
    }
    if (!App.operaPlaying) updateOperaUI(false);
  }

  function ensureOperaAudio() {
    if (operaAudio) return operaAudio;
    operaAudio = new root.Audio();
    operaAudio.preload = 'auto';
    operaAudio.setAttribute('playsinline', '');
    operaAudio.style.display = 'none';
    document.body.appendChild(operaAudio);
    operaAudio.addEventListener('timeupdate', function () {
      var bar = document.getElementById('opera-progress');
      var time = document.getElementById('opera-time');
      if (!bar || !time) return;
      var total = operaAudio.duration || 38;
      bar.style.width = Math.min(100, (operaAudio.currentTime / total) * 100) + '%';
      time.textContent = formatSeconds(operaAudio.currentTime);
    });
    operaAudio.addEventListener('ended', function () {
      App.operaPlaying = false;
      updateOperaUI(false);
      var bar = document.getElementById('opera-progress');
      var time = document.getElementById('opera-time');
      if (bar) bar.style.width = '0%';
      if (time) time.textContent = '00:00';
    });
    return operaAudio;
  }

  function operaPlayIcon(playing) {
    if (playing) return '<span class="pause-bars"><i></i><i></i></span>';
    var file = operaFile();
    if (file && operaBlobStatus[file] === 'loading') return '<span class="opera-spinner"></span>';
    return '<span class="play-tri"></span>';
  }

  function updateOperaUI(playing) {
    var btn = document.querySelector('.opera-play-center') || document.querySelector('.opera-play');
    if (btn) {
      btn.classList.toggle('on', playing);
      btn.innerHTML = operaPlayIcon(playing);
    }
    var disc = document.querySelector('.opera-disc-big') || document.querySelector('.opera-disc');
    if (disc) disc.classList.toggle('spin', playing);
    var liveLabel = document.querySelector('.opera-track-dark.on .ot-go') || document.querySelector('.opera-track.on .opera-track-go');
    if (liveLabel) liveLabel.textContent = playing ? '正在放' : '听这段';
  }

  function stopOpera() {
    if (!operaAudio) return;
    try {
      operaAudio.pause();
      operaAudio.currentTime = 0;
    } catch (e) {}
    App.operaPlaying = false;
    App.operaPendingPlay = false;
    updateOperaUI(false);
  }

  function toggleOpera() {
    var file = operaFile();
    if (!file) {
      toast('这一折的音源还在置办，先听听戏文');
      return;
    }
    var audio = ensureOperaAudio();
    if (App.operaPlaying && !audio.paused) {
      audio.pause();
      App.operaPlaying = false;
      updateOperaUI(false);
      return;
    }
    if (!operaBlobUrls[file]) {
      prepareOperaFile(file);
      if (operaBlobStatus[file] === 'loading') {
        App.operaPendingPlay = true;
        toast('音源马上就好');
        return;
      }
    }
    var target = operaBlobUrls[file] || new URL(file, root.location.href).href;
    if (audio.src !== target) {
      audio.src = target;
    }
    App.operaPlaying = true;
    updateOperaUI(true);
    var promise = audio.play();
    if (promise && promise.catch) {
      promise.catch(function (error) {
        App.operaPlaying = false;
        updateOperaUI(false);
        toast(error && error.name === 'NotAllowedError' ? '音源好了，点一下播放' : '这台设备暂时放不出声音');
      });
    }
  }

  function formatSeconds(seconds) {
    var s = Math.max(0, Math.ceil(seconds));
    var m = Math.floor(s / 60);
    var rest = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (rest < 10 ? '0' : '') + rest;
  }

  function viewOpera() {
    var channel = currentOpera();
    var playing = !!App.operaPlaying;
    var file = operaFile();
    if (file) prepareOperaFile(file);
    var statusText = file && operaBlobStatus[file] === 'loading' ? '音源准备中，稍等一下'
      : file && operaBlobStatus[file] === 'error' ? '网络有点慢，点了会边下边放' : '';
    var playIcon = playing
      ? '<span class="pause-bars"><i></i><i></i></span>'
      : (file && operaBlobStatus[file] === 'loading' ? '<span class="opera-spinner"></span>' : '<span class="play-tri"></span>');
    var searchUrl = 'https://search.bilibili.com/all?keyword=' + encodeURIComponent(channel.name + ' ' + channel.piece);
    return (
      '<div class="page opera-page">' +
        '<div class="opera-theater">' +
          '<header class="opera-top">' +
            '<button class="back-btn light" data-action="go" data-href="/elder/sishi">' + icon('back') + '<span>返回</span></button>' +
            '<span class="opera-top-title">晚晴 · 戏园</span>' +
            '<span class="opera-top-seal">戏</span>' +
          '</header>' +
          '<div class="opera-genres">' +
            OPERA_CHANNELS.map(function (item) {
              return '<button class="opera-chip' + (item.id === channel.id ? ' on' : '') + '" data-action="opera-genre" data-id="' + item.id + '">' +
                '<i>' + item.char + '</i><span>' + item.name + '</span></button>';
            }).join('') +
          '</div>' +
          '<div class="opera-center">' +
            '<div class="opera-disc-big' + (playing ? ' spin' : '') + '">' +
              '<img src="assets/music.jpg" alt="" />' +
              '<span class="opera-disc-ring"></span>' +
              '<button class="opera-play-center' + (playing ? ' on' : '') + '" data-action="opera-toggle" aria-label="播放戏曲">' + playIcon + '</button>' +
            '</div>' +
            '<p class="opera-en">' + esc(channel.name) + ' · ' + esc(channel.en) + '</p>' +
            '<h1 class="opera-piece">' + esc(channel.piece) + '</h1>' +
            '<p class="opera-desc">' + esc(channel.desc) + '</p>' +
            (channel.lines && channel.lines.length
              ? '<blockquote class="opera-lines-dark">' + channel.lines.map(function (line) { return '<p>' + line + '</p>'; }).join('') + '</blockquote>'
              : '') +
            (file
              ? '<div class="opera-player-dark">' +
                  '<div class="opera-trackbar">' +
                    '<div class="opera-progress"><i id="opera-progress"></i></div>' +
                    '<span class="opera-time" id="opera-time">00:00</span>' +
                  '</div>' +
                  '<p class="opera-status" id="opera-status"' + (statusText ? '' : ' hidden') + '>' + statusText + '</p>' +
                '</div>'
              : '<div class="opera-pending-dark"><span>这一折的音源还在置办。</span>' +
                  '<button class="btn ghost small" data-action="opera-read">听戏文</button></div>') +
            (channel.credit ? '<p class="opera-credit">录音：' + esc(channel.credit) + '</p>' : '') +
            '<a class="opera-search" href="' + searchUrl + '" target="_blank" rel="noopener">去 B 站找这一折 ' + icon('chev') + '</a>' +
          '</div>' +
          (channel.id === 'live'
            ? '<div class="opera-tracks-dark">' +
                [0, 1].map(function (i) {
                  var on = App.operaLive === i;
                  return '<button class="opera-track-dark' + (on ? ' on' : '') + '" data-action="opera-live" data-index="' + i + '">' +
                    '<span class="ot-no">0' + (i + 1) + '</span>' +
                    '<span class="ot-name">' + (i === 0 ? '第一段 · 开锣' : '第二段 · 过门') + '<i>戏台现场拾音</i></span>' +
                    '<span class="ot-go">' + (on && playing ? '正在放' : '听这段') + '</span>' +
                  '</button>';
                }).join('') +
              '</div>'
            : '') +
          '<p class="opera-note">京剧与戏台拾音来自开放授权录音，每段约三十秒，是现场片段，不是名家唱片。黄梅戏、越剧、昆曲先看戏文、听介绍，点上面的按钮去 B 站看全本。</p>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- 老人端：身体 ---------- */
  function viewHealth() {
    var list = (App.data.vitals || []).slice(0, 8);
    return (
      '<div class="page health-page">' +
        topbar({ back: '/elder/today' }) +
        '<div class="page-head compact"><p class="eyebrow">记一笔身体</p><h1>今天的身体</h1><p class="page-sub">说不清就按着说，我帮您记。</p></div>' +
        '<button class="voice-record" data-action="health-mic">' + icon('mic') + '<span>点一下说：血压 135 85，头有点晕</span></button>' +
        '<div class="health-form">' +
          '<div class="field-row"><label>血压</label><input id="v-sys" inputmode="numeric" placeholder="高压" /> <span>/</span> <input id="v-dia" inputmode="numeric" placeholder="低压" /></div>' +
          '<div class="field-row"><label>血糖</label><input id="v-glu" inputmode="decimal" placeholder="mmol/L" /></div>' +
          '<div class="field-row"><label>体重</label><input id="v-weight" inputmode="decimal" placeholder="公斤" /></div>' +
          '<div class="field-row"><label>感觉</label><input id="v-note" placeholder="今天怎么样？" /></div>' +
          '<button class="btn primary wide" data-action="health-save">记下来</button>' +
        '</div>' +
        '<div class="chart-card">' + bpChart(App.data.vitals) + '</div>' +
        '<div class="record-list">' +
          (list.length ? list.map(function (v) {
            return '<div class="record-row"><span class="record-date">' + esc(v.dk) + '</span><b>' + (v.sys ? v.sys + '/' + v.dia : v.glu ? '血糖 ' + v.glu : v.weight ? '体重 ' + v.weight : '记录') + '</b><i>' + esc(v.note || '') + '</i></div>';
          }).join('') : '<p class="muted">还没有记录，说一句就好。</p>') +
        '</div>' +
      '</div>'
    );
  }

  function bpChart(vitals) {
    var points = (vitals || []).filter(function (v) { return v.sys; }).slice(0, 7).reverse();
    if (points.length < 2) return '<div class="chart-empty"><h3>血压变化</h3><p>再记两次，就能看到变化。</p></div>';
    var max = 180, min = 90;
    var w = 560, h = 140, pad = 20;
    var step = (w - pad * 2) / (points.length - 1);
    var pts = points.map(function (v, i) {
      var y = h - pad - ((Number(v.sys) - min) / (max - min)) * (h - pad * 2);
      return (pad + i * step).toFixed(1) + ',' + Math.max(8, Math.min(h - 8, y)).toFixed(1);
    }).join(' ');
    return '<div class="chart"><h3>最近血压</h3><svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none"><polyline points="' + pts + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="chart-labels"><span>' + points[0].sys + '/' + points[0].dia + '</span><span>' + points[points.length - 1].sys + '/' + points[points.length - 1].dia + '</span></div></div>';
  }

  /* ---------- 老人端：回忆 ---------- */
  function viewMemories() {
    var list = App.data.memories || [];
    return (
      '<div class="page memories-page">' +
        topbar({ back: '/elder/today' }) +
        '<div class="page-head compact"><p class="eyebrow">回忆</p><h1>留个念想</h1><p class="page-sub">拍张照、写句话，给以后看。</p></div>' +
        '<button class="btn primary wide" data-action="add-memory">' + icon('plus') + ' 拍一张 / 选一张</button>' +
        (list.length
          ? '<div class="memory-grid">' + list.map(function (m) {
              return '<button class="memory-card" data-action="memory-open" data-id="' + m.id + '">' +
                (m.photo ? '<img src="' + m.photo + '" alt="" />' : '<span class="memory-placeholder">' + icon('photo') + '</span>') +
                '<span class="memory-title">' + esc(m.title || '一段回忆') + '</span><span class="memory-date">' + esc(m.dk) + '</span>' +
              '</button>';
            }).join('') + '</div>'
          : '<div class="empty-card"><div class="empty-seal">' + icon('photo') + '</div><h2>还没有念想</h2><p>今天拍一张，或者写一句话。</p></div>') +
      '</div>'
    );
  }

  /* ---------- 老人端：故事 ---------- */
  var STORIES = [
    {
      era: '五六十年代', title: '胡同里的冬天', line: '煤球炉、白菜、爆米花',
      text: '那时候北京的冬天，家家户户都囤白菜。窗台上摆着一排冻柿子，屋里生着煤球炉子，炉边烤着馒头片。胡同口一响爆米花机，孩子们就拎着玉米跑去排队。您那时候，最盼的是不是也是这一声？'
    },
    {
      era: '七八十年代', title: '弄堂里的收音机', line: '缝纫机、大白兔、外滩',
      text: '上海的弄堂一到傍晚就热闹。谁家有一台收音机，门口就围一圈人。缝纫机嗒嗒响，桌上放着一小包大白兔，舍不得一次吃完。礼拜天去外滩走一走，就算出过远门了。您还记得那时候的弄堂吗？'
    },
    {
      era: '九十年代', title: '南下的绿皮火车', line: '蛇皮袋、工厂、第一台彩电',
      text: '九十年代，很多人提着蛇皮袋南下。绿皮火车要走一天一夜，车厢里都是方便面的味道。到了工厂，第一次领工资，先给家里寄一点，再攒钱买一台彩电。那时候的您，是不是也在其中？'
    }
  ];

  function viewStory() {
    return (
      '<div class="page story-page">' +
        topbar({ back: '/elder/today' }) +
        '<div class="page-head compact"><p class="eyebrow">老故事</p><h1>听一段，聊一段。</h1><p class="page-sub">按年代讲，讲完接着聊您那时候。</p></div>' +
        '<div class="story-list">' +
          STORIES.map(function (s, i) {
            return '<button class="story-card" data-action="go" data-href="/elder/story/' + i + '">' +
              '<span class="story-era">' + s.era + '</span><b>' + s.title + '</b><i>' + s.line + '</i><span class="chev">' + icon('chev') + '</span></button>';
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function viewStoryDetail(id) {
    var s = STORIES[id] || STORIES[0];
    return (
      '<div class="page story-detail">' +
        topbar({ back: '/elder/story' }) +
        '<div class="story-paper">' +
          '<p class="eyebrow">' + s.era + '</p><h1>' + s.title + '</h1>' +
          '<p class="story-text">' + s.text + '</p>' +
          '<div class="story-actions">' +
            '<button class="btn primary" data-action="story-play" data-id="' + id + '">' + icon('speaker') + ' 听小婉讲</button>' +
            '<button class="btn ghost" data-action="story-chat" data-id="' + id + '">接着聊</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- 子女端：今天 ---------- */
  function viewChildToday() {
    var dk = Store.dateKey();
    var doses = Store.dosesFor(App.data, dk);
    var taken = doses.filter(function (d) { return d.taken; }).length;
    var next = Store.nextDose(App.data);
    var mood = App.data.mood[dk] || '还没记';
    var lastVital = (App.data.vitals || [])[0];
    var lastPain = (App.data.pains || [])[0];
    var lastSos = (App.data.sos || [])[0];
    var hints = (App.data.hints || []).filter(function (h) { return h.dk === dk; });
    var missHints = hints.filter(function (h) { return h.type === 'miss'; });
    var pct = doses.length ? Math.round(taken / doses.length * 100) : 0;
    return (
      '<div class="page child-page">' +
        topbar({ right: '<button class="chip" data-action="role-switch">长辈端</button>' }) +
        '<div class="child-head"><p class="eyebrow">晚晴 · 家人</p><h1>' + esc(App.data.profile.name) + '今天</h1><p class="page-sub">看一眼就好，不用一直盯着。</p></div>' +
        '<section class="parent-card">' +
          '<div class="parent-avatar">' + esc((App.data.profile.name || '王').slice(0, 1)) + '</div>' +
          '<div class="parent-body"><b>' + esc(App.data.profile.name) + '</b><i>' + evesc(App.data.profile.relation) + ' · ' + App.data.profile.age + ' 岁</i></div>' +
          '<span class="connected">已连接</span>' +
        '</section>' +
        '<section class="ring-card">' +
          '<div class="ring" style="--pct:' + pct + '"><span><b>' + taken + '/' + doses.length + '</b><i>今天已吃</i></span></div>' +
          '<div class="ring-copy"><h2>' + (next ? '下一顿 ' + next.dayLabel + ' ' + next.time : '今天的药都吃好了') + '</h2><p>' + (next ? next.name + ' · ' + next.dose : '可以歇一会儿') + '</p>' +
            '<div class="ring-actions"><a class="btn primary small" href="tel:' + esc(App.data.profile.phone) + '">' + icon('phone') + ' 打电话</a><button class="btn ghost small" data-action="child-note">留句话</button></div>' +
          '</div>' +
        '</section>' +
        '<section class="child-card"><div class="card-head"><h3>今天的药</h3><button class="text-link" data-action="go" data-href="/child/meds">管理</button></div>' +
          '<div class="child-med-list">' + doses.map(function (d) {
            var late = !d.taken && d.at.getTime() < Date.now() - 30 * 60000;
            return '<div class="child-med-row"><span class="cm-time">' + d.time + '</span><span class="cm-body"><b>' + esc(d.name) + '</b><i>' + esc(d.dose) + ' · ' + esc(d.instruction) + '</i></span><span class="cm-state ' + (d.taken ? 'ok' : late ? 'late' : 'wait') + '">' + (d.taken ? '已吃' : late ? '已过点' : '待吃') + '</span></div>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="child-card"><div class="card-head"><h3>今天的状态</h3></div><div class="stat-grid">' +
          '<div class="stat"><b>' + mood + '</b><i>心情</i></div>' +
          '<div class="stat"><b>' + (lastVital ? (lastVital.sys ? lastVital.sys + '/' + lastVital.dia : lastVital.weight || '—') : '—') + '</b><i>最近记录</i></div>' +
          '<div class="stat"><b>' + (missHints.length ? missHints.length + ' 次' : '—') + '</b><i>提到想您</i></div>' +
        '</div>' +
        (lastPain ? '<div class="alert-row">' + icon('heart') + '<span>今天说过「' + esc(lastPain.where || '疼') + '」，' + esc(lastPain.duration || '') + '</span></div>' : '') +
        (lastSos ? '<div class="alert-row danger">' + icon('alert') + '<span>发起过求救 · ' + new Date(Number(lastSos.ts)).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) + '</span></div>' : '') +
        '</section>' +
        '<section class="child-card"><div class="card-head"><h3>孩子留的话</h3></div>' +
          '<p class="muted">留一句话，妈打开就能看到，字很大。</p>' +
          '<button class="btn ghost wide" data-action="child-note">写一句</button>' +
        '</section>' +
      '</div>'
    );
  }

  function evesc(v) { return esc(v || ''); }

  /* ---------- 子女端：药单 ---------- */
  function viewChildMeds() {
    return (
      '<div class="page child-page">' +
        topbar({ right: '<button class="chip" data-action="role-switch">长辈端</button>' }) +
        '<div class="child-head"><p class="eyebrow">药单</p><h1>把药说清楚</h1><p class="page-sub">说一句话，老人端就有一张卡。</p></div>' +
        '<button class="voice-add" data-action="med-add-voice">' + icon('mic') + '<span><b>语音新增</b><i>每天早上八点吃一片降压药</i></span></button>' +
        '<button class="btn ghost wide" data-action="med-add">手动加一个</button>' +
        '<div class="med-manage-list">' +
          (App.data.meds.length ? App.data.meds.map(function (m) {
            return '<div class="med-manage-card">' +
              '<div class="mm-top"><div><b>' + esc(m.name) + '</b><i>' + esc(m.dose) + ' · ' + esc(m.instruction) + '</i></div>' +
                '<span class="mm-times">' + (m.times || []).join(' / ') + '</span></div>' +
              (m.note ? '<p class="mm-note">孩子留言：' + esc(m.note) + '</p>' : '') +
              '<div class="mm-actions"><button class="btn tiny" data-action="med-edit" data-id="' + m.id + '">改一改</button><button class="btn tiny ghost" data-action="med-delete" data-id="' + m.id + '">先不提醒</button></div>' +
            '</div>';
          }).join('') : '<div class="empty-card"><h2>还没有药单</h2><p>用语音说一句，或者手动加一个。</p></div>') +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- 子女端：健康 ---------- */
  function viewChildHealth() {
    var vitals = (App.data.vitals || []).slice(0, 12);
    var pains = (App.data.pains || []).slice(0, 5);
    var sleep = (App.data.sleep || []).slice(0, 3);
    return (
      '<div class="page child-page">' +
        topbar({ right: '<button class="chip" data-action="role-switch">长辈端</button>' }) +
        '<div class="child-head"><p class="eyebrow">健康</p><h1>最近的身体</h1><p class="page-sub">只是记录，不是诊断。</p></div>' +
        '<div class="chart-card">' + bpChart(App.data.vitals) + '</div>' +
        '<div class="child-card"><h3>身体记录</h3>' +
          (vitals.length ? vitals.map(function (v) {
            return '<div class="record-row"><span class="record-date">' + esc(v.dk) + '</span><b>' + (v.sys ? v.sys + '/' + v.dia : v.glu ? '血糖 ' + v.glu : v.weight ? '体重 ' + v.weight : '记录') + '</b><i>' + esc(v.note || '') + '</i></div>';
          }).join('') : '<p class="muted">还没有记录。</p>') +
        '</div>' +
        '<div class="child-card"><h3>疼过的地方</h3>' +
          (pains.length ? pains.map(function (p) {
            return '<div class="record-row"><span class="record-date">' + esc(p.dk) + '</span><b>' + esc(p.where || '疼') + '</b><i>' + esc(p.duration || '') + '</i></div>';
          }).join('') : '<p class="muted">还没有说过疼。</p>') +
        '</div>' +
        '<div class="child-card"><h3>昨晚睡得怎么样</h3>' +
          (sleep.length ? sleep.map(function (s) {
            return '<div class="record-row"><span class="record-date">' + esc(s.dk) + '</span><b>' + esc(s.quality) + '</b><i>醒 ' + esc(s.wakeups) + ' 次 · ' + esc(s.dreams) + '</i></div>';
          }).join('') : '<p class="muted">还没有记录。</p>') +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- 子女端：设置 ---------- */
  function viewChildSettings() {
    return (
      '<div class="page child-page">' +
        topbar({ right: '<button class="chip" data-action="role-switch">长辈端</button>' }) +
        '<div class="child-head"><p class="eyebrow">设置</p><h1>晚晴</h1><p class="page-sub">切换身份，就能看到两端的同一份记录。</p></div>' +
        '<div class="child-card">' +
          '<button class="link-row" data-action="role-switch"><span>切换到长辈端</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="about"><span>关于晚晴</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="reset"><span>清空演示数据</span>' + icon('chev') + '</button>' +
        '</div>' +
        '<p class="fineprint">演示版 · 记录只存在这台设备上<br/>不接穿戴设备，不做诊断。</p>' +
      '</div>'
    );
  }

  /* ---------- 面板 ---------- */
  function sheetHead(title, sub) {
    return '<div class="sheet-head"><div><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      '<button class="sheet-close" data-action="close-sheet" aria-label="关闭">' + icon('close') + '</button></div>';
  }

  function openSheet(html) {
    sheetEl.innerHTML = '<div class="sheet-mask" data-action="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    sheetEl.classList.add('open');
    sheetEl.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    sheetEl.classList.remove('open');
    sheetEl.setAttribute('aria-hidden', 'true');
    sheetEl.innerHTML = '';
  }

  function openDose(medId, time, dk) {
    var doses = Store.dosesFor(App.data, dk || Store.dateKey());
    var dose = null;
    for (var i = 0; i < doses.length; i += 1) {
      if (doses[i].medId === medId && doses[i].time === time) { dose = doses[i]; break; }
    }
    if (!dose) return;
    var taken = dose.taken
      ? '<p class="taken-line">' + icon('check') + ' 已在 ' + new Date(dose.takenAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) + ' 记下了</p>'
      : '';
    openSheet(
      sheetHead(dose.name, dose.dose + ' · ' + (dose.instruction || '按医嘱吃')) +
      '<div class="dose-time">' + (dose.dk === Store.dateKey() ? '今天' : dose.dk) + ' ' + dose.time + '</div>' +
      taken +
      (dose.note ? '<p class="sheet-note">孩子留言：' + esc(dose.note) + '</p>' +
        '<button class="btn ghost wide" data-action="play-note" data-med="' + dose.medId + '">' + icon('speaker') + ' 听孩子说</button>' : '') +
      (!dose.taken ? '<div class="sheet-actions"><button class="btn primary wide" data-action="take-dose" data-med="' + dose.medId + '" data-time="' + dose.time + '" data-dk="' + dose.dk + '">已吃</button>' +
        '<button class="btn ghost wide" data-action="snooze-dose" data-med="' + dose.medId + '" data-time="' + dose.time + '" data-dk="' + dose.dk + '">等 10 分钟</button></div>' : '')
    );
  }

  function openMedSheet(id) {
    var med = null;
    if (id) {
      for (var i = 0; i < App.data.meds.length; i += 1) {
        if (App.data.meds[i].id === id) { med = App.data.meds[i]; break; }
      }
    }
    var times = med ? (med.times || []) : [];
    var slots = ['07:30', '12:30', '18:30', '21:30'];
    times.forEach(function (t) { if (slots.indexOf(t) < 0) slots.push(t); });
    openSheet(
      sheetHead(med ? '改一改这个药' : '加一个药', '说一句话，就能生成一张卡') +
      '<button class="voice-add small" data-action="med-mic">' + icon('mic') + '<span><b>说一句</b><i>每天早上八点吃一片降压药</i></span></button>' +
      '<div class="form">' +
        '<label>药名<input id="med-name" value="' + esc(med ? med.name : '') + '" placeholder="例如：降压药" /></label>' +
        '<label>一次吃多少<input id="med-dose" value="' + esc(med ? med.dose : '') + '" placeholder="例如：1 片" /></label>' +
        '<div class="form-label">什么时候吃</div>' +
        '<div class="time-row">' + slots.map(function (t) {
          return '<button class="time-chip' + (times.indexOf(t) >= 0 ? ' on' : '') + '" data-action="time-chip" data-time="' + t + '">' + t + '</button>';
        }).join('') + '</div>' +
        '<label>怎么吃<input id="med-instruction" value="' + esc(med ? med.instruction : '') + '" placeholder="温水送服 / 饭后吃" /></label>' +
        '<label>给长辈留句话<input id="med-note" value="' + esc(med ? med.note : '') + '" placeholder="妈，这个药饭后吃" /></label>' +
      '</div>' +
      '<button class="btn primary wide" data-action="save-med" data-id="' + (med ? med.id : '') + '">' + (med ? '改好了' : '加到老人端') + '</button>' +
      (med ? '<button class="btn ghost wide danger" data-action="delete-med" data-id="' + med.id + '">先不提醒这个药</button>' : '')
    );
    if (id) {
      root.setTimeout(function () {
        var el = document.getElementById('med-name');
        if (el) el.focus();
      }, 120);
    }
  }

  function openChildNote() {
    openSheet(
      sheetHead('给妈留句话', '她打开就能看到，字很大') +
      '<textarea id="note-text" class="sheet-textarea" placeholder="妈，今天按时吃药，晚上我给您打电话。"></textarea>' +
      '<button class="btn primary wide" data-action="save-note">发过去，妈就能看到</button>'
    );
    root.setTimeout(function () {
      var el = document.getElementById('note-text');
      if (el) el.focus();
    }, 120);
  }

  function openPain() {
    openSheet(
      sheetHead('我疼', '先别硬扛，跟我说说') +
      '<p class="sheet-comfort">疼的时候，先慢慢呼一口气。我陪着您。</p>' +
      '<div class="form-label">哪儿疼</div>' +
      '<div class="chip-row" data-group="pain-where">' +
        ['头', '腰', '腿', '肚子', '别处'].map(function (v) {
          return '<button class="chip" data-action="pick-chip" data-group="pain-where" data-value="' + v + '">' + v + '</button>';
        }).join('') + '</div>' +
      '<div class="form-label">疼了多久</div>' +
      '<div class="chip-row" data-group="pain-duration">' +
        ['一会儿', '半天', '更久'].map(function (v) {
          return '<button class="chip" data-action="pick-chip" data-group="pain-duration" data-value="' + v + '">' + v + '</button>';
        }).join('') + '</div>' +
      '<div class="sheet-actions"><button class="btn primary wide" data-action="save-pain">记下来</button>' +
      '<button class="btn ghost wide" data-action="go-music-soft">放段古乐</button></div>'
    );
  }

  function openSleepLog() {
    openSheet(
      sheetHead('昨晚睡得怎么样', '三个小问题，记一下就好') +
      '<div class="form-label">睡得怎么样</div><div class="chip-row" data-group="sleep-quality">' +
        ['好', '一般', '不太好'].map(function (v) { return '<button class="chip" data-action="pick-chip" data-group="sleep-quality" data-value="' + v + '">' + v + '</button>'; }).join('') + '</div>' +
      '<div class="form-label">有没有做梦</div><div class="chip-row" data-group="sleep-dreams">' +
        ['有', '没有', '记不清'].map(function (v) { return '<button class="chip" data-action="pick-chip" data-group="sleep-dreams" data-value="' + v + '">' + v + '</button>'; }).join('') + '</div>' +
      '<div class="form-label">醒了几次</div><div class="chip-row" data-group="sleep-wakeups">' +
        ['0 次', '1–2 次', '3 次以上'].map(function (v) { return '<button class="chip" data-action="pick-chip" data-group="sleep-wakeups" data-value="' + v + '">' + v + '</button>'; }).join('') + '</div>' +
      '<button class="btn primary wide" data-action="save-sleep">记好了</button>'
    );
  }

  function openAbout() {
    openSheet(
      sheetHead('关于晚晴', '四季平安，按时安心') +
      '<div class="about-brand">' + seal('seal-lg') + '<div><b>晚晴</b><i>WANQING</i></div></div>' +
      '<p class="sheet-comfort">晚晴陪着长辈过日子：提醒吃药，陪您说话，听曲听戏，睡前有雨声。遇事，一键喊人。</p>' +
      '<p class="fineprint">演示版 · 数据只存在这台设备上<br/>不接穿戴设备，不做诊断，不替代医生。</p>'
    );
  }

  function openReset() {
    openSheet(
      sheetHead('重新开始', '演示数据会清空，只影响这台设备') +
      '<p class="sheet-comfort">清空以后，药单、记录和聊天都会回到最初的样子。</p>' +
      '<div class="sheet-actions"><button class="btn primary wide" data-action="reset-confirm">重新开始</button><button class="btn ghost wide" data-action="close-sheet">先不</button></div>'
    );
  }

  /* ---------- 提醒 ---------- */
  function showReminder(dose, preview) {
    if (!dose) return;
    App.reminderDose = dose;
    var noteBtn = dose.note
      ? '<button class="btn ghost wide" data-action="reminder-note" data-med="' + dose.medId + '">' + icon('speaker') + ' 听孩子说一句</button>'
      : '';
    reminderEl.innerHTML =
      '<div class="reminder-mask"></div>' +
      '<div class="reminder-card" role="dialog" aria-modal="true">' +
        '<button class="sheet-close" data-action="close-reminder" aria-label="关闭">' + icon('close') + '</button>' +
        '<div class="reminder-pill"><span></span></div>' +
        '<p class="eyebrow">' + (preview ? '试听提醒' : '到点了') + '</p>' +
        '<h2>' + esc(dose.name) + '</h2>' +
        '<div class="reminder-dose">' + esc(dose.dose) + ' · ' + esc(dose.instruction || '按医嘱吃') + '</div>' +
        '<div class="reminder-time">' + esc(dose.time) + '</div>' +
        '<p class="reminder-line">该吃' + esc(dose.name) + '了，' + esc(dose.dose) + '，' + esc(dose.instruction || '温水送服') + '。</p>' +
        noteBtn +
        '<button class="btn primary wide reminder-take" data-action="take-reminder">已吃</button>' +
        '<button class="btn ghost wide" data-action="snooze-reminder">等 10 分钟</button>' +
      '</div>';
    reminderEl.classList.add('open');
    reminderEl.setAttribute('aria-hidden', 'false');
    if (App.data.settings.sound) Sound.cue('remind', App.data.settings.volume);
    if (App.data.settings.speech) {
      root.setTimeout(function () {
        Sound.speak('该吃' + dose.name + '了，' + dose.dose + '，' + (dose.instruction || '温水送服') + '。', { dialect: dialect() });
      }, 700);
    }
  }

  function closeReminder() {
    reminderEl.classList.remove('open');
    reminderEl.setAttribute('aria-hidden', 'true');
    reminderEl.innerHTML = '';
    App.reminderDose = null;
    Sound.stopSpeak();
  }

  function bloom() {
    var el = document.createElement('div');
    el.className = 'bloom';
    el.innerHTML = '<i></i><i></i><i></i><i></i><i></i><b></b>';
    document.body.appendChild(el);
    root.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1100);
  }

  function checkReminders() {
    if (!App.data || !App.data.account.role) return;
    if (App.route.name === 'welcome') return;
    var splash = document.getElementById('splash');
    if (splash && !splash.classList.contains('out')) return;
    var next = Store.nextDose(App.data);
    if (!next) return;
    if (next.dayLabel !== '今天') return;
    if (next.minutes > 0 || next.minutes < -120) return;
    if (Store.isSnoozed(App.data, next) || Store.wasReminded(App.data, next)) return;
    Store.setReminded(App.data, next);
    Store.save(App.data);
    showReminder(next, false);
  }

  /* ---------- 求救 ---------- */
  function showSos() {
    App.sosCount = 3;
    App.sosLocation = '正在获取位置…';
    reminderEl.innerHTML =
      '<div class="sos-overlay">' +
        '<div class="sos-card">' +
          '<p class="eyebrow">紧急求助</p>' +
          '<div class="sos-count" id="sos-count">3</div>' +
          '<h2>正在联系家人</h2>' +
          '<p class="sos-location" id="sos-location">正在获取位置…</p>' +
          '<p class="sos-line">会把您的位置发给小敏，并准备好急救电话。</p>' +
          '<button class="btn primary wide" data-action="sos-cancel">我没事，先等等</button>' +
          '<div class="sos-calls"><a class="btn ghost" href="tel:120">拨打 120</a><a class="btn ghost" href="tel:110">拨打 110</a></div>' +
        '</div>' +
      '</div>';
    reminderEl.classList.add('open');
    reminderEl.setAttribute('aria-hidden', 'false');
    if (App.data.settings.sound) Sound.cue('bell', App.data.settings.volume);
    if (root.navigator.geolocation) {
      root.navigator.geolocation.getCurrentPosition(function (pos) {
        App.sosLocation = '位置已记录 · ' + pos.coords.latitude.toFixed(4) + ', ' + pos.coords.longitude.toFixed(4);
        var el = document.getElementById('sos-location');
        if (el) el.textContent = App.sosLocation;
      }, function () {
        App.sosLocation = '位置未获取，家人会看到设备在线';
        var el = document.getElementById('sos-location');
        if (el) el.textContent = App.sosLocation;
      }, { timeout: 4000 });
    }
    App.sosTimer = root.setInterval(function () {
      App.sosCount -= 1;
      var el = document.getElementById('sos-count');
      if (el) el.textContent = Math.max(0, App.sosCount);
      if (App.sosCount <= 0) {
        root.clearInterval(App.sosTimer);
        App.sosTimer = null;
        if (!App.data.sos) App.data.sos = [];
        App.data.sos.unshift({ ts: Date.now(), dk: Store.dateKey(), location: App.sosLocation });
        Store.save(App.data);
        var card = reminderEl.querySelector('.sos-card');
        if (card) {
          card.classList.add('sent');
          card.innerHTML =
            '<p class="eyebrow">已通知家人</p>' +
            '<div class="sos-sent">' + icon('check') + '</div>' +
            '<h2>小敏已经知道了</h2>' +
            '<p class="sos-location">' + esc(App.sosLocation) + '</p>' +
            '<p class="sos-line">如果很急，直接拨下面的电话。晚晴在这儿陪着您。</p>' +
            '<div class="sos-calls"><a class="btn primary" href="tel:120">拨打 120</a><a class="btn ghost" href="tel:110">拨打 110</a></div>' +
            '<button class="btn ghost wide" data-action="close-reminder">我没事了</button>';
        }
      }
    }, 1000);
  }

  function closeSos() {
    if (App.sosTimer) { root.clearInterval(App.sosTimer); App.sosTimer = null; }
    closeReminder();
  }

  /* ---------- 语音 ---------- */
  function startASR(onText) {
    var SR = root.SpeechRecognition || root.webkitSpeechRecognition;
    if (!SR) {
      toast('这个浏览器不支持语音输入，先用大字输入吧');
      return;
    }
    if (App.recognition) {
      try { App.recognition.stop(); } catch (e) {}
      App.recognition = null;
      return;
    }
    var rec = new SR();
    rec.lang = dialect() === 'cantonese' ? 'zh-HK' : 'zh-CN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (event) {
      var text = event.results[0][0].transcript;
      onText(text);
    };
    rec.onerror = function () { toast('没听清，再说一遍'); App.recognition = null; };
    rec.onend = function () { App.recognition = null; };
    try {
      rec.start();
      App.recognition = rec;
      toast('我在听，您说');
    } catch (e) {
      App.recognition = null;
      toast('语音暂时用不了，先打字吧');
    }
  }

  function stopASR() {
    if (App.recognition) {
      try { App.recognition.stop(); } catch (e) {}
      App.recognition = null;
    }
  }

  /* ---------- 图片 ---------- */
  function resizeImage(file, cb) {
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        var max = 720;
        var scale = Math.min(1, max / Math.max(img.width, img.height));
        var canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- 动作 ---------- */
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    root.clearTimeout(toast.timer);
    toast.timer = root.setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  function clearReminded(dose) {
    if (dose && App.data.reminded && App.data.reminded[dose.dk]) {
      delete App.data.reminded[dose.dk][dose.key];
    }
  }

  function takeDose(medId, time, dk) {
    Store.markTaken(App.data, medId, time, new Date());
    Store.save(App.data);
    if (App.data.settings.sound) Sound.cue('confirm', App.data.settings.volume);
    bloom();
    closeSheet();
    closeReminder();
    toast('好，记下了');
    render();
  }

  function sendChat(text) {
    var value = (text || '').trim();
    if (!value) return;
    App.data.chat.push({ role: 'user', text: value, ts: Date.now() });
    Store.save(App.data);
    App.chatPending = true;
    render();
    root.setTimeout(function () {
      var reply = Chat.reply(value, App.data, dialect(), { count: App.chatCount });
      App.chatCount += 1;
      App.data.chat.push({ role: 'bot', text: reply, ts: Date.now() });
      if (Chat.detectMissingChild(value) || Chat.detectPain(value)) {
        App.data.hints = App.data.hints || [];
        App.data.hints.unshift({ type: Chat.detectPain(value) ? 'pain' : 'miss', dk: Store.dateKey(), ts: Date.now() });
        if (App.data.hints.length > 20) App.data.hints.length = 20;
      }
      if (App.data.chat.length > 40) App.data.chat = App.data.chat.slice(-40);
      Store.save(App.data);
      App.chatPending = false;
      render();
      if (App.data.settings.speech) Sound.speak(reply, { dialect: dialect() });
    }, 950);
  }

  function saveHealth() {
    var sys = document.getElementById('v-sys');
    var dia = document.getElementById('v-dia');
    var glu = document.getElementById('v-glu');
    var weight = document.getElementById('v-weight');
    var note = document.getElementById('v-note');
    var item = {
      sys: sys && sys.value ? Number(sys.value) : null,
      dia: dia && dia.value ? Number(dia.value) : null,
      glu: glu && glu.value ? Number(glu.value) : null,
      weight: weight && weight.value ? Number(weight.value) : null,
      note: note && note.value ? note.value.trim() : ''
    };
    if (!item.sys && !item.glu && !item.weight && !item.note) {
      toast('说一句，或者填一个数');
      return;
    }
    Store.addVital(App.data, item);
    Store.save(App.data);
    if (App.data.settings.sound) Sound.cue('confirm', App.data.settings.volume);
    toast('记下了');
    render();
  }

  function savePain() {
    var where = document.querySelector('.chip-row[data-group="pain-where"] .chip.on');
    var duration = document.querySelector('.chip-row[data-group="pain-duration"] .chip.on');
    if (!where) { toast('先选一下哪儿疼'); return; }
    Store.addPain(App.data, { where: where.dataset.value, duration: duration ? duration.dataset.value : '' });
    Store.save(App.data);
    toast('记下了，我陪您缓一缓');
    if (App.data.settings.sound) Sound.cue('soft', App.data.settings.volume);
    closeSheet();
    render();
  }

  function saveSleep() {
    var q = document.querySelector('.chip-row[data-group="sleep-quality"] .chip.on');
    var d = document.querySelector('.chip-row[data-group="sleep-dreams"] .chip.on');
    var w = document.querySelector('.chip-row[data-group="sleep-wakeups"] .chip.on');
    if (!q) { toast('先选一下睡得怎么样'); return; }
    Store.addSleep(App.data, {
      quality: q.dataset.value,
      dreams: d ? d.dataset.value : '记不清',
      wakeups: w ? w.dataset.value.replace(' 次以上', '+').replace(' 次', '') : '—'
    });
    App.data.lastSleep = Store.dateKey();
    Store.save(App.data);
    toast('记好了，今晚慢慢睡');
    closeSheet();
    render();
  }

  function saveMed(id) {
    var name = document.getElementById('med-name');
    var dose = document.getElementById('med-dose');
    var instruction = document.getElementById('med-instruction');
    var note = document.getElementById('med-note');
    var times = Array.prototype.slice.call(document.querySelectorAll('.time-chip.on')).map(function (el) { return el.dataset.time; });
    if (!name || !name.value.trim()) { toast('先写个药名'); return; }
    if (!times.length) { toast('选一个吃药时间'); return; }
    var patch = {
      name: name.value.trim(),
      dose: dose && dose.value.trim() ? dose.value.trim() : '1 片',
      instruction: instruction ? instruction.value.trim() : '',
      note: note ? note.value.trim() : '',
      times: times
    };
    if (id) Store.updateMed(App.data, id, patch);
    else Store.addMed(App.data, patch);
    Store.save(App.data);
    toast('已同步到老人端');
    if (App.data.settings.sound) Sound.cue('confirm', App.data.settings.volume);
    closeSheet();
    render();
  }

  function saveMemory() {
    if (!App.memoryDraft) { toast('先选一张照片'); return; }
    var title = document.getElementById('memory-title');
    var note = document.getElementById('memory-note');
    Store.addMemory(App.data, {
      photo: App.memoryDraft,
      title: title && title.value.trim() ? title.value.trim() : '一段回忆',
      text: note ? note.value.trim() : ''
    });
    var ok = Store.save(App.data);
    App.memoryDraft = null;
    closeSheet();
    if (!ok) { toast('空间不够，先删一张再存'); return; }
    toast('存好了，给以后看');
    render();
  }

  function chooseRole(role) {
    App.data.account.role = role;
    App.data.account.onboarded = true;
    Store.save(App.data);
    go(role === 'child' ? '/child/today' : '/elder/today');
  }

  function switchRole() {
    var current = App.route.role || App.data.account.role || 'elder';
    var next = current === 'child' ? 'elder' : 'child';
    App.data.account.role = next;
    Store.save(App.data);
    Sound.stopSpeak();
    Sound.stopMusic();
    go(next === 'child' ? '/child/today' : '/elder/today');
  }

  function openMemory(id) {
    var mem = null;
    for (var i = 0; i < App.data.memories.length; i += 1) {
      if (App.data.memories[i].id === id) { mem = App.data.memories[i]; break; }
    }
    if (!mem) return;
    openSheet(
      sheetHead(mem.title || '一段回忆', mem.dk) +
      (mem.photo ? '<img class="memory-full" src="' + mem.photo + '" alt="" />' : '') +
      (mem.text ? '<p class="sheet-comfort">' + esc(mem.text) + '</p>' : '')
    );
  }

  function playTrack(index) {
    var ok = Sound.toggleMusic(index);
    if (!ok && Sound.isPlaying()) toast('正在播放');
    render();
  }

  function setMusicTimer(min) {
    App.musicTimerMinutes = min;
    if (App.musicTimer) root.clearTimeout(App.musicTimer);
    App.musicTimer = root.setTimeout(function () {
      Sound.stopMusic();
      toast('定时到了，音乐停了');
      render();
    }, min * 60000);
    toast('已定 ' + min + ' 分钟');
    render();
  }

  function stopSleepTimer() {
    if (App.sleepTimer) { root.clearTimeout(App.sleepTimer); App.sleepTimer = null; }
    App.sleepTimerMinutes = 0;
    App.sleepTimerEnd = 0;
  }

  function startSleepTimer(minutes) {
    if (App.sleepTimer) { root.clearTimeout(App.sleepTimer); App.sleepTimer = null; }
    App.sleepTimerMinutes = minutes;
    if (!minutes) {
      App.sleepTimerEnd = 0;
      toast('不定时，放着睡');
      render();
      return;
    }
    App.sleepTimerEnd = Date.now() + minutes * 60000;
    App.sleepTimer = root.setTimeout(function () {
      App.sleepTimer = null;
      App.sleepTimerMinutes = 0;
      App.sleepTimerEnd = 0;
      Sound.ambienceStop();
      App.ambienceKind = '';
      toast('时间到了，声音停了');
      render();
    }, minutes * 60000);
    toast('已定 ' + minutes + ' 分钟');
    render();
  }

  /* ---------- 呼吸与身体扫描 ---------- */
  var RELAX_PATTERNS = {
    '478': {
      name: '4-7-8 呼吸',
      hint: '4 秒吸气 · 7 秒停 · 8 秒呼气',
      phases: [
        { label: '吸气', seconds: 4, cls: 'inhale' },
        { label: '停一停', seconds: 7, cls: 'hold' },
        { label: '呼气', seconds: 8, cls: 'exhale' }
      ]
    },
    '446': {
      name: '4-4-6 呼吸',
      hint: '4 秒吸气 · 4 秒停 · 6 秒呼气',
      phases: [
        { label: '吸气', seconds: 4, cls: 'inhale' },
        { label: '停一停', seconds: 4, cls: 'hold' },
        { label: '呼气', seconds: 6, cls: 'exhale' }
      ]
    }
  };

  var BODY_SCAN = [
    { text: '找个舒服的姿势，闭上眼睛。', sec: 7 },
    { text: '放松您的头，眉头松开。', sec: 9 },
    { text: '放松眼睛，放松下巴。', sec: 9 },
    { text: '放松脖子和肩膀。', sec: 9 },
    { text: '放松两条胳膊。', sec: 9 },
    { text: '放松双手，十指松开。', sec: 9 },
    { text: '放松胸口，慢慢呼吸。', sec: 10 },
    { text: '放松腰和肚子。', sec: 9 },
    { text: '放松两条腿。', sec: 9 },
    { text: '放松双脚，脚趾松开。', sec: 10 },
    { text: '从头到脚，都松下来了。', sec: 9 }
  ];

  function startRelax(kind) {
    stopRelax();
    var isScan = kind === 'scan';
    var pattern = RELAX_PATTERNS[kind] || null;
    if (!isScan && !pattern) return;
    App.relaxKind = kind;

    var el = document.createElement('div');
    el.className = 'relax-overlay';
    el.innerHTML =
      '<div class="relax-panel">' +
        '<button class="sheet-close" data-action="relax-close" aria-label="关闭">' + icon('close') + '</button>' +
        '<p class="eyebrow">' + (isScan ? '身体扫描' : '慢呼吸') + '</p>' +
        (isScan
          ? '<div class="scan-stage"><span class="scan-count" id="scan-count">第 1 / ' + BODY_SCAN.length + ' 步</span>' +
              '<p class="scan-text" id="scan-text">' + BODY_SCAN[0].text + '</p></div>' +
              '<p class="relax-hint">跟着声音，不用使劲</p>'
          : '<div class="breath-orb inhale" id="breath-orb"><span id="breath-label">吸气</span></div>' +
              '<p class="relax-hint">' + pattern.hint + '</p>' +
              '<p class="relax-round" id="relax-round">第 1 / 4 轮</p>') +
        '<div class="relax-controls">' +
          (isScan ? '<button class="btn ghost" data-action="relax-pause" id="relax-pause">暂停</button>' : '') +
          (isScan ? '<button class="btn ghost" data-action="relax-skip" id="relax-skip">下一步</button>' : '') +
          '<button class="btn ghost" data-action="relax-again" id="relax-again" hidden>再来四轮</button>' +
          '<button class="btn primary" data-action="relax-close">结束</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(el);
    root.requestAnimationFrame(function () { el.classList.add('open'); });

    if (App.data.settings.sound) Sound.cue('soft', App.data.settings.volume);

    if (isScan) {
      initBodyScan(el);
    } else {
      initBreath(el, pattern);
    }
  }

  function initBreath(el, pattern) {
    var orb = el.querySelector('#breath-orb');
    var label = el.querySelector('#breath-label');
    var roundEl = el.querySelector('#relax-round');
    var again = el.querySelector('#relax-again');
    var phase = 0;
    var round = 1;
    var timer = null;
    var done = false;

    function step() {
      var p = pattern.phases[phase];
      label.textContent = p.label;
      orb.className = 'breath-orb ' + p.cls;
      timer = root.setTimeout(function () {
        phase += 1;
        if (phase >= pattern.phases.length) {
          phase = 0;
          round += 1;
          if (round > 4) {
            done = true;
            label.textContent = '好了';
            orb.className = 'breath-orb done';
            roundEl.textContent = '四轮完成，慢慢睁开眼睛';
            again.hidden = false;
            addBreathMinutes(8);
            return;
          }
          roundEl.textContent = '第 ' + round + ' / 4 轮';
        }
        step();
      }, p.seconds * 1000);
    }

    step();
    App.relax = {
      el: el,
      kind: 'breath',
      stop: function () {
        if (timer) root.clearTimeout(timer);
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }

  function initBodyScan(el) {
    var textEl = el.querySelector('#scan-text');
    var countEl = el.querySelector('#scan-count');
    var pauseBtn = el.querySelector('#relax-pause');
    var skipBtn = el.querySelector('#relax-skip');
    var index = 0;
    var paused = false;
    var done = false;
    var timer = null;

    function speakCurrent() {
      if (!App.data.settings.speech) return;
      Sound.speak(BODY_SCAN[index].text, {
        dialect: dialect(),
        rate: 0.78,
        volume: App.data.settings.volume
      });
    }

    function showStep() {
      var item = BODY_SCAN[index];
      textEl.textContent = item.text;
      countEl.textContent = '第 ' + (index + 1) + ' / ' + BODY_SCAN.length + ' 步';
      speakCurrent();
      if (timer) root.clearTimeout(timer);
      timer = root.setTimeout(next, item.sec * 1000);
    }

    function updatePause() {
      if (pauseBtn) pauseBtn.textContent = paused ? '继续' : '暂停';
    }

    function next() {
      if (paused || done) return;
      index += 1;
      if (index >= BODY_SCAN.length) {
        finish();
        return;
      }
      showStep();
    }

    function finish() {
      done = true;
      addBreathMinutes(4);
      if (timer) { root.clearTimeout(timer); timer = null; }
      textEl.textContent = '想睡就睡吧，晚安。';
      countEl.textContent = '做完了';
      if (pauseBtn) pauseBtn.hidden = true;
      if (skipBtn) skipBtn.hidden = true;
      if (App.data.settings.speech) {
        Sound.speak('想睡就睡吧，晚安。', { dialect: dialect(), rate: 0.78, volume: App.data.settings.volume });
      }
    }

    showStep();
    App.relax = {
      el: el,
      kind: 'scan',
      stop: function () {
        if (timer) root.clearTimeout(timer);
        if (el.parentNode) el.parentNode.removeChild(el);
      },
      togglePause: function () {
        if (done) return;
        paused = !paused;
        if (paused) {
          if (timer) { root.clearTimeout(timer); timer = null; }
          Sound.stopSpeak();
        } else {
          showStep();
        }
        updatePause();
      },
      skip: function () {
        if (done) return;
        if (timer) { root.clearTimeout(timer); timer = null; }
        Sound.stopSpeak();
        paused = false;
        updatePause();
        index += 1;
        if (index >= BODY_SCAN.length) finish();
        else showStep();
      }
    };
  }

  function stopRelax() {
    if (App.relax) {
      App.relax.stop();
      App.relax = null;
    }
    Sound.stopSpeak();
  }

  /* ---------- 事件 ---------- */
  function onClick(event) {
    var target = event.target.closest('[data-action]');
    if (!target) return;
    var action = target.dataset.action;
    var value = target.dataset.value;
    var id = target.dataset.id;

    switch (action) {
      case 'choose-role': chooseRole(target.dataset.role); break;
      case 'role-switch': switchRole(); break;
      case 'go': go(target.dataset.href || '/elder/today'); break;
      case 'close-sheet': closeSheet(); break;
      case 'close-reminder': closeReminder(); break;
      case 'note-ack': {
        App.data.notes = App.data.notes.map(function (n) { return n.id === id ? Object.assign({}, n, { read: true }) : n; });
        Store.save(App.data);
        toast('好，孩子知道了');
        render();
        break;
      }
      case 'quote-save': {
        var poemCard = root.Poems && root.Poems.card ? root.Poems.card() : null;
        if (!poemCard) break;
        if (!App.data.quotes) App.data.quotes = [];
        if (!App.data.quotes.some(function (q) { return q.dayKey === poemCard.dayKey; })) {
          App.data.quotes.push({
            dayKey: poemCard.dayKey,
            lines: poemCard.poem.lines,
            title: poemCard.poem.title,
            author: poemCard.poem.author
          });
          Store.save(App.data);
        }
        toast('存好了，想再看就在这儿');
        render();
        break;
      }
      case 'mood': {
        App.data.mood[Store.dateKey()] = value;
        Store.save(App.data);
        if (App.data.settings.sound) Sound.cue('soft', App.data.settings.volume);
        toast('记下了');
        render();
        break;
      }
      case 'take-next': {
        var next = Store.nextDose(App.data);
        if (next) takeDose(next.medId, next.time, next.dk);
        break;
      }
      case 'tomorrow-ok': toast('好，明天早上提醒您'); break;
      case 'take-dose': takeDose(target.dataset.med, target.dataset.time, target.dataset.dk); break;
      case 'snooze-dose': {
        var dose = null;
        var dk = target.dataset.dk || Store.dateKey();
        var doses = Store.dosesFor(App.data, dk);
        for (var i = 0; i < doses.length; i += 1) {
          if (doses[i].medId === target.dataset.med && doses[i].time === target.dataset.time) dose = doses[i];
        }
        if (dose) {
          Store.snooze(App.data, dose, 10);
          clearReminded(dose);
          Store.save(App.data);
          closeSheet();
          toast('好，十分钟后再提醒');
        }
        break;
      }
      case 'open-dose': openDose(target.dataset.med, target.dataset.time, target.dataset.dk); break;
      case 'preview-remind': {
        var preview = Store.nextDose(App.data);
        if (preview) showReminder(preview, true);
        break;
      }
      case 'play-note': {
        var medId = target.dataset.med;
        var med = App.data.meds.filter(function (m) { return m.id === medId; })[0];
        if (med && med.note) Sound.speak(med.note, { dialect: 'mandarin' });
        break;
      }
      case 'reminder-note': {
        if (App.reminderDose && App.reminderDose.note) Sound.speak(App.reminderDose.note, { dialect: 'mandarin' });
        break;
      }
      case 'take-reminder': {
        if (App.reminderDose) takeDose(App.reminderDose.medId, App.reminderDose.time, App.reminderDose.dk);
        break;
      }
      case 'snooze-reminder': {
        if (App.reminderDose) {
          Store.snooze(App.data, App.reminderDose, 10);
          clearReminded(App.reminderDose);
          Store.save(App.data);
          closeReminder();
          toast('好，十分钟后再提醒');
        }
        break;
      }
      case 'sos': showSos(); break;
      case 'sos-cancel': closeSos(); toast('好，没事就好'); break;
      case 'music-toggle': playTrack(Sound.currentTrack()); break;
      case 'music-track': playTrack(Number(target.dataset.index)); break;
      case 'music-prev': {
        var idx = (Sound.currentTrack() - 1 + Sound.TRACKS.length) % Sound.TRACKS.length;
        Sound.stopMusic(); Sound.startMusic(idx); render();
        break;
      }
      case 'music-next': {
        var nidx = (Sound.currentTrack() + 1) % Sound.TRACKS.length;
        Sound.stopMusic(); Sound.startMusic(nidx); render();
        break;
      }
      case 'music-timer': setMusicTimer(Number(target.dataset.min)); break;
      case 'music-fav': {
        var trackId = Sound.TRACKS[Sound.currentTrack()].id;
        App.data.favorites = App.data.favorites || [];
        var favIndex = App.data.favorites.indexOf(trackId);
        if (favIndex >= 0) App.data.favorites.splice(favIndex, 1);
        else App.data.favorites.push(trackId);
        Store.save(App.data);
        toast(favIndex >= 0 ? '拿出来了' : '收进匣子了');
        render();
        break;
      }
      case 'chat-topic': sendChat(target.dataset.text); break;
      case 'send-chat': {
        var input = document.getElementById('chat-input');
        sendChat(input ? input.value : '');
        break;
      }
      case 'chat-mic': {
        startASR(function (text) {
          var input = document.getElementById('chat-input');
          if (input) { input.value = text; input.focus(); }
          toast('听到了，点发送');
        });
        break;
      }
      case 'toggle-speech': {
        App.data.settings.speech = !App.data.settings.speech;
        Store.save(App.data);
        if (!App.data.settings.speech) Sound.stopSpeak();
        toast(App.data.settings.speech ? '朗读打开了' : '朗读关上了');
        render();
        break;
      }
      case 'toggle-sound': {
        App.data.settings.sound = !App.data.settings.sound;
        Store.save(App.data);
        toast(App.data.settings.sound ? '声音打开了' : '声音关上了');
        render();
        break;
      }
      case 'dialect': {
        App.data.settings.dialect = value;
        Store.save(App.data);
        Sound.stopSpeak();
        toast('换成' + dialectLabel(value) + '了');
        render();
        break;
      }
      case 'health-save': saveHealth(); break;
      case 'health-mic': {
        startASR(function (text) {
          var sys = document.getElementById('v-sys');
          var dia = document.getElementById('v-dia');
          var glu = document.getElementById('v-glu');
          var weight = document.getElementById('v-weight');
          var note = document.getElementById('v-note');
          var bp = text.match(/(\d{2,3})\D+(\d{2,3})/);
          var g = text.match(/血糖[^\d]*(\d+(?:\.\d+)?)/);
          var w = text.match(/体重[^\d]*(\d+(?:\.\d+)?)/);
          if (bp && sys && dia) { sys.value = bp[1]; dia.value = bp[2]; }
          if (g && glu) glu.value = g[1];
          if (w && weight) weight.value = w[1];
          if (note) note.value = text;
          toast('填好了，看看对不对');
        });
        break;
      }
      case 'pain-open': openPain(); break;
      case 'pick-chip': {
        var group = target.dataset.group;
        var siblings = document.querySelectorAll('.chip-row[data-group="' + group + '"] .chip');
        for (var k = 0; k < siblings.length; k += 1) {
          siblings[k].classList.toggle('on', siblings[k] === target);
        }
        break;
      }
      case 'save-pain': savePain(); break;
      case 'go-music-soft': closeSheet(); go('/elder/music'); break;
      case 'relax-breath': startRelax(target.dataset.kind || '478'); break;
      case 'relax-scan': startRelax('scan'); break;
      case 'relax-pause': if (App.relax && App.relax.togglePause) App.relax.togglePause(); break;
      case 'relax-skip': if (App.relax && App.relax.skip) App.relax.skip(); break;
      case 'relax-again': startRelax(App.relaxKind || '478'); break;
      case 'relax-close': stopRelax(); break;
      case 'sleep-scene': {
        App.data.settings.sleepScene = target.dataset.kind;
        Store.save(App.data);
        render();
        break;
      }
      case 'sleep-timer': startSleepTimer(Number(target.dataset.min) || 0); break;
      case 'sleep-start': {
        App.sleeping = true;
        App.data.lastSleep = Store.dateKey();
        Store.save(App.data);
        if (!App.ambienceKind) {
          App.ambienceKind = 'rain';
          Sound.ambienceStart('rain', App.data.settings.volume);
        }
        if (App.sleepTimerMinutes && !App.sleepTimer) startSleepTimer(App.sleepTimerMinutes);
        if (App.data.settings.sound) Sound.cue('bell', App.data.settings.volume);
        if (App.data.settings.speech) {
          root.setTimeout(function () {
            Sound.speak('晚安，慢慢睡。', { dialect: dialect(), rate: 0.8, volume: App.data.settings.volume });
          }, 800);
        }
        render();
        break;
      }
      case 'sleep-wake': {
        App.sleeping = false;
        stopSleepTimer();
        Sound.ambienceStop();
        App.ambienceKind = '';
        toast('早，慢慢来');
        render();
        break;
      }
      case 'sleep-help': {
        openSheet(
          sheetHead('要帮忙吗？', '灯已经关小了') +
          '<div class="sleep-help-list">' +
            '<button class="btn ghost wide" data-action="sleep-help-close">喝口水</button>' +
            '<button class="btn ghost wide" data-action="sleep-help-close">去趟厕所</button>' +
            '<button class="btn ghost wide" data-action="sleep-sound-off">把声音关掉</button>' +
            '<button class="btn ghost wide" data-action="sleep-help-close">还是睡不着，坐一会儿</button>' +
          '</div>'
        );
        break;
      }
      case 'sleep-help-close': closeSheet(); break;
      case 'sleep-sound-off': closeSheet(); Sound.ambienceStop(); App.ambienceKind = ''; render(); break;
      case 'sleep-sound': {
        if (App.ambienceKind === target.dataset.kind) {
          Sound.ambienceStop();
          App.ambienceKind = '';
          toast('声音停了');
        } else {
          App.ambienceKind = target.dataset.kind;
          Sound.ambienceStart(App.ambienceKind, App.data.settings.volume);
          toast('放着' + (App.ambienceKind === 'rain' ? '雨声' : App.ambienceKind === 'wave' ? '海浪' : '竹风'));
        }
        render();
        break;
      }
      case 'opera-genre': {
        App.operaId = target.dataset.id;
        App.operaLive = 0;
        stopOpera();
        Sound.stopSpeak();
        render();
        break;
      }
      case 'opera-toggle': toggleOpera(); break;
      case 'opera-live': {
        App.operaLive = Number(target.dataset.index) || 0;
        stopOpera();
        render();
        toggleOpera();
        break;
      }
      case 'opera-read': {
        var opera = currentOpera();
        if (opera.lines && opera.lines.length) {
          Sound.speak(opera.lines.join(''), { dialect: 'mandarin', rate: 0.78, volume: App.data.settings.volume });
        }
        break;
      }
      case 'sleep-log': openSleepLog(); break;
      case 'save-sleep': saveSleep(); break;
      case 'add-memory': if (fileEl) fileEl.click(); break;
      case 'save-memory': saveMemory(); break;
      case 'memory-open': openMemory(id); break;
      case 'story-play': {
        var story = STORIES[Number(target.dataset.id)] || STORIES[0];
        Sound.speak(story.text, { dialect: dialect() });
        break;
      }
      case 'story-chat': {
        App.chatPrefill = '我想接着说说那时候的事。';
        go('/elder/chat');
        break;
      }
      case 'child-note': openChildNote(); break;
      case 'save-note': {
        var noteEl = document.getElementById('note-text');
        if (!noteEl || !noteEl.value.trim()) { toast('写一句吧'); return; }
        Store.pushNote(App.data, noteEl.value.trim(), App.data.profile.childName);
        Store.save(App.data);
        closeSheet();
        toast('发出了，妈打开就能看到');
        render();
        break;
      }
      case 'med-add': openMedSheet(''); break;
      case 'med-add-voice': openMedSheet(''); startMedVoice(); break;
      case 'med-edit': openMedSheet(id); break;
      case 'med-delete': {
        Store.removeMed(App.data, id);
        Store.save(App.data);
        closeSheet();
        toast('先不提醒这个药了');
        render();
        break;
      }
      case 'med-mic': startMedVoice(); break;
      case 'time-chip': target.classList.toggle('on'); break;
      case 'save-med': saveMed(target.dataset.id); break;
      case 'about': openAbout(); break;
      case 'reset': openReset(); break;
      case 'reset-confirm': {
        root.localStorage.removeItem(Store.KEY);
        root.location.hash = '';
        root.location.reload();
        break;
      }
      default: break;
    }
  }

  function startMedVoice() {
    startASR(function (text) {
      var parsed = Store.parseMedSentence(text);
      var name = document.getElementById('med-name');
      var dose = document.getElementById('med-dose');
      var instruction = document.getElementById('med-instruction');
      if (name) name.value = parsed.name;
      if (dose) dose.value = parsed.dose;
      if (instruction) instruction.value = parsed.instruction;
      var chips = document.querySelectorAll('.time-chip');
      for (var i = 0; i < chips.length; i += 1) {
        chips[i].classList.toggle('on', parsed.times.indexOf(chips[i].dataset.time) >= 0);
      }
      toast('听到了：' + parsed.name + ' · ' + parsed.times.join('、'));
    });
  }

  function onInput(event) {
    if (event.target && event.target.id === 'font-range') {
      var scale = Number(event.target.value);
      App.data.settings.fontScale = scale;
      document.documentElement.style.setProperty('--fs', Math.round(22 * scale / 100) + 'px');
      document.documentElement.style.setProperty('--ui-scale', scale / 100);
      var label = document.getElementById('font-value');
      if (label) label.textContent = fontLabel(scale);
      var percent = document.getElementById('font-percent');
      if (percent) percent.textContent = scale + '%';
      Store.save(App.data);
    }
  }

  function onKeydown(event) {
    if (event.key === 'Enter' && event.target && event.target.id === 'chat-input') {
      sendChat(event.target.value);
    }
  }

  function onFile(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    resizeImage(file, function (data) {
      App.memoryDraft = data;
      openSheet(
        sheetHead('留个念想', '一张照片，一句话') +
        '<img class="memory-preview" src="' + data + '" alt="" />' +
        '<div class="form">' +
          '<label>给它起个名字<input id="memory-title" placeholder="例如：今天的太阳" /></label>' +
          '<label>想说的话<textarea id="memory-note" class="sheet-textarea" placeholder="今天发生了什么事？"></textarea></label>' +
        '</div>' +
        '<button class="btn primary wide" data-action="save-memory">存起来</button>'
      );
    });
    event.target.value = '';
  }

  function onStorage(event) {
    if (event.key !== Store.KEY) return;
    App.data = Store.load();
    render();
  }

  function dismissSplash() {
    var splash = document.getElementById('splash');
    if (!splash) return;
    var seen = false;
    try { seen = !!root.sessionStorage.getItem('wanqing-splash'); } catch (e) {}
    if (seen) {
      splash.parentNode.removeChild(splash);
      document.documentElement.classList.remove('splashing');
      return;
    }
    var leave = function () {
      if (!splash || splash.dataset.leaving) return;
      splash.dataset.leaving = '1';
      try { root.sessionStorage.setItem('wanqing-splash', '1'); } catch (e) {}
      splash.classList.add('out');
      document.documentElement.classList.remove('splashing');
      root.setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 620);
    };
    root.setTimeout(leave, 2400);
    splash.addEventListener('pointerdown', leave, { passive: true });
  }

  function init() {
    App.data = Store.load();
    ensureOperaAudio();
    root.setTimeout(function () { prepareOperaFile('assets/opera/opera-c.mp3'); }, 1200);
    if (!App.data.hints) App.data.hints = [];
    if (!App.data.mood) App.data.mood = {};
    render();
    dismissSplash();
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    if (fileEl) fileEl.addEventListener('change', onFile);
    root.addEventListener('hashchange', render);
    root.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) checkReminders(); });
    root.setInterval(updateClock, 20000);
    root.setInterval(checkReminders, 20000);
  }

  init();
})(window);

