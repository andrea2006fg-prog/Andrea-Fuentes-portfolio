/* Transición entre escenas: carretera nocturna + señal de salida.
   La carretera es un recurso cinematográfico breve (≈1,5 s), nunca un
   recorrido obligatorio. */
(function () {
  var root = document.getElementById("transition");
  var canvas = document.getElementById("transition-canvas");
  var sign = document.getElementById("exit-sign");
  var tabEl = document.getElementById("exit-tab");
  var titleEl = document.getElementById("exit-title");
  var subEl = document.getElementById("exit-sub");
  var busy = false;

  function drawRoad(ctx, w, h, z, speed, alpha) {
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = alpha;
    // cielo
    var hy = h * 0.42;
    var sk = ctx.createLinearGradient(0, 0, 0, hy);
    sk.addColorStop(0, "#03060d"); sk.addColorStop(1, "#16274a");
    ctx.fillStyle = sk; ctx.fillRect(0, 0, w, hy + 1);
    // halo de ciudad en el horizonte
    var halo = ctx.createRadialGradient(w / 2, hy, 0, w / 2, hy, w * 0.6);
    halo.addColorStop(0, "rgba(233,165,79,.35)"); halo.addColorStop(1, "rgba(233,165,79,0)");
    ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);
    // suelo
    ctx.fillStyle = "#05070c"; ctx.fillRect(0, hy, w, h - hy);
    // asfalto en perspectiva
    var cx = w / 2;
    ctx.beginPath();
    ctx.moveTo(cx - 6, hy); ctx.lineTo(cx + 6, hy); ctx.lineTo(cx + w * 0.75, h); ctx.lineTo(cx - w * 0.75, h); ctx.closePath();
    var as = ctx.createLinearGradient(0, hy, 0, h);
    as.addColorStop(0, "#0c1220"); as.addColorStop(1, "#151b28");
    ctx.fillStyle = as; ctx.fill();
    // líneas de borde
    ctx.strokeStyle = "rgba(243,236,224,.55)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 4, hy); ctx.lineTo(cx - w * 0.62, h); ctx.moveTo(cx + 4, hy); ctx.lineTo(cx + w * 0.62, h); ctx.stroke();
    // discontinua central y postes reflectantes
    var n = 14;
    for (var i = 0; i < n; i++) {
      var p = ((i / n) + z) % 1;
      var d = Math.pow(p, 2.6);
      var y = hy + d * (h - hy);
      var len = Math.max(2, d * (h - hy) * 0.14) * (1 + speed * 0.8);
      var lw = 1 + d * 16;
      ctx.fillStyle = "rgba(233,196,90," + (0.25 + d * 0.75) + ")";
      ctx.fillRect(cx - lw / 2, y, lw, len);
      // postes
      var px = d * w * 0.9;
      ctx.fillStyle = "rgba(255,90,70," + d + ")";
      ctx.fillRect(cx - px - 2, y - d * 40, 2 + d * 4, 2 + d * 8);
      ctx.fillStyle = "rgba(255,230,190," + d + ")";
      ctx.fillRect(cx + px, y - d * 40, 2 + d * 4, 2 + d * 8);
    }
    // estelas de luz laterales a alta velocidad
    if (speed > 0.3) {
      ctx.globalCompositeOperation = "lighter";
      for (var k = 0; k < 18; k++) {
        var side = k % 2 ? 1 : -1;
        var t = ((k * 0.137) + z * 1.7) % 1;
        var sy = hy + Math.pow(t, 2) * (h - hy) * 0.6;
        var sx = cx + side * (40 + Math.pow(t, 2) * w * 0.7);
        var l = 40 + t * 260 * speed;
        var gr = ctx.createLinearGradient(sx, sy, sx + side * l, sy + l * 0.35);
        gr.addColorStop(0, "rgba(255,200,130,0)"); gr.addColorStop(1, "rgba(255,200,130," + 0.5 * speed * t + ")");
        ctx.strokeStyle = gr; ctx.lineWidth = 1 + t * 3;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + side * l, sy + l * 0.35); ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }
    // viñeta
    var v = ctx.createRadialGradient(cx, h * 0.55, h * 0.2, cx, h * 0.55, h);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.7)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
  }

  /* Recorrido con señal. mid() cambia la escena con la pantalla cubierta. */
  function road(info, mid) {
    if (busy) { mid(); return Promise.resolve(); }
    if (SR.u.reduced() || !window.gsap) return fade(mid);
    busy = true;
    tabEl.textContent = info.tab || "Salida";
    titleEl.textContent = info.title || "";
    subEl.textContent = info.sub || "";
    var f = SR.u.fitCanvas(canvas, 1.5);
    var st = { z: 0, speed: 0.2, alpha: 0 };
    root.classList.add("is-on");
    SR.audio.whoosh(1.5);
    var stop = SR.u.loop(function (dt) {
      st.z = (st.z + dt * (0.35 + st.speed * 1.6)) % 1;
      drawRoad(f.ctx, f.w, f.h, st.z, st.speed, st.alpha);
    });
    return new Promise(function (resolve) {
      var tl = gsap.timeline({
        onComplete: function () {
          stop(); root.classList.remove("is-on");
          f.ctx.clearRect(0, 0, f.w, f.h);
          busy = false; resolve();
        }
      });
      tl.to(st, { alpha: 1, duration: 0.35, ease: "power2.out" })
        .to(st, { speed: 1, duration: 0.9, ease: "power2.in" }, 0)
        .fromTo(sign, { opacity: 0, scale: 0.55, y: -40 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.15)
        .add(function () { mid(); }, 0.75)
        .to(sign, { scale: 2.6, y: -260, opacity: 0, duration: 0.45, ease: "power2.in" }, 1.0)
        .to(st, { alpha: 0, duration: 0.45, ease: "power2.inOut" }, 1.1);
    });
  }

  /* Fundido simple (proyectos, movimiento reducido) */
  function fade(mid) {
    return new Promise(function (resolve) {
      var cover = SR.u.el("div");
      cover.style.cssText = "position:fixed;inset:0;z-index:69;background:#05070d;opacity:0;transition:opacity .28s ease;pointer-events:all";
      document.body.appendChild(cover);
      requestAnimationFrame(function () {
        cover.style.opacity = "1";
        setTimeout(function () {
          mid();
          cover.style.opacity = "0";
          setTimeout(function () { cover.remove(); resolve(); }, 300);
        }, 290);
      });
    });
  }

  SR.transition = { road: road, fade: fade, busy: function () { return busy; } };
})();
