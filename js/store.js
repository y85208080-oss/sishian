(function (root) {
  'use strict';

  var KEY = 'sishian-v1';

  var SEASONS = {
    winter: { key: 'winter', char: '梅', name: '冬', label: '冬 · 梅', accent: '#B4473A', soft: '#F4E4DF', deep: '#8E3A31' },
    spring: { key: 'spring', char: '兰', name: '春', label: '春 · 兰', accent: '#4F7265', soft: '#E4EEE7', deep: '#34584C' },
    summer: { key: 'summer', char: '竹', name: '夏', label: '夏 · 竹', accent: '#5D7C54', soft: '#E8EFE2', deep: '#3E5A37' },
    autumn: { key: 'autumn', char: '菊', name: '秋', label: '秋 · 菊', accent: '#B07A3C', soft: '#F3E8D6', deep: '#845527' }
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function dateKey(d) {
    var date = d || new Date();
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function nowTime() {
    var d = new Date();
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function cnDate(d) {
    var date = d || new Date();
    var months = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
    var days = ['日', '一', '二', '三', '四', '五', '六'];
    return months[date.getMonth()] + '月' + date.getDate() + '日 星期' + days[date.getDay()];
  }

  function greeting(d) {
    var h = (d || new Date()).getHours();
    if (h < 6) return '夜深了';
    if (h < 11) return '早上好';
    if (h < 13) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }

  function seasonOf(d) {
    var m = (d || new Date()).getMonth() + 1;
    if (m === 12 || m <= 2) return SEASONS.winter;
    if (m <= 5) return SEASONS.spring;
    if (m <= 8) return SEASONS.summer;
    return SEASONS.autumn;
  }

  function seed() {
    return {
      version: 1,
      account: { role: null, onboarded: false },
      profile: {
        name: '王秀兰',
        age: 72,
        childName: '小敏',
        phone: '13800001111',
        relation: '妈妈'
      },
      meds: [
        { id: 'm1', name: '降压药', dose: '1 片', times: ['07:30'], instruction: '温水送服', note: '妈，降压药早上吃，吃完再吃早饭。', on: true },
        { id: 'm2', name: '降糖药', dose: '1 片', times: ['12:30'], instruction: '饭后吃', note: '这个饭后吃，一次一片。', on: true },
        { id: 'm3', name: '钙片', dose: '1 片', times: ['18:30'], instruction: '晚饭后', note: '', on: true }
      ],
      taken: {},
      reminded: {},
      snoozed: {},
      mood: {},
      notes: [],
      vitals: [],
      pains: [],
      memories: [],
      chat: [],
      sleep: [],
      hints: [],
      sos: [],
      lastMusic: null,
      lastBreath: null,
      lastSleep: null,
      favorites: [],
      settings: {
        fontScale: 100,
        dialect: 'mandarin',
        sound: true,
        speech: true,
        season: 'auto',
        volume: 0.6
      }
    };
  }

  function merge(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    var out = base;
    Object.keys(saved).forEach(function (key) {
      if (saved[key] !== undefined) out[key] = saved[key];
    });
    out.account = Object.assign(base.account, saved.account || {});
    out.profile = Object.assign(base.profile, saved.profile || {});
    out.settings = Object.assign(base.settings, saved.settings || {});
    return out;
  }

  function load() {
    try {
      var raw = root.localStorage.getItem(KEY);
      if (!raw) return seed();
      return merge(seed(), JSON.parse(raw));
    } catch (error) {
      return seed();
    }
  }

  function save(data) {
    try {
      root.localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      return false;
    }
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function timeToDate(dayKey, hhmm) {
    var parts = dayKey.split('-').map(Number);
    var hm = hhmm.split(':').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2], hm[0], hm[1], 0, 0);
  }

  function minutesUntil(target, now) {
    return Math.round((target.getTime() - (now || new Date()).getTime()) / 60000);
  }

  function doseKey(medId, time) { return medId + '|' + time; }

  function dosesFor(data, dk) {
    var list = [];
    (data.meds || []).forEach(function (med) {
      if (med.on === false) return;
      (med.times || []).forEach(function (time) {
        var key = doseKey(med.id, time);
        var taken = data.taken && data.taken[dk] && data.taken[dk][key];
        list.push({
          medId: med.id,
          name: med.name,
          dose: med.dose,
          time: time,
          instruction: med.instruction || '',
          note: med.note || '',
          key: key,
          taken: !!taken,
          takenAt: taken || null,
          at: timeToDate(dk, time),
          dk: dk
        });
      });
    });
    list.sort(function (a, b) { return a.time.localeCompare(b.time); });
    return list;
  }

  function nextDose(data, from) {
    var now = from || new Date();
    var start = dateKey(now);
    var best = null;
    for (var offset = 0; offset < 3; offset += 1) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
      var dk = dateKey(d);
      var doses = dosesFor(data, dk);
      for (var i = 0; i < doses.length; i += 1) {
        var dose = doses[i];
        if (dose.taken) continue;
        var diff = minutesUntil(dose.at, now);
        if (diff < -180) continue;
        if (!best || dose.at < best.at) best = dose;
      }
      if (best && offset === 0) break;
      if (best) break;
    }
    if (!best) return null;
    var minutes = minutesUntil(best.at, now);
    best.minutes = minutes;
    best.overdue = minutes < 0;
    best.dayLabel = dateKey(best.at) === dateKey(now) ? '今天' : '明天';
    return best;
  }

  function markTaken(data, medId, time, when) {
    var dk = dateKey(when || new Date());
    if (!data.taken[dk]) data.taken[dk] = {};
    data.taken[dk][doseKey(medId, time)] = (when || new Date()).getTime();
    return data;
  }

  function snooze(data, dose, minutes) {
    var until = Date.now() + (minutes || 10) * 60000;
    data.snoozed[dose.dk + '|' + dose.key] = until;
    return until;
  }

  function isSnoozed(data, dose) {
    var until = data.snoozed[dose.dk + '|' + dose.key];
    return until && until > Date.now();
  }

  function wasReminded(data, dose) {
    return !!(data.reminded[dose.dk] && data.reminded[dose.dk][dose.key]);
  }

  function setReminded(data, dose) {
    if (!data.reminded[dose.dk]) data.reminded[dose.dk] = {};
    data.reminded[dose.dk][dose.key] = Date.now();
  }

  function dayPlan(data, dk, now) {
    var n = now || new Date();
    var plan = dosesFor(data, dk).map(function (dose) {
      var diff = minutesUntil(dose.at, n);
      var status = dose.taken ? 'done' : (diff <= 60 && diff >= -180 ? 'now' : 'todo');
      return {
        type: 'med', time: dose.time, title: dose.name, sub: dose.dose + ' · ' + dose.instruction,
        status: status, dose: dose, icon: 'pill', href: '#/elder/timeline'
      };
    });

    function event(time, type, title, sub, icon, done, href) {
      var at = timeToDate(dk, time);
      var diff = minutesUntil(at, n);
      plan.push({
        type: type, time: time, title: title, sub: sub, icon: icon,
        status: done ? 'done' : (diff <= 45 && diff >= -90 ? 'now' : 'todo'),
        href: href
      });
    }

    event('09:30', 'music', '晨起听曲', '古筝 · 松风', 'music', data.lastMusic === dk, '#/elder/music');
    event('10:30', 'health', '记一笔身体', '血压、体重、今天的感觉', 'heart', (data.vitals || []).some(function (v) { return v.dk === dk; }), '#/elder/health');
    event('15:00', 'breath', '慢呼吸', '4-7-8 · 跟着圆圈', 'breath', data.lastBreath === dk, '#/elder/breath');
    event('19:00', 'memory', '留个念想', '拍张照、写句话', 'photo', (data.memories || []).some(function (m) { return m.dk === dk; }), '#/elder/memories');
    event('20:00', 'story', '听个老故事', '五六十年代 · 老北京', 'story', false, '#/elder/story');
    event('21:30', 'sleep', '睡前准备', '关灯 · 雨声 · 慢慢睡', 'moon', data.lastSleep === dk, '#/elder/sleep');

    plan.sort(function (a, b) { return a.time.localeCompare(b.time); });
    return plan;
  }

  function addMed(data, med) {
    var item = {
      id: uid('med'),
      name: (med.name || '').trim() || '新药',
      dose: (med.dose || '').trim() || '1 片',
      times: (med.times && med.times.length ? med.times : ['08:00']).slice(),
      instruction: (med.instruction || '').trim(),
      note: (med.note || '').trim(),
      on: true
    };
    data.meds.push(item);
    return item;
  }

  function updateMed(data, id, patch) {
    data.meds = data.meds.map(function (m) {
      if (m.id !== id) return m;
      return Object.assign({}, m, patch);
    });
  }

  function removeMed(data, id) {
    data.meds = data.meds.filter(function (m) { return m.id !== id; });
  }

  function cnNumber(value) {
    if (/^\d+$/.test(value)) return parseInt(value, 10);
    var map = { '一': 1, '二': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };
    if (value === '十') return 10;
    if (value.indexOf('十') === 0) return 10 + (map[value.charAt(1)] || 0);
    if (value.indexOf('十') > 0) {
      var parts = value.split('十');
      return (map[parts[0]] || 0) * 10 + (map[parts[1]] || 0);
    }
    return map[value] || 0;
  }

  function parseMedSentence(text) {
    var t = (text || '').replace(/\s+/g, '');
    var result = { name: '', dose: '', times: [], instruction: '', note: '' };
    var hourPart = '(\\d{1,2}|[一二三四五六七八九十]{1,3})';

    var doseMatch = t.match(/([一二两三四五六七八九十\d]+)\s*(片|粒|颗|袋|支|毫升|ml)/);
    if (doseMatch) result.dose = cnNumber(doseMatch[1]) + ' ' + doseMatch[2];
    else result.dose = '1 片';

    if (/温水|温开水/.test(t)) result.instruction = '温水送服';
    else if (/饭后|餐后/.test(t)) result.instruction = '饭后吃';
    else if (/饭前|餐前/.test(t)) result.instruction = '饭前吃';
    else if (/睡前/.test(t)) result.instruction = '睡前吃';

    var slots = [];
    var timeRe = new RegExp('(早上|早晨|上午|中午|下午|晚上|傍晚|睡前)\\s*' + hourPart + '?\\s*点?(半)?', 'g');
    var m;
    while ((m = timeRe.exec(t))) {
      var period = m[1];
      if (period === '睡前' && !m[2]) { slots.push('21:30'); continue; }
      var hour = m[2] ? cnNumber(m[2]) : (/早上|早晨|上午/.test(period) ? 8 : /中午|下午/.test(period) ? 12 : 18);
      if (/中午|下午|晚上|傍晚/.test(period) && hour < 12) hour += 12;
      if (/早上|上午/.test(period) && hour === 12) hour = 8;
      var min = m[3] ? 30 : 0;
      slots.push(pad(hour) + ':' + pad(min));
    }
    if (!slots.length) {
      if (/早上|早晨|上午/.test(t)) slots.push('08:00');
      else if (/中午|下午/.test(t)) slots.push('12:30');
      else if (/晚上|傍晚/.test(t)) slots.push('18:30');
      else if (/睡前/.test(t)) slots.push('21:30');
      else slots.push('08:00');
    }
    result.times = slots.filter(function (v, i, a) { return a.indexOf(v) === i; });

    var cleaned = t
      .replace(new RegExp('(早上|早晨|上午|中午|下午|晚上|傍晚|睡前)\\s*' + hourPart + '?\\s*点?(半)?', 'g'), '')
      .replace(/每天|每日|一天|一次|两次|三次/g, '')
      .replace(/吃|服用|口服/g, '')
      .replace(/([一二两三四五六七八九十\d]+)\s*(片|粒|颗|袋|支|毫升|ml)/g, '')
      .replace(/温水送服|温开水送服|饭后吃|饭前吃|睡前吃|饭后|饭前|温水|温开水/g, '')
      .replace(/[，。；、,.;\s]/g, '');
    if (cleaned.length >= 2) result.name = cleaned.slice(0, 12);
    if (!result.name) result.name = '新药';
    return result;
  }

  function addVital(data, item) {
    data.vitals.unshift(Object.assign({ id: uid('v'), dk: dateKey(), ts: Date.now() }, item));
    if (data.vitals.length > 60) data.vitals.length = 60;
  }

  function addPain(data, item) {
    data.pains.unshift(Object.assign({ id: uid('p'), dk: dateKey(), ts: Date.now() }, item));
    if (data.pains.length > 30) data.pains.length = 30;
  }

  function addSleep(data, item) {
    data.sleep = (data.sleep || []).filter(function (s) { return s.dk !== dateKey(); });
    data.sleep.unshift(Object.assign({ id: uid('s'), dk: dateKey(), ts: Date.now() }, item));
    if (data.sleep.length > 30) data.sleep.length = 30;
  }

  function addMemory(data, item) {
    data.memories.unshift(Object.assign({ id: uid('mem'), dk: dateKey(), ts: Date.now() }, item));
    if (data.memories.length > 6) data.memories.length = 6;
  }

  function pushNote(data, text, from) {
    data.notes.unshift({ id: uid('n'), text: text, from: from || data.profile.childName, read: false, ts: Date.now(), dk: dateKey() });
    if (data.notes.length > 20) data.notes.length = 20;
  }

  function unreadNote(data) {
    for (var i = 0; i < data.notes.length; i += 1) {
      if (!data.notes[i].read) return data.notes[i];
    }
    return null;
  }

  root.Store = {
    KEY: KEY,
    SEASONS: SEASONS,
    seed: seed,
    load: load,
    save: save,
    dateKey: dateKey,
    nowTime: nowTime,
    cnDate: cnDate,
    greeting: greeting,
    seasonOf: seasonOf,
    uid: uid,
    dosesFor: dosesFor,
    nextDose: nextDose,
    markTaken: markTaken,
    snooze: snooze,
    isSnoozed: isSnoozed,
    wasReminded: wasReminded,
    setReminded: setReminded,
    dayPlan: dayPlan,
    addMed: addMed,
    updateMed: updateMed,
    removeMed: removeMed,
    parseMedSentence: parseMedSentence,
    addVital: addVital,
    addPain: addPain,
    addSleep: addSleep,
    addMemory: addMemory,
    pushNote: pushNote,
    unreadNote: unreadNote
  };
})(window);
