/* ESCENA DE APERTURA — "La salida"
   Interior de coche, hora azul, Nueva York al fondo tras el parabrisas.
   El visitante mantiene pulsado el botón de arranque para empezar. */
(function () {
  SR.views = SR.views || {};
  var u = SR.u;

  SR.views.intro = {
    mount: function (el) {
      var visits = SR.state.countVisit();
      var returning = visits > 1 && SR.state.data.areas.length > 0;

      el.innerHTML =
        '<canvas class="scene-bg intro-canvas" aria-hidden="true"></canvas>' +
        '<div class="intro-frame" aria-hidden="true">' +
          '<div class="intro-pillar intro-pillar--l"></div><div class="intro-pillar intro-pillar--r"></div>' +
          '<div class="intro-mirror"></div>' +
        '</div>' +
        '<div class="intro-title">' +
          '<p class="t-kicker intro-kicker">Portfolio · ' + new Date().getFullYear() + '</p>' +
          '<h1 class="intro-h1"><span class="intro-h1-a">Elige el destino</span><span class="intro-h1-b">Rompe la ruta</span></h1>' +
          '<p class="intro-line">' + u.esc(SR.copy.introLine) + "</p>" +
          (returning ? '<p class="intro-return">' + u.esc(SR.copy.introReturning.replace("{gear}", SR.state.gearLabel() + " marcha")) + "</p>" : "") +
        "</div>" +
        '<div class="intro-dash">' +
          '<div class="intro-dash-shape" aria-hidden="true"></div>' +
          '<div class="intro-gps" aria-hidden="true">' +
            '<span class="intro-gps-label">Destino</span>' +
            '<span class="intro-gps-dest">Nueva York</span>' +
            '<span class="intro-gps-opts"><span>○ Más rápida</span><span class="is-on">● Panorámica</span></span>' +
          "</div>" +
          '<svg class="intro-tach" viewBox="0 0 200 200" aria-hidden="true">' + tachSVG() + "</svg>" +
          '<button class="intro-start" type="button" aria-describedby="intro-hint">' +
            '<svg class="intro-start-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="ring-bg"/><circle cx="60" cy="60" r="54" class="ring-fg"/></svg>' +
            '<span class="intro-start-face"><span class="intro-start-big">Start</span><span class="intro-start-small">Engine</span></span>' +
          "</button>" +
          '<p class="intro-hint" id="intro-hint">' + u.esc(SR.copy.introHold) + "</p>" +
        "</div>" +
        '<a class="intro-skip" href="#/ruta">Saltar intro</a>';

      var canvas = el.querySelector(".intro-canvas");
      var btn = el.querySelector(".intro-start");
      var ring = el.querySelector(".ring-fg");
      var needle = el.querySelector(".tach-needle");
      var hint = el.querySelector(".intro-hint");
      var C = 2 * Math.PI * 54;
      ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C;

      /* ---------- Escena en canvas ---------- */
      var f, L1, L2, L3, bokeh, drops, horizon;
      var mx = 0, my = 0, tmx = 0, tmy = 0;
      var S = { speed: 0, zoom: 1, rpm: 0, progress: 0, holding: false, started: false, wiper: -1, t: 0, flash: 0 };

      function build() {
        f = u.fitCanvas(canvas, 1.75);
        horizon = f.h * 0.6;
        var W = Math.max(f.w, 900);
        L1 = SR.city.layer({ w: W * 1.4, h: f.h * 0.22, seed: 11, color: "#0e1a35", minH: f.h * 0.03, maxH: f.h * 0.14, minW: 10, maxW: 34, lit: 0.05, warm: 0.6, winW: 1, winH: 1.4, winGap: 1.8, winGapY: 2 });
        L2 = SR.city.layer({ w: W * 1.3, h: f.h * 0.34, seed: 27, color: "#0a1328", minH: f.h * 0.05, maxH: f.h * 0.3, minW: 16, maxW: 52, lit: 0.12, warm: 0.7, spires: true, glass: true });
        L3 = SR.city.layer({ w: W * 1.2, h: f.h * 0.16, seed: 43, color: "#060b17", minH: f.h * 0.02, maxH: f.h * 0.1, minW: 30, maxW: 90, lit: 0.18, warm: 0.85, gap: 8, winW: 2.2, winH: 2.6, winGap: 3 });
        bokeh = SR.city.bokehSet(f.w < 700 ? 18 : 34, 5, f.w, f.h * 0.8);
        var R = u.rng(99); drops = [];
        var n = Math.round((f.w * f.h) / 5200);
        for (var i = 0; i < n; i++) drops.push({ x: R() * f.w, y: R() * f.h * 0.9, r: 0.6 + Math.pow(R(), 3) * 3.2, v: R() < 0.06 ? 8 + R() * 30 : 0, a: 0.3 + R() * 0.5 });
      }
      build();

      function road(ctx, w, h) {
        var cx = w / 2 + mx * -6;
        var hy = horizon;
        ctx.save();
        var g = ctx.createLinearGradient(0, hy, 0, h);
        g.addColorStop(0, "#0b1020"); g.addColorStop(1, "#04060b");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(cx - 3, hy); ctx.lineTo(cx + 3, hy); ctx.lineTo(cx + w * 0.9, h); ctx.lineTo(cx - w * 0.9, h); ctx.closePath(); ctx.fill();
        // borde
        ctx.strokeStyle = "rgba(243,236,224,.22)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cx - 2, hy); ctx.lineTo(cx - w * 0.7, h); ctx.moveTo(cx + 2, hy); ctx.lineTo(cx + w * 0.7, h); ctx.stroke();
        // discontinua
        for (var i = 0; i < 12; i++) {
          var p = ((i / 12) + S.t * 0.25 * S.speed) % 1;
          var d = Math.pow(p, 2.4);
          var y = hy + d * (h - hy);
          var lw = 0.8 + d * 10, len = 2 + d * (h - hy) * 0.12;
          ctx.fillStyle = "rgba(233,196,90," + (0.15 + d * 0.6) + ")";
          ctx.fillRect(cx - lw / 2, y, lw, len);
        }
        // luces traseras de un coche delante
        var carY = hy + 10 + Math.sin(S.t * 0.7) * 1.5, carS = 1 - S.speed * 0.4;
        ctx.globalCompositeOperation = "lighter";
        [-1, 1].forEach(function (sgn) {
          var gx = cx + sgn * 9 * carS - w * 0.04;
          var rg = ctx.createRadialGradient(gx, carY, 0, gx, carY, 16 * carS);
          rg.addColorStop(0, "rgba(255,60,50,.9)"); rg.addColorStop(1, "rgba(255,60,50,0)");
          ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(gx, carY, 16 * carS, 0, 6.3); ctx.fill();
        });
        ctx.restore();
      }

      function draw(dt, t) {
        S.t = t;
        mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
        var ctx = f.ctx, w = f.w, h = f.h;
        SR.city.sky(ctx, w, h, [[0, "#03060f"], [0.3, "#0a1733"], [0.5, "#1d3563"], [0.6, "#5d5068"], [0.6001, "#121726"], [0.75, "#070a12"], [1, "#03050a"]]);
        // halo urbano en el horizonte
        var halo = ctx.createRadialGradient(w * 0.55, horizon, 0, w * 0.55, horizon, w * 0.55);
        halo.addColorStop(0, "rgba(233,165,79,.28)"); halo.addColorStop(1, "rgba(233,165,79,0)");
        ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);

        ctx.save();
        // zoom hacia el punto de fuga al arrancar
        ctx.translate(w / 2, horizon); ctx.scale(S.zoom, S.zoom); ctx.translate(-w / 2, -horizon);
        SR.city.draw(ctx, L1, horizon - L1.h + 2, mx * 8 + t * 2);
        SR.city.draw(ctx, L2, horizon - L2.h + 4, mx * 18 + t * 4 * (1 + S.speed * 6));
        // reflejo del agua (río) bajo la ciudad
        ctx.globalAlpha = 0.18;
        ctx.save(); ctx.translate(0, horizon * 2 + 8); ctx.scale(1, -0.35);
        SR.city.draw(ctx, L2, horizon - L2.h + 4, mx * 18 + t * 4 * (1 + S.speed * 6));
        ctx.restore(); ctx.globalAlpha = 1;
        SR.city.draw(ctx, L3, horizon - L3.h + 6, mx * 34 + t * 8 * (1 + S.speed * 8));
        road(ctx, w, h);
        ctx.restore();

        // bokeh en el cristal
        SR.city.drawBokeh(ctx, bokeh, t, mx * -40, my * -20);

        // estelas a velocidad
        if (S.speed > 0.2) {
          ctx.save(); ctx.globalCompositeOperation = "lighter";
          for (var k = 0; k < 26; k++) {
            var side = k % 2 ? 1 : -1;
            var q = ((k * 0.0731) + t * (0.4 + S.speed)) % 1;
            var y0 = horizon + (k % 5 - 2) * 8;
            var x0 = w / 2 + side * Math.pow(q, 2) * w * 0.65;
            var L = 30 + q * 220 * S.speed;
            ctx.strokeStyle = "rgba(255," + (k % 3 ? 205 : 90) + "," + (k % 3 ? 140 : 70) + "," + 0.4 * S.speed * q + ")";
            ctx.lineWidth = 1 + q * 2.5;
            ctx.beginPath(); ctx.moveTo(x0, y0 + Math.pow(q, 2) * 80); ctx.lineTo(x0 + side * L, y0 + Math.pow(q, 2) * 80 + L * 0.18); ctx.stroke();
          }
          ctx.restore();
        }

        // gotas de lluvia en el parabrisas
        ctx.save();
        for (var i = 0; i < drops.length; i++) {
          var d = drops[i];
          if (d.v) { d.y += d.v * dt * (1 + S.speed * 3); if (d.y > h) { d.y = -5; } }
          if (S.wiper >= 0) {
            var ang = Math.atan2(h * 1.05 - d.y, d.x - w * 0.3);
            if (ang > Math.PI - S.wiper * Math.PI && d.r > 0) d.gone = true;
          }
          if (d.gone) continue;
          var gr = ctx.createRadialGradient(d.x - d.r * 0.3, d.y - d.r * 0.3, 0, d.x, d.y, d.r);
          gr.addColorStop(0, "rgba(255,240,220," + d.a * 0.9 + ")");
          gr.addColorStop(0.5, "rgba(140,160,200," + d.a * 0.25 + ")");
          gr.addColorStop(1, "rgba(0,0,0," + d.a * 0.35 + ")");
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill();
          if (d.v) { ctx.fillStyle = "rgba(200,210,230," + d.a * 0.12 + ")"; ctx.fillRect(d.x - d.r * 0.35, d.y - 30, d.r * 0.7, 30); }
        }
        ctx.restore();

        // limpiaparabrisas
        if (S.wiper >= 0 && S.wiper <= 1) {
          ctx.save();
          ctx.translate(w * 0.3, h * 1.05);
          ctx.rotate(-Math.PI + S.wiper * Math.PI);
          ctx.fillStyle = "#05070c";
          ctx.fillRect(0, -4, Math.hypot(w, h) * 0.75, 8);
          ctx.restore();
        }
        if (S.flash > 0) { ctx.fillStyle = "rgba(255,240,220," + S.flash + ")"; ctx.fillRect(0, 0, w, h); }
      }

      var stopLoop = u.loop(function (dt, t) {
        // botón mantenido
        if (!S.started) {
          if (S.holding) S.progress = Math.min(1, S.progress + dt / 1.5);
          else S.progress = Math.max(0, S.progress - dt * 1.4);
          S.rpm = S.progress * 0.82;
          ring.style.strokeDashoffset = C * (1 - S.progress);
          SR.audio.engineRpm(S.rpm);
          if (S.progress >= 1) start();
        }
        needle.style.transform = "rotate(" + (-120 + S.rpm * 240 + (S.rpm > 0.05 ? Math.sin(t * 40) * S.rpm * 1.5 : 0)) + "deg)";
        draw(dt, t);
      });

      /* ---------- Interacción ---------- */
      function press(e) {
        if (S.started) return;
        if (e) e.preventDefault();
        S.holding = true;
        btn.classList.add("is-holding");
        SR.audio.unlock();
        SR.audio.engineStart();
      }
      function release() {
        if (S.started) return;
        S.holding = false;
        btn.classList.remove("is-holding");
        if (S.progress < 1) SR.audio.engineStop(0.5);
      }
      btn.addEventListener("pointerdown", press);
      window.addEventListener("pointerup", release);
      btn.addEventListener("pointerleave", release);
      btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      function kd(e) { if ((e.key === " " || e.key === "Enter") && !e.repeat && document.activeElement === btn) press(e); }
      function ku(e) { if (e.key === " " || e.key === "Enter") release(); }
      btn.addEventListener("keydown", kd); btn.addEventListener("keyup", ku);

      function onMove(e) {
        tmx = (e.clientX / window.innerWidth - 0.5) * 2;
        tmy = (e.clientY / window.innerHeight - 0.5) * 2;
      }
      window.addEventListener("pointermove", onMove);
      var offResize = u.onResize(build);

      var outTl = null;
      function start() {
        S.started = true; S.holding = false;
        btn.classList.remove("is-holding"); btn.classList.add("is-started");
        hint.textContent = "Arrancando…";
        el.classList.add("is-driving");
        if (!window.gsap || u.reduced()) { SR.audio.engineStop(0.3); location.hash = "#/ruta"; return; }
        outTl = gsap.timeline({ onComplete: function () { location.hash = "#/ruta"; } });
        outTl
          .to(S, { rpm: 1, duration: 0.25, ease: "power2.out", onUpdate: function () { SR.audio.engineRpm(S.rpm); } })
          .to(S, { rpm: 0.55, duration: 0.5, ease: "power2.inOut", onUpdate: function () { SR.audio.engineRpm(S.rpm); } })
          .to(S, { wiper: 1, duration: 0.7, ease: "power1.inOut", onStart: function () { S.wiper = 0; } }, 0.15)
          .to(el.querySelector(".intro-title"), { opacity: 0, y: -30, filter: "blur(8px)", duration: 0.7, ease: "power2.in" }, 0.4)
          .to(el.querySelectorAll(".intro-dash, .intro-skip"), { y: 120, opacity: 0, duration: 0.9, ease: "power3.in" }, 0.7)
          .to(el.querySelectorAll(".intro-pillar, .intro-mirror"), { opacity: 0, duration: 0.8 }, 0.9)
          .to(S, { speed: 1, duration: 1.4, ease: "power2.in", onUpdate: function () { SR.audio.engineRpm(0.55 + S.speed * 0.4); } }, 0.6)
          .to(S, { zoom: 2.1, duration: 1.5, ease: "power3.in" }, 0.8)
          .add(function () { SR.audio.whoosh(1); SR.audio.engineStop(1.2); }, 1.7)
          .to(S, { flash: 0.9, duration: 0.25, ease: "power2.in" }, 2.05)
          .to(canvas, { opacity: 0, duration: 0.25 }, 2.3);
      }

      return function destroy() {
        stopLoop(); offResize();
        if (outTl) outTl.kill();
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointermove", onMove);
        SR.audio.engineStop(0.6);
      };
    }
  };

  function tachSVG() {
    var s = "";
    // arco
    s += '<path d="' + arc(100, 100, 82, -120, 120) + '" class="tach-arc"/>';
    s += '<path d="' + arc(100, 100, 82, 75, 120) + '" class="tach-red"/>';
    for (var i = 0; i <= 8; i++) {
      var a = (-120 + i * 30) * Math.PI / 180;
      var x1 = 100 + Math.sin(a) * 72, y1 = 100 - Math.cos(a) * 72;
      var x2 = 100 + Math.sin(a) * 82, y2 = 100 - Math.cos(a) * 82;
      var tx = 100 + Math.sin(a) * 58, ty = 100 - Math.cos(a) * 58 + 4;
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="tach-tick"/>';
      s += '<text x="' + tx + '" y="' + ty + '" class="tach-num">' + i + "</text>";
      if (i < 8) {
        var b = (-120 + i * 30 + 15) * Math.PI / 180;
        s += '<line x1="' + (100 + Math.sin(b) * 77) + '" y1="' + (100 - Math.cos(b) * 77) + '" x2="' + (100 + Math.sin(b) * 82) + '" y2="' + (100 - Math.cos(b) * 82) + '" class="tach-tick tach-tick--s"/>';
      }
    }
    s += '<text x="100" y="140" class="tach-unit">×1000 rpm</text>';
    s += '<g class="tach-needle"><path d="M98.5 100 L100 26 L101.5 100 Z"/><circle cx="100" cy="100" r="7"/></g>';
    return s;
  }
  function arc(cx, cy, r, a0, a1) {
    var p0 = [cx + r * Math.sin(a0 * Math.PI / 180), cy - r * Math.cos(a0 * Math.PI / 180)];
    var p1 = [cx + r * Math.sin(a1 * Math.PI / 180), cy - r * Math.cos(a1 * Math.PI / 180)];
    return "M" + p0[0] + " " + p0[1] + " A" + r + " " + r + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + p1[0] + " " + p1[1];
  }
})();
