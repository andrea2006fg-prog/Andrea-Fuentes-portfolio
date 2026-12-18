/* Sonido sintetizado con Web Audio (sin archivos externos).
   Solo suena tras una interacción del visitante y puede silenciarse. */
(function () {
  var ctx = null, master = null, engine = null, noiseBuf = null;

  function on() { return SR.state.data.sound; }

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state !== "running" && ctx.resume) ctx.resume();
    return ctx;
  }

  /* Ejecuta un sonido cuando el contexto está realmente en marcha.
     Si el navegador lo había suspendido, espera a que se reanude
     en lugar de programar el sonido en un reloj parado (se perdía). */
  function play(fn) {
    if (!on() || !ensure()) return;
    if (ctx.state === "running") { fn(ctx.currentTime); return; }
    var p = ctx.resume && ctx.resume();
    if (p && p.then) p.then(function () { if (ctx.state === "running") fn(ctx.currentTime); });
  }

  /* Motor de coche: dos dientes de sierra + subgrave, filtro suave y
     pulsos de cilindro (modulación de volumen). Nunca dura menos de
     ~1,2 s y al soltar baja de vueltas antes de apagarse. */
  var IDLE = 46;
  var ENGINE_VOL = 0.32; // muy por debajo de la campanilla
  function engineStart() {
    if (!on() || !ensure() || engine) return;
    var t = ctx.currentTime;
    var out = ctx.createGain(); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(0.2 * ENGINE_VOL, t + 0.35);
    var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 380; f.Q.value = 0.9;
    var o1 = ctx.createOscillator(); o1.type = "sawtooth"; o1.frequency.value = IDLE;
    var o2 = ctx.createOscillator(); o2.type = "sawtooth"; o2.frequency.value = IDLE * 2.01;
    var sub = ctx.createOscillator(); sub.type = "sine"; sub.frequency.value = IDLE / 2;
    var g1 = ctx.createGain(); g1.gain.value = 0.55;
    var g2 = ctx.createGain(); g2.gain.value = 0.28;
    var gs = ctx.createGain(); gs.gain.value = 0.7;
    // pulsos de cilindro
    var pulse = ctx.createGain(); pulse.gain.value = 0.75;
    var lfo = ctx.createOscillator(); lfo.type = "sine"; lfo.frequency.value = IDLE / 2;
    var lfoG = ctx.createGain(); lfoG.gain.value = 0.25;
    lfo.connect(lfoG); lfoG.connect(pulse.gain);
    // rumor de admisión
    var nz = ctx.createBufferSource(); nz.buffer = noiseBuf; nz.loop = true;
    var nf = ctx.createBiquadFilter(); nf.type = "bandpass"; nf.frequency.value = 520; nf.Q.value = 0.7;
    var ng = ctx.createGain(); ng.gain.value = 0.05;
    o1.connect(g1); o2.connect(g2); sub.connect(gs);
    g1.connect(f); g2.connect(f); f.connect(pulse); gs.connect(pulse);
    nz.connect(nf); nf.connect(ng); ng.connect(pulse);
    pulse.connect(out); out.connect(master);
    [o1, o2, sub, lfo, nz].forEach(function (o) { o.start(t); });
    engine = { out: out, f: f, o1: o1, o2: o2, sub: sub, lfo: lfo, nz: nz, nf: nf, t0: t, rpm: 0 };
  }
  function setRpm(e, r, t, k) {
    var hz = IDLE + r * 105;
    e.o1.frequency.setTargetAtTime(hz, t, k);
    e.o2.frequency.setTargetAtTime(hz * 2.01, t, k);
    e.sub.frequency.setTargetAtTime(hz / 2, t, k);
    e.lfo.frequency.setTargetAtTime(hz / 2, t, k);
    e.f.frequency.setTargetAtTime(380 + r * 1400, t, k);
    e.nf.frequency.setTargetAtTime(520 + r * 900, t, k);
  }
  function engineRpm(r) {
    if (!engine) return;
    var t = ctx.currentTime;
    engine.rpm = r;
    setRpm(engine, r, t, 0.12);
    engine.out.gain.setTargetAtTime((0.17 + r * 0.12) * ENGINE_VOL, t, 0.15);
  }
  function engineStop(fade) {
    if (!engine) return;
    var e = engine; engine = null;
    var t = ctx.currentTime;
    var hold = Math.max(0, e.t0 + 0.8 - t);            // duración mínima
    var d = Math.max(fade == null ? 0.9 : fade, 0.9);   // apagado nunca brusco
    var t1 = t + hold;
    setRpm(e, 0, t1, d / 3);                            // baja de vueltas
    e.out.gain.cancelScheduledValues(t);
    e.out.gain.setValueAtTime(e.out.gain.value, t);
    e.out.gain.setValueAtTime(e.out.gain.value, t1);
    e.out.gain.linearRampToValueAtTime(0, t1 + d);
    [e.o1, e.o2, e.sub, e.lfo, e.nz].forEach(function (o) { o.stop(t1 + d + 0.05); });
  }

  /* Ráfaga de aire filtrada: transiciones */
  function whoosh(dur) {
    dur = dur || 1.1;
    play(function (t) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 0.9;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + dur * 0.55); f.frequency.exponentialRampToValueAtTime(500, t + dur);
    var g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t); src.stop(t + dur + 0.05);
    });
  }

  /* Tic de intermitente: hover discreto */
  function tick() {
    if (!ctx) return;
    play(function (t) {
    var o = ctx.createOscillator(); o.type = "square"; o.frequency.value = 1800;
    var g = ctx.createGain(); g.gain.setValueAtTime(0.025, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.04);
    });
  }

  /* Campanilla (el «cling»): tres notas con un parcial de campana */
  function chime(level, vol) {
    vol = vol == null ? 1 : vol;
    play(function (t) {
      var base = 523.25 * Math.pow(2, (level || 0) / 12);
      [1, 1.26, 1.5].forEach(function (m, i) {
        var at = t + i * 0.08;
        [[1, 0.16, "sine"], [2.76, 0.035, "sine"], [2, 0.03, "triangle"]].forEach(function (pt) {
          var o = ctx.createOscillator(); o.type = pt[2]; o.frequency.value = base * m * pt[0];
          var g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(pt[1] * vol, at + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, at + (pt[0] === 1 ? 1.4 : 0.5));
          o.connect(g); g.connect(master); o.start(at); o.stop(at + 1.5);
        });
      });
    });
  }

  /* Cambio de marcha mecánico */
  function shift() {
    play(function (t) {
    var src = ctx.createBufferSource(); src.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 1400;
    var g = ctx.createGain(); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    src.connect(f); f.connect(g); g.connect(master); src.start(t); src.stop(t + 0.1);
    var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(60, t + 0.12);
    var g2 = ctx.createGain(); g2.gain.setValueAtTime(0.12, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(g2); g2.connect(master); o.start(t); o.stop(t + 0.15);
    });
  }

  SR.audio = {
    unlock: ensure,
    engineStart: engineStart, engineRpm: engineRpm, engineStop: engineStop,
    whoosh: whoosh, tick: tick, chime: chime, shift: shift,
    setEnabled: function (v) {
      SR.state.setSound(v);
      if (!v) engineStop(0.1);
      else ensure();
    }
  };
})();
