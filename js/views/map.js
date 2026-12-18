/* MAPA PRINCIPAL — la ruta
   Una ciudad nocturna en 2,5D (canvas, sin librerías 3D). Se entra por la
   punta estrecha de la isla —el distrito financiero— y la carretera se abre
   hacia el resto de la ciudad. El visitante elige libremente dónde ir; la
   ruta conecta, no obliga. El coche se queda donde lo dejaste. */
(function () {
  SR.views = SR.views || {};
  var u = SR.u;

  /* Mundo: cuadrícula tipo Manhattan (x = avenidas, y = calles) */
  var AV = 60, ST = 24;             // tamaño de manzana
  var ISLAND_W = 600, ISLAND_L = 1300;
  var STOPS = [
    { id: "origin", x: 300, y: -72, kind: "origin" },
    { id: "datos", x: 300, y: 168 },
    { id: "marcas", x: 120, y: 408 },
    { id: "comunicacion", x: 420, y: 648 },
    { id: "experiencias", x: 180, y: 888 },
    { id: "impacto", x: 420, y: 1128 }
  ];
  var DISTRICT = {
    datos: { r: 150, win: ["#9fc3f0", "#cfe3ff", "#e9a54f"], tall: true },
    marcas: { r: 110, win: ["#f7efe0", "#ffe2b0", "#ffffff"] },
    comunicacion: { r: 110, win: ["#ff3d6e", "#3ad1ff", "#ffe066", "#ffffff", "#ff8a3d"], screens: true },
    experiencias: { r: 110, win: ["#ffb35c", "#ff9b45", "#ffd08a"] },
    impacto: { r: 100, win: ["#c94b5f", "#4fb3a9", "#f2d36b"] }
  };
  // posición de cada etiqueta respecto a su parada (escritorio / móvil)
  var ALIGN = {
    wide: { origin: "right", datos: "right", marcas: "left", comunicacion: "right", experiencias: "left", impacto: "top" },
    narrow: { origin: "left", datos: "left", marcas: "top", comunicacion: "left", experiencias: "top", impacto: "top" }
  };

  /* Ruta ortogonal por las calles entre paradas */
  function buildRoute() {
    var pts = [];
    for (var i = 0; i < STOPS.length; i++) {
      var s = STOPS[i];
      if (i === 0) { pts.push([s.x, s.y]); continue; }
      var p = STOPS[i - 1];
      var midY = p.y + Math.round((s.y - p.y) / 2 / ST) * ST;
      pts.push([p.x, midY], [s.x, midY], [s.x, s.y]);
    }
    var acc = [0];
    for (var k = 1; k < pts.length; k++) acc.push(acc[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    STOPS.forEach(function (s) {
      for (var j = 0; j < pts.length; j++) if (pts[j][0] === s.x && pts[j][1] === s.y) { s.d = acc[j]; }
    });
    return { pts: pts, acc: acc, len: acc[acc.length - 1] };
  }
  function pointAt(route, d) {
    d = u.clamp(d, 0, route.len);
    for (var i = 1; i < route.pts.length; i++) {
      if (route.acc[i] >= d) {
        var seg = route.acc[i] - route.acc[i - 1] || 1, t = (d - route.acc[i - 1]) / seg;
        return [u.lerp(route.pts[i - 1][0], route.pts[i][0], t), u.lerp(route.pts[i - 1][1], route.pts[i][1], t)];
      }
    }
    return route.pts[route.pts.length - 1];
  }
  /* Puntos de la ruta entre dos distancias */
  function subPath(route, d0, d1) {
    if (d1 < d0) { var tmp = d0; d0 = d1; d1 = tmp; }
    var out = [pointAt(route, d0)];
    for (var i = 1; i < route.pts.length - 1; i++) if (route.acc[i] > d0 && route.acc[i] < d1) out.push(route.pts[i]);
    out.push(pointAt(route, d1));
    return out;
  }

  /* Ancho de la isla: estrecha en la entrada (distrito financiero), se abre después */
  function islandEdges(y) {
    var t = u.clamp(y / ISLAND_L, 0, 1);
    var tip = t < 0.24 ? Math.pow((0.24 - t) / 0.24, 1.5) : 0;
    var end = t > 0.93 ? Math.pow((t - 0.93) / 0.07, 2) : 0;
    return [tip * 165 + end * 50 + Math.sin(y * 0.01) * 6, ISLAND_W - tip * 155 - end * 60 + Math.cos(y * 0.013) * 6];
  }

  /* Edificios (más bajos que antes: la ruta es la protagonista) */
  function buildCity() {
    var R = u.rng(2024), out = [];
    for (var by = 0; by < ISLAND_L; by += ST) {
      var e = islandEdges(by + ST / 2);
      for (var bx = 0; bx < ISLAND_W; bx += AV) {
        if (bx + 8 < e[0] || bx + AV - 8 > e[1]) continue;
        if (bx >= 240 && bx < 360 && by >= 744 && by < 840) continue; // parque
        var n = 1 + Math.floor(R() * 3);
        var x = bx + 5, w = (AV - 10) / n;
        for (var k = 0; k < n; k++) {
          var cx = x + w / 2, cy = by + ST / 2;
          var dist = Infinity, near = null;
          for (var s = 1; s < STOPS.length; s++) {
            var dd = Math.hypot(cx - STOPS[s].x, cy - STOPS[s].y);
            if (dd < dist) { dist = dd; near = STOPS[s].id; }
          }
          var D = DISTRICT[near];
          var inD = dist < D.r;
          var h = 4 + Math.pow(R(), 2.4) * 22;
          if (by > 960 && by < 1220) h += Math.pow(R(), 2) * 26; // midtown, al fondo
          if (D.tall && inD) h = Math.min(78, 18 + Math.pow(R(), 1.5) * Math.max(10, 76 - dist * 0.4));
          var inset = 1 + R() * 2;
          out.push({ x0: x + inset, x1: x + w - inset, y0: by + 4 + R() * 2, y1: by + ST - 4 - R() * 2, h: h, d: inD ? near : null, seed: R() });
          x += w;
        }
      }
    }
    return out;
  }

  SR.views.map = {
    mount: function (el) {
      var C = SR.copy, nx = C.mapNext || {};
      el.innerHTML =
        '<canvas class="scene-bg map-city" aria-hidden="true"></canvas>' +
        '<canvas class="scene-bg map-fx" aria-hidden="true"></canvas>' +
        '<div class="map-pins" role="list" aria-label="Destinos de la ruta"></div>' +
                '<div class="map-copy">' +
          '<p class="t-kicker">' + u.esc(C.mapKicker) + "</p>" +
          '<h1 class="map-title t-display">' + C.mapTitle + "</h1>" +
          '<div class="map-text" id="map-text">' + u.text(C.mapText) + "</div>" +
          '<div class="map-actions">' +
            '<button class="btn map-conn-btn" type="button" aria-pressed="false"><span class="map-conn-dot" aria-hidden="true"></span>Ver conexiones</button>' +
            '<button class="btn map-about-btn" type="button" aria-expanded="false" aria-controls="map-text">Sobre la ruta</button>' +
          "</div>" +
          ((SR.experience && SR.experience.length) ?
            '<div class="map-exp">' +
              '<p class="map-exp-k">Trayectoria · Experiencia laboral</p>' +
              SR.experience.map(function (x) {
                return '<p class="map-exp-co">' + u.esc(x.company) + '</p><p class="map-exp-t">' + u.esc(x.text) + "</p>";
              }).join("") +
            "</div>" : "") +
        "</div>" +
        '<a class="map-next" href="#/contacto">' +
          '<span class="map-next-k">' + u.esc(nx.kicker || "¿Seguimos?") + "</span>" +
          '<span class="map-next-t">' + u.esc(nx.title || "Nueva York, quizá.") + "</span>" +
          '<span class="map-next-cta">' + u.esc(nx.cta || "Hablemos") + " <span aria-hidden=\"true\">→</span></span>" +
        "</a>" +
        '<div class="map-legend" aria-hidden="true">' +
          '<span><i class="lg"></i>Disponible</span>' +
          '<span><i class="lg lg--sel"></i>Seleccionada</span>' +
          '<span><i class="lg lg--done"></i>Visitada</span>' +
        "</div>" +
        '<aside class="map-conn-panel" hidden aria-live="polite"></aside>';

      var cityCv = el.querySelector(".map-city");
      var fxCv = el.querySelector(".map-fx");
      var pinsEl = el.querySelector(".map-pins");
      var connBtn = el.querySelector(".map-conn-btn");
      var aboutBtn = el.querySelector(".map-about-btn");
      var panel = el.querySelector(".map-conn-panel");

      var route = buildRoute();
      var city = buildCity();
      var V = {}; // vista/cámara
      var hover = null, connMode = false, activeConn = -1, leaving = false;
      var sel = SR._mapSel || null;                       // destino seleccionado (se recuerda)
      var car = SR._mapCar || (SR._mapCar = { d: 0 });    // el coche se queda donde lo dejaste
      var fx = { reveal: SR._mapSeen ? 1 : 0 };
      var lastPointer = "mouse";
      var px = 0, py = 0, tpx = 0, tpy = 0;

      function stopById(id) { return STOPS.find(function (x) { return x.id === id; }); }
      function focusId() { return hover || sel; }
      function linksOf(id) {
        return SR.connections.filter(function (c) { return c.a === id || c.b === id; });
      }

      /* ---------- Cámara ---------- */
      function setupCamera() {
        var f = u.fitCanvas(cityCv, 1.5);
        u.fitCanvas(fxCv, 1.5);
        V.w = f.w; V.h = f.h;
        var narrow = V.narrow = V.w < 820;
        V.yaw = (narrow ? 14 : 22) * Math.PI / 180;
        V.pitch = (narrow ? 44 : 40) * Math.PI / 180;
        V.pivotX = 300; V.pivotY = 620;
        V.camY = -1250; V.camH = 1050;
        V.cy = Math.cos(V.yaw); V.sy = Math.sin(V.yaw);
        V.cp = Math.cos(V.pitch); V.sp = Math.sin(V.pitch);
        V.camWX = V.pivotX + V.camY * V.sy;
        V.camWY = V.pivotY + V.camY * V.cy;
        // encuadre automático: toda la ruta visible entre HUD y salpicadero
        V.focal = 1; V.ox = 0; V.oy = 0;
        var xs = [], ys = [];
        STOPS.forEach(function (s) {
          [0, stemH(s)].forEach(function (z) {
            var q = P(s.x, s.y, z);
            xs.push(q[0] - V.w / 2); ys.push(q[1] - V.h / 2);
          });
        });
        var hudH = narrow ? 210 : 120, dashH = narrow ? 120 : 150;
        var ax0 = narrow ? 150 : Math.max(V.w * 0.44, 560), ax1 = V.w - (narrow ? 40 : 230);
        var ay0 = hudH + 40, ay1 = V.h - dashH;
        var bx0 = Math.min.apply(null, xs), bx1 = Math.max.apply(null, xs);
        var by0 = Math.min.apply(null, ys), by1 = Math.max.apply(null, ys);
        V.focal = Math.min((ax1 - ax0) / (bx1 - bx0), (ay1 - ay0) / (by1 - by0));
        V.ox = (ax0 + ax1) / 2 - V.w / 2 - V.focal * (bx0 + bx1) / 2;
        V.oy = (ay0 + ay1) / 2 - V.h / 2 - V.focal * (by0 + by1) / 2;
      }
      function P(x, y, z) {
        var dx = x - V.pivotX, dy = y - V.pivotY;
        var rx = dx * V.cy - dy * V.sy, ry = dx * V.sy + dy * V.cy;
        var Y = ry - V.camY, Z = (z || 0) - V.camH;
        var depth = Y * V.cp - Z * V.sp;
        var vert = Y * V.sp + Z * V.cp;
        var k = V.focal / Math.max(depth, 1) * 1000;
        return [V.w / 2 + V.ox + rx * k, V.h / 2 + V.oy - vert * k, depth];
      }
      function poly(ctx, pts) {
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
      }

      /* ---------- Ciudad estática ---------- */
      function renderCity() {
        var ctx = cityCv.getContext("2d");
        var w = V.w, h = V.h;
        ctx.clearRect(0, 0, w, h);
        // cielo + agua
        var hz = P(300, 9000, 0)[1];
        var sky = ctx.createLinearGradient(0, 0, 0, Math.max(hz, 10));
        sky.addColorStop(0, "#03060e"); sky.addColorStop(0.7, "#0b1730"); sky.addColorStop(1, "#22355c");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, Math.max(hz, 0) + 1);
        var water = ctx.createLinearGradient(0, hz, 0, h);
        water.addColorStop(0, "#0c1830"); water.addColorStop(0.3, "#060c1a"); water.addColorStop(1, "#03060d");
        ctx.fillStyle = water; ctx.fillRect(0, hz, w, h - hz);
        // brillo del horizonte: Nueva York, al fondo
        var end = P(300, 2600, 0);
        var halo = ctx.createRadialGradient(end[0], hz, 0, end[0], hz, w * 0.5);
        halo.addColorStop(0, "rgba(233,165,79,.35)"); halo.addColorStop(0.4, "rgba(233,165,79,.08)"); halo.addColorStop(1, "rgba(233,165,79,0)");
        ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);
        // skyline lejano en el horizonte
        var far = SR.city.layer({ w: w * 0.7, h: 70, seed: 7, color: "#0a1428", minH: 6, maxH: 64, minW: 6, maxW: 18, lit: 0.1, spires: true, winW: 1, winH: 1, winGap: 1.5, winGapY: 1.8 });
        ctx.globalAlpha = 0.9; ctx.drawImage(far.canvas, end[0] - far.w / 2, hz - far.h + 2, far.w, far.h); ctx.globalAlpha = 1;

        // isla
        var left = [], right = [];
        for (var y = -10; y <= ISLAND_L + 10; y += 20) {
          var e = islandEdges(y);
          left.push(P(e[0] - 10, y, 0)); right.unshift(P(e[1] + 10, y, 0));
        }
        poly(ctx, left.concat(right));
        ctx.fillStyle = "#0a0f1b"; ctx.fill();
        ctx.strokeStyle = "rgba(217,195,154,.18)"; ctx.lineWidth = 1; ctx.stroke();
        // reflejo del borde en el agua
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "rgba(233,165,79,.06)"; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();

        // parque
        poly(ctx, [P(245, 748, 0), P(355, 748, 0), P(355, 836, 0), P(245, 836, 0)]);
        ctx.fillStyle = "#0b1814"; ctx.fill();

        // calles iluminadas
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (var ax = 0; ax <= ISLAND_W; ax += AV) {
          ctx.beginPath();
          var started = false;
          for (var yy = 0; yy <= ISLAND_L; yy += 24) {
            var ee = islandEdges(yy);
            if (ax < ee[0] || ax > ee[1]) { started = false; continue; }
            var q = P(ax, yy, 0);
            if (!started) { ctx.moveTo(q[0], q[1]); started = true; } else ctx.lineTo(q[0], q[1]);
          }
          ctx.strokeStyle = "rgba(233,165,79,.11)"; ctx.lineWidth = 1; ctx.stroke();
        }
        for (var sy = 0; sy <= ISLAND_L; sy += ST) {
          var eg = islandEdges(sy);
          var a1 = P(eg[0], sy, 0), a2 = P(eg[1], sy, 0);
          ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]);
          ctx.strokeStyle = "rgba(200,210,240,.05)"; ctx.lineWidth = 0.8; ctx.stroke();
        }
        ctx.restore();

        // edificios ordenados de lejos a cerca
        var cam = [V.camWX, V.camWY];
        city.forEach(function (b) { b.dist = Math.hypot((b.x0 + b.x1) / 2 - cam[0], (b.y0 + b.y1) / 2 - cam[1]); });
        city.sort(function (a, b) { return b.dist - a.dist; });
        city.forEach(function (b) { drawBuilding(ctx, b, cam); });

        // viñeta
        var vg = ctx.createRadialGradient(w / 2 + V.ox * 0.5, h * 0.55, h * 0.25, w / 2, h * 0.55, Math.max(w, h) * 0.8);
        vg.addColorStop(0, "rgba(3,5,10,0)"); vg.addColorStop(1, "rgba(3,5,10,.85)");
        ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
      }

      function drawBuilding(ctx, b, cam) {
        var R = u.rng(Math.floor(b.seed * 1e9));
        var c = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]];
        var faces = [];
        if (cam[1] < b.y0) faces.push([0, 1, 0.55]);
        if (cam[0] > b.x1) faces.push([1, 2, 0.4]);
        if (cam[1] > b.y1) faces.push([2, 3, 0.55]);
        if (cam[0] < b.x0) faces.push([3, 0, 0.4]);
        var D = b.d ? DISTRICT[b.d] : null;
        faces.forEach(function (fc) {
          var A = c[fc[0]], B = c[fc[1]];
          var q = [P(A[0], A[1], 0), P(B[0], B[1], 0), P(B[0], B[1], b.h), P(A[0], A[1], b.h)];
          poly(ctx, q);
          var lum = fc[2];
          ctx.fillStyle = "rgb(" + Math.round(10 + 14 * lum) + "," + Math.round(16 + 20 * lum) + "," + Math.round(30 + 34 * lum) + ")";
          ctx.fill();
          // ventanas
          var cols = Math.max(1, Math.floor(Math.hypot(B[0] - A[0], B[1] - A[1]) / 4));
          var rows = Math.max(1, Math.floor(b.h / 4));
          var prob = D ? 0.26 : 0.09;
          var pal = D ? D.win : ["#ffd9a0", "#ffc878", "#cfe3ff"];
          for (var r = 0; r < rows; r++) {
            for (var k = 0; k < cols; k++) {
              if (R() > prob) continue;
              var t0 = (k + 0.3) / cols, t1 = (k + 0.7) / cols;
              var z0 = (r + 0.3) * 4, z1 = z0 + 1.6;
              if (z1 > b.h - 1) continue;
              var wx0 = u.lerp(A[0], B[0], t0), wy0 = u.lerp(A[1], B[1], t0);
              var wx1 = u.lerp(A[0], B[0], t1), wy1 = u.lerp(A[1], B[1], t1);
              var p0 = P(wx0, wy0, z0), p1 = P(wx1, wy1, z1);
              ctx.globalAlpha = 0.35 + R() * 0.5;
              ctx.fillStyle = pal[Math.floor(R() * pal.length)];
              ctx.fillRect(Math.min(p0[0], p1[0]), Math.min(p0[1], p1[1]), Math.max(0.8, Math.abs(p1[0] - p0[0])), Math.max(0.8, Math.abs(p1[1] - p0[1])));
            }
          }
          ctx.globalAlpha = 1;
          // pantallas publicitarias
          if (D && D.screens && R() < 0.5 && b.h > 14) {
            var sz0 = b.h * (0.35 + R() * 0.3), sz1 = Math.min(b.h - 1, sz0 + 6 + R() * 6);
            var s0 = P(u.lerp(A[0], B[0], 0.1), u.lerp(A[1], B[1], 0.1), sz0);
            var s1 = P(u.lerp(A[0], B[0], 0.9), u.lerp(A[1], B[1], 0.9), sz0);
            var s2 = P(u.lerp(A[0], B[0], 0.9), u.lerp(A[1], B[1], 0.9), sz1);
            var s3 = P(u.lerp(A[0], B[0], 0.1), u.lerp(A[1], B[1], 0.1), sz1);
            poly(ctx, [s0, s1, s2, s3]);
            ctx.globalAlpha = 0.85; ctx.fillStyle = D.win[Math.floor(R() * D.win.length)]; ctx.fill(); ctx.globalAlpha = 1;
          }
        });
        // tejado
        var top = c.map(function (p) { return P(p[0], p[1], b.h); });
        poly(ctx, top);
        ctx.fillStyle = D && D.tall ? "#1c2c4c" : "#141e33"; ctx.fill();
        if (D && D.tall && b.h > 60) { // baliza
          var m = P((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, b.h + 3);
          ctx.fillStyle = "rgba(255,80,70,.9)"; ctx.fillRect(m[0] - 1, m[1] - 1, 2, 2);
        }
      }

      /* ---------- Marcadores ---------- */
      function buildPins() {
        pinsEl.innerHTML = STOPS.map(function (s) {
          if (s.kind === "origin") {
            return '<a role="listitem" class="map-pin map-pin--origin" href="#/perfil" data-stop="origin">' +
              '<span class="map-pin-n">ID</span><span class="map-pin-body"><span class="map-pin-name">Punto de partida</span><span class="map-pin-place">Quién conduce · Perfil</span></span></a>';
          }
          var a = u.area(s.id), np = a.projects.length;
          return '<a role="listitem" class="map-pin" href="#/area/' + a.id + '" data-stop="' + a.id + '">' +
            '<span class="map-pin-n">' + a.n + '</span><span class="map-pin-body"><span class="map-pin-name">' + u.esc(a.name) + '</span><span class="map-pin-short">' + u.esc(a.short) + "</span>" +
            '<span class="map-pin-place">' + u.esc(a.subtitle || a.place) + ' <span class="map-pin-count">· ' + np + (np === 1 ? " proyecto" : " proyectos") + "</span></span>" +
            '<span class="map-pin-links">' + linksOf(a.id).map(function (c) {
              var o = u.area(c.a === a.id ? c.b : c.a);
              return '<span><b>↔ ' + o.n + "</b> " + u.esc(c.title) + "</span>";
            }).join("") + "</span>" +
            '<span class="map-pin-go" aria-hidden="true">Entrar →</span></span></a>';
        }).join("");
        pinsEl.querySelectorAll(".map-pin").forEach(function (pin) {
          var id = pin.dataset.stop;
          pin.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType || "mouse"; });
          pin.addEventListener("pointerenter", function (e) {
            if (e.pointerType === "touch") return;
            hover = id; refreshPins(); SR.audio.tick();
          });
          pin.addEventListener("pointerleave", function (e) { if (e.pointerType === "touch") return; hover = null; refreshPins(); });
          pin.addEventListener("focus", function () { hover = id; refreshPins(); });
          pin.addEventListener("blur", function () { hover = null; refreshPins(); });
          pin.addEventListener("click", function (e) {
            if (leaving || e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            // en pantallas táctiles: primer toque selecciona (y enseña conexiones), segundo entra
            if (lastPointer === "touch" && sel !== id && id !== "origin") {
              select(id); lastPointer = "mouse"; return;
            }
            lastPointer = "mouse";
            go(id, pin.getAttribute("href"));
          });
        });
        refreshPins();
      }
      function select(id) {
        sel = SR._mapSel = id;
        SR.audio.tick();
        refreshPins();
      }
      function refreshPins() {
        var f = focusId();
        var linked = {};
        if (f && f !== "origin") linksOf(f).forEach(function (c) { linked[c.a === f ? c.b : c.a] = true; });
        pinsEl.querySelectorAll(".map-pin").forEach(function (pin) {
          var id = pin.dataset.stop;
          pin.classList.toggle("is-done", id !== "origin" && SR.state.hasArea(id));
          pin.classList.toggle("is-selected", id === f);
          pin.classList.toggle("is-linked", !!linked[id]);
          pin.classList.toggle("is-dim", !!f && f !== "origin" && id !== f && !linked[id]);
          pin.setAttribute("aria-current", id === sel ? "true" : "false");
        });
        el.classList.toggle("has-focus", !!f);
      }
      function placePins() {
        var al = V.narrow ? ALIGN.narrow : ALIGN.wide;
        STOPS.forEach(function (s) {
          var pin = pinsEl.querySelector('[data-stop="' + s.id + '"]');
          var p = P(s.x, s.y, stemH(s));
          s.screen = p;
          pin.style.transform = "translate(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px)";
          pin.dataset.align = al[s.id] || "top";
        });
        // si una etiqueta lateral invade el texto de la izquierda, pasa a ir encima de su parada
        if (!V.narrow) {
          var copy = el.querySelector(".map-copy"), limit = copy.offsetLeft + copy.offsetWidth + 36;
          STOPS.forEach(function (s) {
            var pin = pinsEl.querySelector('[data-stop="' + s.id + '"]');
            if (pin.dataset.align === "left" && s.screen[0] - 12 - pin.offsetWidth < limit) pin.dataset.align = "top";
          });
        }
      }
      function stemH(s) {
        if (s.kind) return 18;
        if (V.narrow) return { datos: 64, marcas: 40, comunicacion: 52, experiencias: 34, impacto: 46 }[s.id];
        return { datos: 74, marcas: 40, comunicacion: 46, experiencias: 30, impacto: 46 }[s.id];
      }

      /* Viaje del coche hasta la parada y salida */
      function go(stopId, href) {
        var s = stopById(stopId);
        leaving = true;
        if (stopId !== "origin") sel = SR._mapSel = stopId;
        refreshPins();
        if (window.gsap && !u.reduced()) {
          gsap.to(car, { d: s.d, duration: Math.min(1.1, 0.35 + Math.abs(car.d - s.d) / 1800), ease: "power2.inOut",
            onComplete: function () { location.hash = href; } });
        } else { car.d = s.d; location.hash = href; }
      }

      /* ---------- Efectos animados ---------- */
      function strokePath(ctx, pts) {
        ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
      }
      function ring(ctx, x, y, r) {
        ctx.beginPath();
        for (var a = 0; a <= 28; a++) {
          var an = a / 28 * Math.PI * 2, q = P(x + Math.cos(an) * r, y + Math.sin(an) * r, 0);
          a ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
        }
      }
      function arc(ctx, A, B, lift, t0, t1) {
        ctx.beginPath();
        var mid = null;
        for (var k = 0; k <= 40; k++) {
          var tt = t0 + (t1 - t0) * k / 40;
          var q = P(u.lerp(A.x, B.x, tt), u.lerp(A.y, B.y, tt), Math.sin(tt * Math.PI) * lift);
          if (k === 20) mid = q;
          k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
        }
        return mid;
      }
      function renderFx(t, dt) {
        var ctx = fxCv.getContext("2d");
        ctx.clearRect(0, 0, V.w, V.h);
        var f = focusId(), fs = f ? stopById(f) : null;
        var revealD = route.len * fx.reveal;
        var pts = subPath(route, 0, Math.max(1, revealD)).map(function (p) { return P(p[0], p[1], 1); });

        // carretera
        ctx.save();
        ctx.lineJoin = "round"; ctx.lineCap = "round";
        strokePath(ctx, pts);
        ctx.strokeStyle = "rgba(217,195,154,.18)"; ctx.lineWidth = 9; ctx.stroke();
        ctx.strokeStyle = "rgba(217,195,154,.9)"; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.setLineDash([2, 16]); ctx.lineDashOffset = -t * 16;
        ctx.strokeStyle = "rgba(255,236,200,.75)"; ctx.lineWidth = 2.6; ctx.stroke();
        ctx.setLineDash([]);
        // tramo que recorrerías desde donde está el coche hasta el destino señalado
        if (fs && fx.reveal >= 1 && Math.abs(fs.d - car.d) > 4) {
          strokePath(ctx, subPath(route, car.d, fs.d).map(function (p) { return P(p[0], p[1], 1.5); }));
          ctx.strokeStyle = "rgba(233,205,150,.22)"; ctx.lineWidth = 14; ctx.stroke();
          ctx.strokeStyle = "rgba(255,240,210,.95)"; ctx.lineWidth = 2.6; ctx.stroke();
        }
        ctx.restore();

        // la carretera sigue hacia el horizonte: Nueva York
        if (fx.reveal >= 1) {
          var last = STOPS[STOPS.length - 1];
          var e0 = P(last.x, last.y, 1), e1 = P(last.x, 3200, 1);
          var gl = ctx.createLinearGradient(e0[0], e0[1], e1[0], e1[1]);
          gl.addColorStop(0, "rgba(217,195,154,.6)"); gl.addColorStop(1, "rgba(217,195,154,0)");
          ctx.strokeStyle = gl; ctx.setLineDash([6, 8]); ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e1[0], e1[1]); ctx.stroke(); ctx.setLineDash([]);
        }

        // conexiones del destino señalado
        var links = (fs && !fs.kind && !connMode) ? linksOf(f) : [];
        links.forEach(function (c, i) {
          var A = stopById(c.a), B = stopById(c.b);
          var lift = 150 + Math.abs(A.y - B.y) * 0.18;
          ctx.save();
          arc(ctx, A, B, lift, 0, 1);
          ctx.strokeStyle = "rgba(217,195,154,.22)"; ctx.lineWidth = 5; ctx.stroke();
          var mid = arc(ctx, A, B, lift, 0, 1);
          ctx.strokeStyle = "rgba(233,205,150,.9)"; ctx.lineWidth = 1.4; ctx.setLineDash([5, 6]); ctx.lineDashOffset = -t * 14; ctx.stroke();
          ctx.setLineDash([]);
          var pt = (t * 0.3 + i * 0.4) % 1, pq = P(u.lerp(A.x, B.x, pt), u.lerp(A.y, B.y, pt), Math.sin(pt * Math.PI) * lift);
          ctx.beginPath(); ctx.arc(pq[0], pq[1], 2.4, 0, 6.3); ctx.fillStyle = "#ffe7bd"; ctx.fill();
          ctx.restore();
        });

        // todas las conexiones (modo "Ver conexiones")
        if (connMode) {
          SR.connections.forEach(function (c, i) {
            var A = stopById(c.a), B = stopById(c.b);
            var on = activeConn === i;
            var lift = 160 + i * 36;
            arc(ctx, A, B, lift, 0, 1);
            ctx.strokeStyle = on ? "rgba(233,205,150,.95)" : "rgba(122,170,220,.5)";
            ctx.lineWidth = on ? 2.2 : 1.2;
            ctx.setLineDash(on ? [] : [4, 6]); ctx.lineDashOffset = -t * 16;
            ctx.stroke(); ctx.setLineDash([]);
            var pt = (t * 0.25 + i * 0.25) % 1;
            var pq = P(u.lerp(A.x, B.x, pt), u.lerp(A.y, B.y, pt), Math.sin(pt * Math.PI) * lift);
            ctx.beginPath(); ctx.arc(pq[0], pq[1], 2.4, 0, 6.3); ctx.fillStyle = on ? "#ffe7bd" : "#9fc3f0"; ctx.fill();
          });
        }

        // paradas: halo + tallo + punto
        var linked = {};
        links.forEach(function (c) { linked[c.a === f ? c.b : c.a] = true; });
        STOPS.forEach(function (s) {
          if (!s.kind && s.d > revealD + 1) return;
          var g = P(s.x, s.y, 0), top = P(s.x, s.y, stemH(s));
          var on = f === s.id, isL = !!linked[s.id];
          var done = !s.kind && SR.state.hasArea(s.id);
          var rr = (on ? 46 : isL ? 36 : 28) + (on ? Math.sin(t * 2.4) * 3 : 0);
          ctx.save(); ctx.globalCompositeOperation = "lighter";
          if (on) {
            var gq = ctx.createRadialGradient(g[0], g[1], 0, g[0], g[1], 70);
            gq.addColorStop(0, "rgba(233,205,150,.35)"); gq.addColorStop(1, "rgba(233,205,150,0)");
            ctx.fillStyle = gq; ctx.beginPath(); ctx.arc(g[0], g[1], 70, 0, 6.3); ctx.fill();
          }
          ring(ctx, s.x, s.y, rr);
          ctx.fillStyle = "rgba(217,195,154," + (on ? 0.2 : isL ? 0.1 : 0.05) + ")"; ctx.fill();
          ctx.strokeStyle = "rgba(217,195,154," + (on ? 0.95 : isL ? 0.6 : 0.3) + ")"; ctx.lineWidth = on ? 1.4 : 1; ctx.stroke();
          ctx.restore();
          var sg = ctx.createLinearGradient(g[0], g[1], top[0], top[1]);
          var sc = on ? "233,205,150" : "243,236,224";
          sg.addColorStop(0, "rgba(" + sc + ",.95)"); sg.addColorStop(1, "rgba(" + sc + ",.15)");
          ctx.strokeStyle = sg; ctx.lineWidth = on ? 1.8 : 1;
          ctx.beginPath(); ctx.moveTo(g[0], g[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
          ctx.beginPath(); ctx.arc(g[0], g[1], done || on ? 4.2 : 3.2, 0, 6.3);
          ctx.fillStyle = on ? "#e9cd96" : done ? "#d9c39a" : "#070b16"; ctx.fill();
          ctx.strokeStyle = on ? "#fff3dc" : "#f3ece0"; ctx.lineWidth = 1.4; ctx.stroke();
        });

        // coche: aparcado donde lo dejaste (con un leve latido)
        var cp = pointAt(route, car.d), cq = P(cp[0], cp[1], 2);
        var cr = 22 + Math.sin(t * 1.6) * 2;
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        var gr = ctx.createRadialGradient(cq[0], cq[1], 0, cq[0], cq[1], cr);
        gr.addColorStop(0, "rgba(255,240,210,.95)"); gr.addColorStop(0.25, "rgba(255,210,140,.42)"); gr.addColorStop(1, "rgba(255,210,140,0)");
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cq[0], cq[1], cr, 0, 6.3); ctx.fill();
        ctx.restore();
      }

      /* ---------- Conexiones (vista completa) ---------- */
      function buildConnPanel() {
        panel.innerHTML =
          '<p class="t-kicker">Conexiones</p>' +
          '<p class="map-conn-intro">Cinco áreas, un mismo perfil. Elige una conexión:</p>' +
          '<div class="map-conn-list">' + SR.connections.map(function (c, i) {
            var A = u.area(c.a), B = u.area(c.b);
            return '<button class="map-conn-item" type="button" data-i="' + i + '">' +
              '<span class="map-conn-pair">' + A.n + " ↔ " + B.n + "</span>" +
              '<span class="map-conn-title">' + u.esc(c.title) + "</span>" +
              '<span class="map-conn-text">' + u.esc(A.short) + " y " + u.esc(B.short) + ". " + u.esc(c.text) + "</span></button>";
          }).join("") + "</div>";
        panel.querySelectorAll(".map-conn-item").forEach(function (b) {
          b.addEventListener("click", function () {
            var i = +b.dataset.i;
            activeConn = activeConn === i ? -1 : i;
            panel.querySelectorAll(".map-conn-item").forEach(function (x) { x.classList.toggle("is-on", +x.dataset.i === activeConn); });
            SR.audio.tick();
          });
        });
      }
      function setAbout(on) {
        el.classList.toggle("is-about", on);
        aboutBtn.setAttribute("aria-expanded", on ? "true" : "false");
        aboutBtn.classList.toggle("is-on", on);
      }
      connBtn.addEventListener("click", function () {
        connMode = !connMode; activeConn = connMode ? 0 : -1;
        connBtn.setAttribute("aria-pressed", connMode ? "true" : "false");
        connBtn.classList.toggle("is-on", connMode);
        panel.hidden = !connMode;
        el.classList.toggle("is-conn", connMode);
        if (connMode) {
          setAbout(false);
          buildConnPanel();
          panel.querySelector('[data-i="0"]').classList.add("is-on");
          if (window.gsap && !u.reduced()) gsap.from(panel, { x: 30, opacity: 0, duration: 0.5, ease: "power3.out" });
        }
      });
      aboutBtn.addEventListener("click", function () {
        var on = !el.classList.contains("is-about");
        if (on && connMode) connBtn.click();
        setAbout(on);
      });
      // tocar el mapa vacío deselecciona (solo táctil)
      el.addEventListener("click", function (e) {
        if (lastPointer !== "touch" || e.target.closest("a,button,.map-conn-panel,.map-copy")) return;
        sel = SR._mapSel = null; refreshPins();
      });
      el.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType || "mouse"; }, true);

      /* ---------- Bucle ---------- */
      function layout() { setupCamera(); renderCity(); placePins(); }
      buildPins();
      layout();

      // entrada: completa solo la primera vez; al volver, el mapa está tal como lo dejaste
      if (!SR._mapSeen && window.gsap && !u.reduced()) {
        gsap.from(cityCv, { opacity: 0, scale: 1.06, duration: 1.6, ease: "power3.out" });
        gsap.from(el.querySelectorAll(".map-copy > *, .map-next"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", delay: 0.3 });
        gsap.to(fx, { reveal: 1, duration: 1.8, ease: "power2.inOut", delay: 0.5 });
        gsap.from(pinsEl.querySelectorAll(".map-pin"), { opacity: 0, duration: 0.6, stagger: 0.18, delay: 0.7, ease: "power2.out", clearProps: "opacity" });
      } else fx.reveal = 1;
      SR._mapSeen = true;

      function onMove(e) {
        if (u.touch()) return;
        tpx = (e.clientX / V.w - 0.5); tpy = (e.clientY / V.h - 0.5);
      }
      window.addEventListener("pointermove", onMove);
      var stop = u.loop(function (dt, t) {
        px += (tpx - px) * 0.06; py += (tpy - py) * 0.06;
        var tr = "translate3d(" + (-px * 10).toFixed(2) + "px," + (-py * 7).toFixed(2) + "px,0)";
        cityCv.style.transform = tr; fxCv.style.transform = tr; pinsEl.style.transform = tr;
        renderFx(t, dt);
      });
      var offResize = u.onResize(layout);

      return function () {
        stop(); offResize();
        window.removeEventListener("pointermove", onMove);
        if (window.gsap) { gsap.killTweensOf(car); gsap.killTweensOf(fx); }
      };
    }
  };
})();
