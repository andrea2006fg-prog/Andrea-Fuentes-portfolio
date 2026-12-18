/* Generador de ciudad nocturna (skyline, ventanas, bokeh).
   Se pinta una vez en canvas fuera de pantalla y luego solo se desplaza:
   cuesta muy poco en rendimiento. */
(function () {
  var WARM = ["#ffd9a0", "#ffc878", "#f7e7c6", "#ffb35c"];
  var COOL = ["#cfe3ff", "#9fc3f0", "#e8f0ff"];

  /* Crea una capa de edificios.
     opts: { w, h, seed, color, minH, maxH, minW, maxW, lit, warm, spires, glass, gap } */
  function layer(opts) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var c = document.createElement("canvas");
    c.width = Math.round(opts.w * dpr); c.height = Math.round(opts.h * dpr);
    var g = c.getContext("2d");
    g.scale(dpr, dpr);
    var R = SR.u.rng(opts.seed || 1);
    var x = -10;
    var base = opts.h;
    while (x < opts.w + 10) {
      var bw = opts.minW + R() * (opts.maxW - opts.minW);
      var bh = opts.minH + Math.pow(R(), 1.6) * (opts.maxH - opts.minH);
      var top = base - bh;
      g.fillStyle = opts.color;

      // cuerpo con retranqueos (setbacks) típicos de rascacielos
      var steps = R() < 0.45 ? 1 + Math.floor(R() * 3) : 0;
      g.fillRect(x, top, bw, bh);
      var sx = x, sw = bw, st = top;
      for (var s = 0; s < steps; s++) {
        var inset = sw * (0.12 + R() * 0.12);
        var sh = bh * (0.06 + R() * 0.1);
        sx += inset; sw -= inset * 2; st -= sh;
        if (sw < 6) break;
        g.fillRect(sx, st, sw, sh + 1);
      }
      // aguja / antena en los más altos
      if (opts.spires && bh > opts.maxH * 0.72 && R() < 0.6) {
        var ax = sx + sw / 2;
        g.beginPath();
        g.moveTo(ax - sw * 0.16, st); g.lineTo(ax, st - bh * (0.12 + R() * 0.14)); g.lineTo(ax + sw * 0.16, st);
        g.fill();
        g.fillRect(ax - 0.6, st - bh * 0.3, 1.2, bh * 0.3);
        if (R() < 0.7) { // baliza roja
          g.fillStyle = "rgba(255,70,60,.9)";
          g.beginPath(); g.arc(ax, st - bh * 0.3, 1.4, 0, 6.3); g.fill();
        }
      }
      // fachada de cristal: reflejo vertical
      if (opts.glass && R() < 0.5) {
        var grd = g.createLinearGradient(x, 0, x + bw, 0);
        grd.addColorStop(0, "rgba(120,160,220,0)");
        grd.addColorStop(0.5, "rgba(120,160,220," + (0.06 + R() * 0.08) + ")");
        grd.addColorStop(1, "rgba(120,160,220,0)");
        g.fillStyle = grd; g.fillRect(x, top, bw, bh);
      }
      // ventanas
      if (opts.lit > 0) {
        var ww = opts.winW || 1.6, wh = opts.winH || 2.2;
        var gx = ww + (opts.winGap || 2.2), gy = wh + (opts.winGapY || 2.6);
        var warmBias = opts.warm == null ? 0.7 : opts.warm;
        var floorLit = R() < 0.25; // plantas enteras encendidas
        for (var wy = top + 4; wy < base - 4; wy += gy) {
          var rowOn = floorLit && R() < 0.3;
          for (var wx = x + 3; wx < x + bw - 3; wx += gx) {
            if (rowOn || R() < opts.lit) {
              var pal = R() < warmBias ? WARM : COOL;
              g.globalAlpha = 0.35 + R() * 0.65;
              g.fillStyle = pal[Math.floor(R() * pal.length)];
              g.fillRect(wx, wy, ww, wh);
            }
          }
        }
        g.globalAlpha = 1;
      }
      x += bw + (opts.gap != null ? opts.gap * R() : R() * 3);
    }
    return { canvas: c, w: opts.w, h: opts.h };
  }

  /* Dibuja una capa repetida horizontalmente con desplazamiento */
  function draw(ctx, L, y, offset) {
    var x = -((offset % L.w) + L.w) % L.w;
    for (; x < ctx.canvas.width / (window.devicePixelRatio || 1) + L.w; x += L.w) {
      ctx.drawImage(L.canvas, x, y, L.w, L.h);
    }
  }

  /* Puntos de luz desenfocados (bokeh) */
  function bokehSet(n, seed, w, h, palette) {
    var R = SR.u.rng(seed), out = [];
    palette = palette || ["255,196,120", "255,226,180", "255,120,90", "170,200,255"];
    for (var i = 0; i < n; i++) {
      out.push({
        x: R() * w, y: R() * h, r: 6 + Math.pow(R(), 2) * 38,
        a: 0.05 + R() * 0.22, c: palette[Math.floor(R() * palette.length)],
        z: 0.2 + R() * 0.8, tw: R() * 6.28
      });
    }
    return out;
  }
  function drawBokeh(ctx, set, t, px, py) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < set.length; i++) {
      var b = set[i];
      var a = b.a * (0.75 + 0.25 * Math.sin(t * 0.8 + b.tw));
      var x = b.x + (px || 0) * b.z, y = b.y + (py || 0) * b.z;
      var gr = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      gr.addColorStop(0, "rgba(" + b.c + "," + a + ")");
      gr.addColorStop(0.65, "rgba(" + b.c + "," + a * 0.6 + ")");
      gr.addColorStop(1, "rgba(" + b.c + ",0)");
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(x, y, b.r, 0, 6.2832); ctx.fill();
    }
    ctx.restore();
  }

  /* Cielo de hora azul */
  function sky(ctx, w, h, stops) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    (stops || [[0, "#040814"], [0.45, "#0d1d3d"], [0.78, "#24406e"], [1, "#6b5a63"]]).forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }

  SR.city = { layer: layer, draw: draw, bokehSet: bokehSet, drawBokeh: drawBokeh, sky: sky };
})();
