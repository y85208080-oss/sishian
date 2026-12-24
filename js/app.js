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
    breath: null,
    sleeping: false,
    musicTimer: null,
    ambienceKind: '',
    recognition: null,
    sosTimer: null,
    sosCount: 3,
    sosLocation: '',
    memoryDraft: null,
    healthDraft: '',
    storyIndex: 0,
    timer: null,
    clock: null,
    musicTimerMinutes: 0,
    reminderDose: null,
    chatPrefill: '',
    lastRoute: '',
    lastHash: ''
  };

  var SEASON_KEYS = ['winter', 'spring', 'summer', 'autumn'];

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4l8 7.5"/><path d="M6 10.5V20h12v-9.5"/><path d="M10 20v-5h4v5"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V6l9-2v10"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="15.5" cy="15.5" r="2.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 3v-5.5A7.5 7.5 0 0 1 11.5 4h1A7.5 7.5 0 0 1 20 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.2-6 7-6s6.2 2 7 6"/></svg>',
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

  function icon(name) { return ICONS[name] || ''; }

  function esc(value) {
    return String(value === undefined || value === null ? '' : value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function seasonInfo() {
    var auto = Store.seasonOf();
    var chosen = App.data && App.data.settings ? App.data.settings.season : 'auto';
    var key = chosen && chosen !== 'auto' ? chosen : auto.key;
    return Store.SEASONS[key] || Store.SEASONS.winter;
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
    return '<img class="seal ' + (cls || '') + '" src="assets/logo.svg" alt="四时安" />';
  }

  function seasonChip() {
    var s = seasonInfo();
    return '<span class="season-chip" data-season="' + s.key + '"><b>' + s.char + '</b>' + s.label + '</span>';
  }

  function topbar(opts) {
    var back = opts && opts.back
      ? '<button class="back-btn" data-action="go" data-href="' + opts.back + '">' + icon('back') + '<span>返回</span></button>'
      : '';
    return (
      '<header class="topbar">' +
        '<div class="brand">' + seal('seal-sm') + '<span class="brand-word">四时安</span>' + seasonChip() + '</div>' +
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
          { key: 'music', label: '听曲', href: '/elder/music', icon: 'music' },
          { key: 'chat', label: '陪聊', href: '/elder/chat', icon: 'chat' },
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
    if (name === 'elder-today' || name === 'elder-timeline') return { role: 'elder', key: name === 'elder-today' ? 'today' : '' };
    if (name.indexOf('elder-') === 0) {
      var map = { 'elder-music': 'music', 'elder-chat': 'chat', 'elder-me': 'me' };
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
      '/elder/timeline': 'elder-timeline',
      '/elder/music': 'elder-music',
      '/elder/chat': 'elder-chat',
      '/elder/me': 'elder-me',
      '/elder/sleep': 'elder-sleep',
      '/elder/breath': 'elder-breath',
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
    welcome: '四时安 · 四季平安，按时安心',
    'elder-today': '四时安 · 今天',
    'elder-timeline': '四时安 · 今天的时间线',
    'elder-music': '四时安 · 听曲',
    'elder-chat': '四时安 · 和老安说话',
    'elder-me': '四时安 · 我的',
    'elder-sleep': '四时安 · 睡吧',
    'elder-breath': '四时安 · 慢呼吸',
    'elder-health': '四时安 · 记一笔身体',
    'elder-memories': '四时安 · 回忆',
    'elder-story': '四时安 · 老故事',
    'elder-story-detail': '四时安 · 老故事',
    'child-today': '四时安 · 家人端',
    'child-meds': '四时安 · 药单',
    'child-health': '四时安 · 健康记录',
    'child-settings': '四时安 · 设置'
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
      case 'elder-timeline': html = viewTimeline(); break;
      case 'elder-music': html = viewMusic(); break;
      case 'elder-chat': html = viewChat(); break;
      case 'elder-me': html = viewMe(); break;
      case 'elder-sleep': html = viewSleep(); break;
      case 'elder-breath': html = viewBreathPage(); break;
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
    var s = seasonInfo();
    document.documentElement.dataset.season = s.key;
    document.documentElement.dataset.font = (App.data.settings.fontScale || 100) > 115 ? 'large' : 'normal';
    document.documentElement.style.setProperty('--fs', Math.round(22 * (App.data.settings.fontScale || 100) / 100) + 'px');
    document.title = PAGE_TITLES[App.route.name] || PAGE_TITLES.welcome;

    if (App.route.name !== 'elder-chat') Sound.stopSpeak();
    if (App.lastRoute === 'elder-music' && App.route.name !== 'elder-music') {
      Sound.stopMusic();
      if (App.musicTimer) { root.clearTimeout(App.musicTimer); App.musicTimer = null; }
      App.musicTimerMinutes = 0;
    }
    if (App.route.name !== 'elder-sleep') Sound.ambienceStop();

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
  }

  /* ---------- 欢迎 ---------- */
  function viewWelcome() {
    return (
      '<div class="welcome">' +
        '<div class="welcome-brand">' +
          '<div class="welcome-lockup">' + seal('seal-xl') + '<img class="welcome-bamboo" src="assets/bamboo.svg" alt="" /></div>' +
          '<div class="welcome-word">四时安</div>' +
          '<div class="welcome-en">SISHI AN</div>' +
          '<p class="welcome-slogan">四季平安，按时安心。</p>' +
        '</div>' +
        '<div class="welcome-panel">' +
          '<p class="eyebrow">给长辈，也给家人</p>' +
          '<h1 class="welcome-title">把日子，<br/>过成四时。</h1>' +
          '<p class="welcome-lead">药有人提醒，话有人听，遇事能喊人。<br/>大字、大按钮，第一次用也不用教。</p>' +
          '<div class="role-cards">' +
            '<button class="role-card" data-action="choose-role" data-role="elder">' +
              '<span class="role-seal">长</span>' +
              '<span class="role-body"><b>我是长辈</b><i>大字、大按钮，自己就能用</i></span>' +
              '<span class="role-chev">' + icon('chev') + '</span>' +
            '</button>' +
            '<button class="role-card" data-action="choose-role" data-role="child">' +
              '<span class="role-seal child">家</span>' +
              '<span class="role-body"><b>我是家人</b><i>看今天、改药单、留句话</i></span>' +
              '<span class="role-chev">' + icon('chev') + '</span>' +
            '</button>' +
          '</div>' +
          '<p class="fineprint">演示版 · 记录只存在这台设备上</p>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- 老人端：今天 ---------- */
  function viewToday() {
    var next = Store.nextDose(App.data);
    if (next && next.dayLabel !== '今天') next = null;
    var plan = Store.dayPlan(App.data, Store.dateKey());
    var sidePlan = plan.filter(function (item) {
      return !(next && item.type === 'med' && item.dose && item.dose.medId === next.medId && item.dose.time === next.time);
    });
    var note = Store.unreadNote(App.data);
    var mood = App.data.mood[Store.dateKey()];
    var s = seasonInfo();

    return (
      '<div class="page today-page">' +
        topbar({}) +
        (note ? noteCard(note) : '') +
        '<div class="today-grid">' +
          '<section class="today-main">' +
            '<div class="hero">' +
              '<button class="sos-hero" data-action="sos"><span>求救</span><small>一键喊人</small></button>' +
              '<div class="hero-date" data-live="date">' + Store.cnDate() + '</div>' +
              '<h1 class="hero-hello">' + Store.greeting() + '，<br/>' + esc(App.data.profile.name) + '。</h1>' +
              '<div class="hero-time" data-live="time">' + Store.nowTime() + '</div>' +
              '<div class="hero-season">' + s.label + ' · 今天慢慢来</div>' +
            '</div>' +
            medCard(next) +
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
              '<button class="quick-pill" data-action="go" data-href="/elder/health"><span>' + icon('heart') + '</span>记一笔</button>' +
              '<button class="quick-pill" data-action="go" data-href="/elder/memories"><span>' + icon('photo') + '</span>留个念想</button>' +
            '</div>' +
          '</section>' +
          '<aside class="today-side">' +
            '<div class="side-head"><h2>今天</h2><button class="text-link" data-action="go" data-href="/elder/timeline">看全天</button></div>' +
            '<ol class="mini-timeline">' + sidePlan.slice(0, 6).map(miniItem).join('') + '</ol>' +
            '<div class="side-note">到点会轻声提醒，不催您。</div>' +
          '</aside>' +
        '</div>' +
      '</div>'
    );
  }

  function noteCard(note) {
    return (
      '<section class="note-card">' +
        '<div class="note-head"><span class="note-avatar">' + esc((App.data.profile.childName || '家').slice(0, 1)) + '</span>' +
          '<span class="note-from">' + esc(note.from) + ' 留的话</span><span class="note-time">刚刚</span></div>' +
        '<p class="note-text">' + esc(note.text) + '</p>' +
        '<button class="btn ghost small" data-action="note-ack" data-id="' + note.id + '">听到了</button>' +
      '</section>'
    );
  }

  function gapLabel(minutes) {
    if (minutes <= 0) return '就是现在';
    if (minutes < 60) return '还有 ' + minutes + ' 分钟';
    var hours = Math.floor(minutes / 60);
    var rest = minutes % 60;
    return '还有 ' + hours + ' 小时' + (rest ? ' ' + rest + ' 分钟' : '');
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
    return (
      '<section class="med-card' + (next.overdue ? ' due' : '') + '">' +
        '<div class="med-kicker">下一顿药 · ' + next.dayLabel + ' ' + next.time + '</div>' +
        '<div class="med-main">' +
          '<div class="pill-art"><span></span></div>' +
          '<div class="med-copy"><h2>' + esc(next.name) + '</h2><p>' + esc(next.dose) + ' · ' + esc(next.instruction || '按医嘱吃') + '</p></div>' +
          '<div class="med-time">' + next.time + '</div>' +
        '</div>' +
        '<div class="med-foot">' +
          '<span class="med-count">' + count + '</span>' +
          '<div class="med-actions">' +
            '<button class="btn primary" data-action="take-next">已吃</button>' +
            '<button class="btn ghost" data-action="preview-remind">试听提醒</button>' +
          '</div>' +
        '</div>' +
        (next.note ? '<button class="voice-note" data-action="play-note" data-med="' + next.medId + '">' +
          icon('speaker') + '听孩子说：' + esc(next.note.slice(0, 18)) + (next.note.length > 18 ? '…' : '') + '</button>' : '') +
      '</section>'
    );
  }

  function miniItem(item) {
    var status = item.status === 'done' ? '好了' : item.status === 'now' ? '现在' : '';
    var action = item.type === 'med'
      ? 'data-action="open-dose" data-med="' + item.dose.medId + '" data-time="' + item.dose.time + '" data-dk="' + item.dose.dk + '"'
      : 'data-action="go" data-href="' + (item.href || '#/elder/timeline') + '"';
    return (
      '<li class="tl-item ' + item.status + '" ' + action + '>' +
        '<span class="tl-time">' + item.time + '</span>' +
        '<span class="tl-dot ' + item.type + '">' + icon(item.icon) + '</span>' +
        '<span class="tl-body"><b>' + esc(item.title) + '</b><i>' + esc(item.sub) + '</i></span>' +
        '<span class="tl-status">' + status + '</span>' +
      '</li>'
    );
  }

  /* ---------- 老人端：时间线 ---------- */
  function viewTimeline() {
    var dk = Store.dateKey();
    var plan = Store.dayPlan(App.data, dk);
    return (
      '<div class="page timeline-page">' +
        topbar({ back: '/elder/today' }) +
        '<div class="page-head">' +
          '<p class="eyebrow" data-live="date">' + Store.cnDate() + '</p>' +
          '<h1>今天</h1>' +
          '<p class="page-sub">按时间排好，不着急，一件一件来。</p>' +
        '</div>' +
        '<ol class="big-timeline">' + plan.map(bigItem).join('') + '</ol>' +
        '<div class="anytime">' +
          '<h2>随时可以做</h2>' +
          '<div class="quick-row">' +
            '<button class="quick-pill" data-action="pain-open"><span>' + icon('heart') + '</span>我疼</button>' +
            '<button class="quick-pill" data-action="go" data-href="/elder/health"><span>' + icon('heart') + '</span>记一笔身体</button>' +
            '<button class="quick-pill" data-action="go" data-href="/elder/memories"><span>' + icon('photo') + '</span>留个念想</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function bigItem(item) {
    var status = item.status === 'done' ? '已完成' : item.status === 'now' ? '现在' : '待办';
    var inner =
      '<span class="bt-time">' + item.time + '</span>' +
      '<span class="bt-dot ' + item.type + '">' + icon(item.icon) + '</span>' +
      '<span class="bt-body"><b>' + esc(item.title) + '</b><i>' + esc(item.sub) + '</i></span>' +
      '<span class="bt-status ' + item.status + '">' + status + '</span>';
    if (item.type === 'med') {
      return '<li class="bt-item ' + item.status + '">' +
        '<button class="bt-hit" data-action="open-dose" data-med="' + item.dose.medId + '" data-time="' + item.dose.time + '" data-dk="' + item.dose.dk + '">' + inner + '</button>' +
        (!item.dose.taken ? '<button class="btn tiny" data-action="take-dose" data-med="' + item.dose.medId + '" data-time="' + item.dose.time + '" data-dk="' + item.dose.dk + '">已吃</button>' : '') +
      '</li>';
    }
    return '<li class="bt-item ' + item.status + '"><button class="bt-hit" data-action="go" data-href="' + (item.href || '#/elder/today') + '">' + inner + '</button></li>';
  }

  /* ---------- 老人端：听曲 ---------- */
  function viewMusic() {
    var playing = Sound.isPlaying();
    var current = Sound.currentTrack();
    var track = Sound.TRACKS[current];
    var hour = new Date().getHours();
    var slot = hour < 5 ? '夜深' : hour < 11 ? '晨起' : hour < 18 ? '午后' : '睡前';
    return (
      '<div class="page music-page">' +
        topbar({ back: '/elder/today' }) +
        '<div class="page-head compact"><p class="eyebrow">听曲 · ' + slot + '</p><h1>此刻，听一段。</h1></div>' +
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
        '<div class="track-list">' +
          Sound.TRACKS.map(function (t, i) {
            return '<button class="track-row' + (i === current ? ' on' : '') + '" data-action="music-track" data-index="' + i + '">' +
              '<span class="track-no">0' + (i + 1) + '</span>' +
              '<span class="track-body"><b>' + esc(t.title) + '</b><i>' + esc(t.instrument) + ' · ' + esc(t.en) + '</i></span>' +
              (i === current && playing ? '<span class="track-live"><i></i><i></i><i></i></span>' : '<span class="track-chev">' + icon('chev') + '</span>') +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- 老人端：陪聊 ---------- */
  function viewChat() {
    var messages = App.data.chat || [];
    var speechOn = App.data.settings.speech;
    return (
      '<div class="page chat-page">' +
        topbar({ back: '/elder/today', right: '<button class="chip' + (speechOn ? ' on' : '') + '" data-action="toggle-speech">朗读 ' + (speechOn ? '开' : '关') + '</button>' }) +
        '<div class="chat-layout">' +
          '<aside class="chat-persona">' +
            '<div class="persona-avatar"><span>安</span></div>' +
            '<h1>老安</h1>' +
            '<p>在呢，慢慢说</p>' +
            '<div class="dialect-row">' +
              [['mandarin', '普通话'], ['cantonese', '粤语'], ['sichuan', '四川话']].map(function (d) {
                return '<button class="chip' + (dialect() === d[0] ? ' on' : '') + '" data-action="dialect" data-value="' + d[0] + '">' + d[1] + '</button>';
              }).join('') +
            '</div>' +
            '<p class="persona-note">不催您，不说教。<br/>听不清就再问一遍。</p>' +
          '</aside>' +
          '<section class="chat-main">' +
            '<div class="chat-stream" id="chat-stream">' +
              (messages.length ? messages.map(chatBubble).join('') :
                '<div class="chat-hello"><p>' + esc(Chat.greeting(dialect())) + '</p></div>') +
              (App.chatPending ? '<div class="bubble-row bot"><span class="bubble-avatar">' + seal('seal-xs') + '</span><div class="bubble typing"><i></i><i></i><i></i></div></div>' : '') +
            '</div>' +
            '<div class="chat-topics">' +
              Chat.topics(dialect()).map(function (t) {
                return '<button class="chip" data-action="chat-topic" data-text="' + esc(t) + '">' + esc(t) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="chat-bar">' +
              '<button class="mic-big" data-action="chat-mic">' + icon('mic') + '<span>点一下说话</span></button>' +
              '<input id="chat-input" class="chat-input" placeholder="也可以在这儿打字…" autocomplete="off" />' +
              '<button class="send-btn" data-action="send-chat" aria-label="发送">' + icon('send') + '</button>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>'
    );
  }

  function chatBubble(m) {
    if (m.role === 'user') {
      return '<div class="bubble-row me"><div class="bubble me">' + esc(m.text) + '</div></div>';
    }
    return '<div class="bubble-row bot"><span class="bubble-avatar">' + seal('seal-xs') + '</span><div class="bubble bot">' + esc(m.text) + '</div></div>';
  }

  /* ---------- 老人端：我的 ---------- */
  function viewMe() {
    var s = App.data.settings;
    var season = seasonInfo();
    return (
      '<div class="page me-page">' +
        topbar({}) +
        '<div class="profile-card">' +
          '<div class="profile-avatar">' + esc((App.data.profile.name || '王').slice(0, 1)) + '</div>' +
          '<div class="profile-body"><h2>' + esc(App.data.profile.name) + '</h2><p>' + App.data.profile.age + ' 岁 · 爱听戏</p></div>' +
          '<button class="chip" data-action="role-switch">切换家人端</button>' +
        '</div>' +
        '<section class="setting-card">' +
          '<div class="setting-head"><h3>我的四时</h3><span>换一套颜色，日子也换个心情</span></div>' +
          '<div class="season-row">' +
            SEASON_KEYS.map(function (key) {
              var item = Store.SEASONS[key];
              return '<button class="season-btn' + (season.key === key ? ' on' : '') + '" data-action="season" data-value="' + key + '">' +
                '<span>' + item.char + '</span><b>' + item.name + '</b></button>';
            }).join('') +
          '</div>' +
        '</section>' +
        '<section class="setting-card">' +
          '<div class="setting-row"><div class="setting-label">字号</div><div class="setting-sub">拖住圆点左右拉，A 越大字越大</div></div>' +
          '<div class="font-slider">' +
            '<span class="fs-cap min">A</span>' +
            '<input id="font-range" type="range" min="90" max="130" step="1" value="' + (s.fontScale || 100) + '" />' +
            '<span class="fs-cap max">A</span>' +
          '</div>' +
        '</section>' +
        '<section class="setting-card">' +
          '<div class="setting-row"><div><div class="setting-label">老安的口音</div><div class="setting-sub">普通话、粤语、四川话</div></div></div>' +
          '<div class="dialect-row">' +
            [['mandarin', '普通话'], ['cantonese', '粤语'], ['sichuan', '四川话']].map(function (d) {
              return '<button class="chip' + (s.dialect === d[0] ? ' on' : '') + '" data-action="dialect" data-value="' + d[0] + '">' + d[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="switch-row"><span>声音</span><button class="switch' + (s.sound ? ' on' : '') + '" data-action="toggle-sound" aria-label="声音"></button></div>' +
          '<div class="switch-row"><span>朗读</span><button class="switch' + (s.speech ? ' on' : '') + '" data-action="toggle-speech" aria-label="朗读"></button></div>' +
        '</section>' +
        '<section class="setting-card">' +
          '<button class="link-row" data-action="go" data-href="/elder/health"><span>' + icon('heart') + '身体记录</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="go" data-href="/elder/memories"><span>' + icon('photo') + '我的回忆</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="go" data-href="/elder/story"><span>' + icon('story') + '老故事</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="about"><span>' + icon('leaf') + '关于四时安</span>' + icon('chev') + '</button>' +
        '</section>' +
        '<button class="btn ghost danger" data-action="reset">清空演示数据</button>' +
        '<p class="fineprint">四时安 · 演示版<br/>记录只存在这台设备上</p>' +
      '</div>'
    );
  }

  /* ---------- 老人端：睡眠 ---------- */
  function viewSleep() {
    if (App.sleeping) {
      return (
        '<div class="sleep-page sleeping">' +
          '<div class="sleep-moon"></div>' +
          '<h1>晚安，' + esc(App.data.profile.name) + '。</h1>' +
          '<p>灯关小一点，慢慢睡。</p>' +
          '<button class="btn ghost small sleep-help" data-action="sleep-help">需要帮忙？</button>' +
          '<button class="sleep-wake" data-action="sleep-wake">我醒了</button>' +
        '</div>'
      );
    }
    var log = (App.data.sleep || [])[0];
    return (
      '<div class="page sleep-page">' +
        '<div class="sleep-top">' +
          '<button class="back-btn light" data-action="go" data-href="/elder/today">' + icon('back') + '<span>返回</span></button>' +
          '<span class="sleep-brand">四时安 · 睡吧</span>' +
          '<button class="chip" data-action="sleep-log">' + (log ? '昨晚记录' : '记昨晚') + '</button>' +
        '</div>' +
        '<div class="sleep-hero">' +
          '<div class="sleep-moon"></div>' +
          '<p class="eyebrow">' + Store.cnDate() + '</p>' +
          '<h1>该歇了。</h1>' +
          '<p class="sleep-sub">不检测睡眠，只陪您把灯关小。</p>' +
          '<button class="btn sleep-btn" data-action="sleep-start">睡吧</button>' +
        '</div>' +
        '<div class="sleep-sounds">' +
          '<h3>听点什么</h3>' +
          '<div class="sound-grid">' +
            [['rain', '雨声', '细细的雨'], ['wave', '海浪', '一浪一浪'], ['pine', '竹风', '风吹竹林']].map(function (s) {
              return '<button class="sound-card' + (App.ambienceKind === s[0] ? ' on' : '') + '" data-action="sleep-sound" data-kind="' + s[0] + '">' +
                '<span>' + icon('music') + '</span><b>' + s[1] + '</b><i>' + s[2] + '</i></button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="sleep-breath">' +
          '<div><h3>睡不着？</h3><p>跟着圆圈慢慢呼吸，4 秒吸、7 秒停、8 秒呼。</p></div>' +
          '<button class="btn ghost" data-action="breath-open">慢呼吸</button>' +
        '</div>' +
        (log ? '<div class="sleep-last">昨晚：' + esc(log.quality) + ' · 醒 ' + esc(log.wakeups) + ' 次 · ' + esc(log.dreams) + '</div>' : '') +
      '</div>'
    );
  }

  function viewBreathPage() {
    return '<div class="page breath-page">' + topbar({ back: '/elder/sleep' }) + '<div class="breath-stage" id="breath-stage"><div class="breath-circle"><span id="breath-text">吸气</span></div><p>跟着圆圈，慢慢来</p><button class="btn ghost" data-action="breath-open">开始</button></div></div>';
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
            '<button class="btn primary" data-action="story-play" data-id="' + id + '">' + icon('speaker') + ' 听老安讲</button>' +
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
        '<div class="child-head"><p class="eyebrow">家人端 · 今天</p><h1>' + esc(App.data.profile.name) + '今天</h1><p class="page-sub">看一眼就好，不用一直盯着。</p></div>' +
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
        '<div class="child-head"><p class="eyebrow">设置</p><h1>四时安</h1><p class="page-sub">切换身份，就能看到两端的同一份记录。</p></div>' +
        '<div class="child-card">' +
          '<button class="link-row" data-action="role-switch"><span>切换到长辈端</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="about"><span>关于四时安</span>' + icon('chev') + '</button>' +
          '<button class="link-row" data-action="reset"><span>清空演示数据</span>' + icon('chev') + '</button>' +
        '</div>' +
        '<p class="fineprint">演示版 · 记录存在这台设备上<br/>两端实时同步需在服务器版中实现。</p>' +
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
      '<button class="btn primary wide" data-action="save-note">发给孩子</button>'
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
      sheetHead('关于四时安', '四季平安，按时安心') +
      '<div class="about-brand">' + seal('seal-lg') + '<div><b>四时安</b><i>SISHI AN</i></div></div>' +
      '<p class="sheet-comfort">四时安是一位懂古风、会聊天的数字老友。提醒吃药，陪您说话，遇事能喊人。</p>' +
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
            '<p class="sos-line">如果很急，直接拨下面的电话。老安在这儿陪着您。</p>' +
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

  function startBreathOverlay() {
    stopBreath();
    var el = document.createElement('div');
    el.className = 'breath-overlay';
    el.innerHTML =
      '<div class="breath-panel">' +
        '<button class="sheet-close" data-action="breath-close" aria-label="关闭">' + icon('close') + '</button>' +
        '<p class="eyebrow">慢呼吸</p>' +
        '<div class="breath-orb" id="breath-orb"><span id="breath-label">吸气</span></div>' +
        '<p class="breath-hint" id="breath-hint">4 秒吸气 · 7 秒停 · 8 秒呼气</p>' +
        '<p class="breath-round" id="breath-round">第 1 / 4 轮</p>' +
      '</div>';
    document.body.appendChild(el);
    root.requestAnimationFrame(function () { el.classList.add('open'); });
    var phases = [
      { label: '吸气', seconds: 4, cls: 'inhale' },
      { label: '停一停', seconds: 7, cls: 'hold' },
      { label: '呼气', seconds: 8, cls: 'exhale' }
    ];
    var phase = 0;
    var round = 1;
    var timer = null;
    var orb = el.querySelector('#breath-orb');
    var label = el.querySelector('#breath-label');
    var roundEl = el.querySelector('#breath-round');

    function step() {
      var p = phases[phase];
      label.textContent = p.label;
      orb.className = 'breath-orb ' + p.cls;
      timer = root.setTimeout(function () {
        phase += 1;
        if (phase >= phases.length) {
          phase = 0;
          round += 1;
          if (round > 4) {
            label.textContent = '好了';
            orb.className = 'breath-orb done';
            roundEl.textContent = '四轮完成，慢慢睁开眼睛';
            return;
          }
          roundEl.textContent = '第 ' + round + ' / 4 轮';
        }
        step();
      }, p.seconds * 1000);
    }
    step();
    App.breath = {
      el: el,
      stop: function () {
        if (timer) root.clearTimeout(timer);
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }

  function stopBreath() {
    if (App.breath) { App.breath.stop(); App.breath = null; }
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
      case 'season': {
        App.data.settings.season = value;
        Store.save(App.data);
        toast('换成' + Store.SEASONS[value].label + '了');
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
      case 'breath-open': startBreathOverlay(); break;
      case 'breath-close': stopBreath(); break;
      case 'sleep-start': {
        App.sleeping = true;
        App.data.lastSleep = Store.dateKey();
        Store.save(App.data);
        if (App.data.settings.sound) { Sound.cue('bell', App.data.settings.volume); Sound.ambienceStart('rain', App.data.settings.volume); }
        render();
        break;
      }
      case 'sleep-wake': {
        App.sleeping = false;
        Sound.ambienceStop();
        render();
        break;
      }
      case 'sleep-help': {
        openSheet(
          sheetHead('要帮忙吗？', '灯已经调暗了') +
          '<div class="sleep-help-list">' +
            '<button class="btn ghost wide" data-action="sleep-help-close">喝口水</button>' +
            '<button class="btn ghost wide" data-action="sleep-help-close">去趟厕所</button>' +
            '<button class="btn ghost wide" data-action="sleep-help-close">还是睡不着</button>' +
          '</div>'
        );
        break;
      }
      case 'sleep-help-close': closeSheet(); break;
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
      document.documentElement.dataset.font = scale > 115 ? 'large' : 'normal';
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
    try { seen = !!root.sessionStorage.getItem('sishian-splash'); } catch (e) {}
    if (seen) {
      splash.parentNode.removeChild(splash);
      document.documentElement.classList.remove('splashing');
      return;
    }
    var leave = function () {
      if (!splash || splash.dataset.leaving) return;
      splash.dataset.leaving = '1';
      try { root.sessionStorage.setItem('sishian-splash', '1'); } catch (e) {}
      splash.classList.add('out');
      document.documentElement.classList.remove('splashing');
      root.setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 620);
    };
    root.setTimeout(leave, 2400);
    splash.addEventListener('pointerdown', leave, { passive: true });
  }

  function init() {
    App.data = Store.load();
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

