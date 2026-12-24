(function (root) {
  'use strict';

  var ctx = null;
  var master = null;
  var ambience = null;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
      return ctx;
    }
    var Ctor = root.AudioContext || root.webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);
    return ctx;
  }

  function noiseBuffer(type, seconds) {
    var audio = ensure();
    if (!audio) return null;
    var length = Math.floor(audio.sampleRate * (seconds || 2));
    var buffer = audio.createBuffer(1, length, audio.sampleRate);
    var data = buffer.getChannelData(0);
    var last = 0;
    for (var i = 0; i < length; i += 1) {
      var white = Math.random() * 2 - 1;
      if (type === 'brown') {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      } else if (type === 'pink') {
        last = 0.98 * last + 0.02 * white;
        data[i] = (white * 0.5 + last * 1.6) * 0.6;
      } else {
        data[i] = white * 0.55;
      }
    }
    return buffer;
  }

  function pluck(freq, startAt, peak, options) {
    var audio = ensure();
    if (!audio || !master) return;
    var opts = options || {};
    var t = Math.max(startAt || audio.currentTime, audio.currentTime + 0.01);
    var gain = audio.createGain();
    var filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(opts.bright ? 3400 : 2300, t);
    filter.frequency.exponentialRampToValueAtTime(680, t + (opts.decay || 2.6));

    var osc = audio.createOscillator();
    osc.type = opts.bright ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    var overtone = audio.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * (opts.bright ? 2.01 : 3.01), t);
    var overtoneGain = audio.createGain();
    overtoneGain.gain.value = opts.bright ? 0.15 : 0.09;

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    var volume = Math.max(0.0002, peak || 0.12);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + (opts.attack || 0.01));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + (opts.decay || 2.8));
    osc.start(t);
    overtone.start(t);
    osc.stop(t + (opts.decay || 2.8) + 0.1);
    overtone.stop(t + (opts.decay || 2.8) + 0.1);
  }

  function flute(freq, startAt, duration, peak) {
    var audio = ensure();
    if (!audio || !master) return;
    var t = Math.max(startAt || audio.currentTime, audio.currentTime + 0.02);
    var gain = audio.createGain();
    var osc = audio.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    var vibrato = audio.createOscillator();
    vibrato.frequency.value = 4.4;
    var vibratoGain = audio.createGain();
    vibratoGain.gain.value = freq * 0.005;
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peak || 0.045, t + 0.18);
    gain.gain.setValueAtTime(peak || 0.045, t + duration - 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(gain);
    gain.connect(master);

    var breath = audio.createBufferSource();
    breath.buffer = noiseBuffer('pink', Math.min(1.2, duration));
    var breathFilter = audio.createBiquadFilter();
    breathFilter.type = 'bandpass';
    breathFilter.frequency.value = freq * 2;
    breathFilter.Q.value = 1.2;
    var breathGain = audio.createGain();
    breathGain.gain.value = 0.015;
    breath.connect(breathFilter);
    breathFilter.connect(breathGain);
    breathGain.connect(master);

    osc.start(t);
    vibrato.start(t);
    breath.start(t);
    osc.stop(t + duration + 0.1);
    vibrato.stop(t + duration + 0.1);
    breath.stop(t + duration);
  }

  function gong(freq, startAt, peak, decay) {
    var audio = ensure();
    if (!audio || !master) return;
    var t = Math.max(startAt || audio.currentTime, audio.currentTime + 0.02);
    [1, 2.32, 4.25, 6.63].forEach(function (ratio, index) {
      var osc = audio.createOscillator();
      var gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * ratio;
      var level = (peak || 0.08) / (index + 1.6);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(level, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (decay || 3.4) * (1 - index * 0.16));
      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + (decay || 3.4));
    });
  }

  function cue(kind, volume) {
    var audio = ensure();
    if (!audio) return;
    var v = Math.max(0.1, Math.min(1, typeof volume === 'number' ? volume : 0.6));
    var t = audio.currentTime + 0.04;
    if (kind === 'remind') {
      flute(587.33, t, 1.5, 0.05 * v);
      flute(659.25, t + 1.05, 1.5, 0.05 * v);
      flute(783.99, t + 2.1, 2.0, 0.045 * v);
      return;
    }
    if (kind === 'bell') {
      gong(196, t, 0.09 * v, 4.4);
      return;
    }
    if (kind === 'soft') {
      pluck(523.25, t, 0.06 * v, { decay: 1.4 });
      return;
    }
    pluck(523.25, t, 0.09 * v, { decay: 2.2 });
    pluck(659.25, t + 0.16, 0.075 * v, { decay: 2.2 });
    pluck(783.99, t + 0.34, 0.06 * v, { decay: 2.6 });
  }

  /* ---------- 听曲：三段生成式古乐 ---------- */
  var TRACKS = [
    {
      id: 'songfeng', title: '松风', en: 'PINE WIND', instrument: '古琴',
      poem: '松风吹解带，山月照弹琴。', root: 196.0, scale: [0, 2, 4, 7, 9], tempo: 2500, density: 0.55, bright: false
    },
    {
      id: 'pinghu', title: '平湖', en: 'CALM LAKE', instrument: '琵琶',
      poem: '湖光秋月两相和，潭面无风镜未磨。', root: 220.0, scale: [0, 2, 5, 7, 9], tempo: 1900, density: 0.7, bright: true
    },
    {
      id: 'chunjiang', title: '春江', en: 'SPRING RIVER', instrument: '古筝',
      poem: '春江潮水连海平，海上明月共潮生。', root: 174.61, scale: [0, 3, 5, 7, 10], tempo: 2800, density: 0.45, bright: false
    }
  ];

  var musicTimer = null;
  var playing = false;
  var trackIndex = 0;
  var musicGain = null;

  function musicEnsure() {
    var audio = ensure();
    if (!audio) return false;
    if (!musicGain) {
      musicGain = audio.createGain();
      musicGain.gain.value = 0.5;
      musicGain.connect(master);
    }
    return true;
  }

  function scheduleMusic() {
    if (!playing || !ctx) return;
    var track = TRACKS[trackIndex];
    var semi = track.scale[Math.floor(Math.random() * track.scale.length)];
    if (Math.random() < 0.3) semi += 12;
    pluck(track.root * Math.pow(2, semi / 12), ctx.currentTime + 0.05, 0.22, { decay: 3.2, bright: track.bright });
    if (Math.random() < track.density) {
      var high = track.scale[Math.floor(Math.random() * track.scale.length)] + 12;
      pluck(track.root * Math.pow(2, high / 12), ctx.currentTime + 0.18, 0.09, { decay: 2.4, bright: track.bright });
    }
    if (Math.random() < 0.18) gong(track.root / 2, ctx.currentTime + 0.4, 0.035, 3.2);
    musicTimer = root.setTimeout(scheduleMusic, track.tempo + Math.random() * 900);
  }

  function startMusic(index) {
    if (!musicEnsure()) return false;
    if (typeof index === 'number') trackIndex = index;
    playing = true;
    if (musicTimer) root.clearTimeout(musicTimer);
    scheduleMusic();
    return true;
  }

  function stopMusic() {
    playing = false;
    if (musicTimer) { root.clearTimeout(musicTimer); musicTimer = null; }
  }

  function toggleMusic(index) {
    if (playing && (typeof index !== 'number' || index === trackIndex)) {
      stopMusic();
      return false;
    }
    stopMusic();
    return startMusic(typeof index === 'number' ? index : trackIndex);
  }

  function setMusicVolume(value) {
    if (!musicGain || !ctx) return;
    musicGain.gain.setTargetAtTime(Math.max(0.05, Math.min(0.9, value)), ctx.currentTime, 0.2);
  }

  /* ---------- 雨 / 海浪 / 竹风 ---------- */
  function stopAmbience() {
    if (!ambience) return;
    try {
      ambience.gain.gain.cancelScheduledValues(ctx.currentTime);
      ambience.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
      var source = ambience.source;
      var lfo = ambience.lfo;
      root.setTimeout(function () {
        try { source.stop(); } catch (e) {}
        try { if (lfo) lfo.stop(); } catch (e) {}
      }, 900);
    } catch (e) {}
    ambience = null;
  }

  function ambienceStart(kind, volume) {
    var audio = ensure();
    if (!audio) return;
    stopAmbience();
    var target = Math.max(0.001, Math.min(1, (typeof volume === 'number' ? volume : 0.6) * 0.24));
    var gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(target, audio.currentTime + 1.4);
    gain.connect(master);

    var source = audio.createBufferSource();
    var filter = audio.createBiquadFilter();
    var lfo = null;
    var lfoGain = null;

    if (kind === 'wave') {
      source.buffer = noiseBuffer('brown', 3);
      filter.type = 'lowpass';
      filter.frequency.value = 620;
      lfo = audio.createOscillator();
      lfo.frequency.value = 0.18;
      lfoGain = audio.createGain();
      lfoGain.gain.value = 0.22;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      source.connect(filter);
      filter.connect(gain);
    } else if (kind === 'pine') {
      source.buffer = noiseBuffer('pink', 3);
      filter.type = 'bandpass';
      filter.frequency.value = 780;
      filter.Q.value = 0.7;
      lfo = audio.createOscillator();
      lfo.frequency.value = 0.12;
      lfoGain = audio.createGain();
      lfoGain.gain.value = 0.16;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      source.connect(filter);
      filter.connect(gain);
    } else {
      source.buffer = noiseBuffer('white', 3);
      filter.type = 'highpass';
      filter.frequency.value = 1200;
      source.connect(filter);
      filter.connect(gain);
      var rainLfo = audio.createOscillator();
      rainLfo.frequency.value = 0.35;
      var rainGain = audio.createGain();
      rainGain.gain.value = 0.05;
      rainLfo.connect(rainGain);
      rainGain.connect(gain.gain);
      rainLfo.start();
      lfo = rainLfo;
    }

    source.loop = true;
    source.start();
    ambience = { gain: gain, source: source, lfo: lfo, kind: kind };
  }

  /* ---------- 语音 ---------- */
  var speaking = false;

  function pickVoice(lang) {
    if (!root.speechSynthesis) return null;
    var voices = root.speechSynthesis.getVoices() || [];
    var exact = voices.filter(function (v) { return v.lang && v.lang.toLowerCase() === lang.toLowerCase(); });
    if (exact.length) return exact[0];
    var prefix = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(lang.split('-')[0]) === 0; });
    return prefix[0] || voices[0] || null;
  }

  function speak(text, options) {
    if (!root.speechSynthesis || !text) return false;
    var opts = options || {};
    try { root.speechSynthesis.cancel(); } catch (e) {}
    var utter = new SpeechSynthesisUtterance(text);
    var lang = opts.dialect === 'cantonese' ? 'zh-HK' : 'zh-CN';
    utter.lang = lang;
    utter.rate = opts.rate || 0.86;
    utter.pitch = opts.pitch || 0.96;
    utter.volume = Math.max(0.1, Math.min(1, opts.volume || 0.9));
    var voice = pickVoice(lang);
    if (voice) utter.voice = voice;
    utter.onstart = function () { speaking = true; };
    utter.onend = function () { speaking = false; };
    utter.onerror = function () { speaking = false; };
    try { root.speechSynthesis.speak(utter); return true; } catch (e) { return false; }
  }

  function stopSpeak() {
    try { root.speechSynthesis.cancel(); } catch (e) {}
    speaking = false;
  }

  root.Sound = {
    cue: cue,
    speak: speak,
    stopSpeak: stopSpeak,
    isSpeaking: function () { return speaking; },
    TRACKS: TRACKS,
    startMusic: startMusic,
    stopMusic: stopMusic,
    toggleMusic: toggleMusic,
    isPlaying: function () { return playing; },
    currentTrack: function () { return trackIndex; },
    setMusicVolume: setMusicVolume,
    ambienceStart: ambienceStart,
    ambienceStop: stopAmbience
  };
})(window);
