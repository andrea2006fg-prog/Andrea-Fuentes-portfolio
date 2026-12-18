/* LAS CINCO ÁREAS
   Cada una tiene su escenario y su propia forma de descubrir proyectos:
   01 ascensor · 02 escaparates · 03 pantallas · 04 mesas · 05 linterna */
(function () {
  SR.views = SR.views || {};
  var u = SR.u;

  function projHref(id, section) { return "#/proyecto/" + id + (section ? "/" + section : ""); }
  function plainSummary(p) { return u.has(p.summary) ? u.esc(p.summary) : ""; }

  /* Cabecera común de área */
  function header(a) {
    var conns = SR.connections.filter(function (c) { return c.a === a.id || c.b === a.id; });
    return '<header class="area-head">' +
      '<a class="btn-back" href="#/ruta">' + u.icons.back + "Volver a la ruta</a>" +
      '<p class="t-kicker area-kicker"><span class="area-n">' + a.n + "</span>" + u.esc(a.place) + "</p>" +
      '<h1 class="area-title t-display">' + u.esc(a.name) + "</h1>" +
      (a.subtitle ? '<p class="area-sub">' + u.esc(a.subtitle) + "</p>" : "") +
      '<p class="area-tags">' + u.esc(a.tags) + "</p>" +
      '<p class="area-intro">' + u.esc(a.intro) + "</p>" +
      '<p class="area-hint"><span class="area-hint-dot" aria-hidden="true"></span>' + u.esc(a.hint) + "</p>" +
      (conns.length ? '<div class="area-conns"><span class="t-label">Conecta con</span>' + conns.map(function (c) {
        var o = u.area(c.a === a.id ? c.b : c.a);
        return '<a class="area-conn" href="#/area/' + o.id + '" title="' + u.esc(c.text) + '"><b>' + o.n + "</b> " + u.esc(o.short) + "<span> · " + u.esc(c.title) + "</span></a>";
      }).join("") + "</div>" : "") +
      "</header>";
  }

  function enter(el, sel) {
    if (!window.gsap || u.reduced()) return;
    gsap.from(el.querySelectorAll(".area-head > *"), { y: 20, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", delay: 0.15 });
    if (sel) gsap.from(el.querySelectorAll(sel), { opacity: 0, y: 30, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.35, clearProps: "transform,opacity" });
  }

  var builders = {};

  /* ================= 01 · PANTALLAS ================= */
  builders.comunicacion = function (el, a) {
    var P = a.projects.map(u.project);
    var ambient = [
      { c: "amb-ticker", h: '<span>IDEA → CONCEPTO → EJECUCIÓN → IDEA → CONCEPTO → EJECUCIÓN → </span>' },
      { c: "amb-count", h: '<span class="amb-big">3s</span><span class="amb-small">para ganarse una mirada</span>' },
      { c: "amb-grad", h: "" },
      { c: "amb-static", h: "" },
      { c: "amb-word", h: '<span data-words="Brief|Insight|Concepto|Copy|Key visual|Ejecución">Brief</span>' },
      { c: "amb-bars", h: "<i></i><i></i><i></i><i></i><i></i><i></i><i></i>" },
      { c: "amb-grad amb-grad--2", h: "" },
      { c: "amb-ticker amb-ticker--rev", h: '<span>PUBLICIDAD · COMUNICACIÓN · DIRECCIÓN CREATIVA · STORYTELLING · </span>' }
    ];
    function screen(p, cls) {
      return '<a class="bb bb--project ' + cls + '" href="' + projHref(p.id) + '" style="--bg:' + p.screen.bg + ";--fg:" + p.screen.fg + ";--ac:" + p.screen.accent + '">' +
        '<span class="bb-frame" aria-label="' + u.esc(p.title) + '"><span class="bb-inner">' +
          '<span class="bb-kicker">' + u.esc(p.kicker) + "</span>" +
          '<span class="bb-title">' + u.esc(p.brand) + "</span>" +
          '<span class="bb-sub">' + plainSummary(p) + "</span>" +
          '<span class="bb-cta">Ver proyecto ' + u.icons.next + "</span>" +
        '</span><span class="bb-scan" aria-hidden="true"></span></span>' +
        "</a>";
    }
    function amb(i) { var x = ambient[i % ambient.length]; return '<div class="bb bb--amb ' + x.c + '" aria-hidden="true"><span class="bb-frame"><span class="bb-inner">' + x.h + "</span></span></div>"; }

    el.innerHTML = '<div class="area-bg area-bg--ads" aria-hidden="true"></div>' +
      '<div class="area-layout area-layout--split">' + header(a) +
        '<div class="canyon" role="list">' +
          '<div class="canyon-wall canyon-wall--l">' + amb(0) + screen(P[0], "bb--wide") + amb(1) + amb(2) + "</div>" +
          '<div class="canyon-wall canyon-wall--c">' + amb(4) + screen(P[2], "bb--tall") + amb(5) + "</div>" +
          '<div class="canyon-wall canyon-wall--r">' + amb(3) + screen(P[1], "bb--wide") + amb(6) + amb(7) + "</div>" +
        "</div>" +
      "</div>";
    el.querySelectorAll(".bb--project").forEach(function (n) { n.dataset.id = n.getAttribute("href").split("/")[2]; n.setAttribute("role", "listitem"); });

    var canyon = el.querySelector(".canyon");
    canyon.addEventListener("pointerover", function (e) {
      var b = e.target.closest(".bb--project");
      canyon.classList.toggle("has-focus", !!b);
      canyon.querySelectorAll(".bb--project").forEach(function (n) { n.classList.toggle("is-focus", n === b); });
      if (b && !b.__ticked) { SR.audio.tick(); b.__ticked = true; setTimeout(function () { b.__ticked = false; }, 400); }
    });
    canyon.addEventListener("pointerleave", function () { canyon.classList.remove("has-focus"); canyon.querySelectorAll(".is-focus").forEach(function (n) { n.classList.remove("is-focus"); }); });

    // palabras rotativas
    var wordEls = el.querySelectorAll("[data-words]"), wi = 0;
    var iv = setInterval(function () {
      wi++;
      wordEls.forEach(function (w) { var list = w.dataset.words.split("|"); w.textContent = list[wi % list.length]; });
    }, 1400);

    // parallax de la avenida
    function mv(e) {
      if (u.touch()) return;
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      canyon.style.setProperty("--rx", (-y * 4).toFixed(2) + "deg");
      canyon.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
    }
    window.addEventListener("pointermove", mv);
    // encendido escalonado de pantallas
    el.querySelectorAll(".bb").forEach(function (b, i) { b.style.setProperty("--d", (0.2 + i * 0.09).toFixed(2) + "s"); });
    enter(el);
    return function () { clearInterval(iv); window.removeEventListener("pointermove", mv); };
  };

  /* ================= 02 · ESCAPARATES ================= */
  builders.marcas = function (el, a) {
    el.innerHTML = '<div class="area-bg area-bg--brick" aria-hidden="true"></div>' +
      '<div class="area-layout area-layout--street">' + header(a) +
        '<div class="street">' +
          '<div class="street-track" tabindex="0" aria-label="Calle de escaparates: desplázate horizontalmente">' +
            a.projects.map(function (id, i) {
              var p = u.project(id), s = p.store;
              return '<article class="store store--' + p.theme + '" style="--s-bg:' + s.bg + ";--s-fg:" + s.fg + ";--s-ac:" + s.accent + '">' +
                '<div class="store-num">' + String(i + 1).padStart(2, "0") + "</div>" +
                '<div class="store-sign store-sign--' + s.signFont + '"><span>' + u.esc(s.sign) + "</span></div>" +
                '<div class="store-awning" aria-hidden="true"></div>' +
                '<a class="store-window" href="' + projHref(id) + '">' +
                  '<span class="store-glass" aria-hidden="true"></span>' +
                  '<span class="store-display">' +
                    '<span class="store-kicker">' + u.esc(p.kicker) + "</span>" +
                    '<span class="store-title">' + u.esc(p.title) + "</span>" +
                    '<span class="store-sum">' + plainSummary(p) + "</span>" +
                  "</span>" +
                  '<span class="store-door">Entrar ' + u.icons.next + "</span>" +
                "</a>" +
                '<div class="store-step" aria-hidden="true"></div>' +
              "</article>";
            }).join("") +
            '<div class="street-end" aria-hidden="true"><span>Fin de la calle</span></div>' +
          "</div>" +
          '<div class="street-ctrl">' +
            '<button class="street-btn" data-dir="-1" type="button" aria-label="Escaparate anterior">' + u.icons.back + "</button>" +
            '<div class="street-progress" aria-hidden="true"><i></i></div>' +
            '<button class="street-btn" data-dir="1" type="button" aria-label="Escaparate siguiente">' + u.icons.next + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";

    var track = el.querySelector(".street-track");
    var bar = el.querySelector(".street-progress i");
    var stores = [].slice.call(el.querySelectorAll(".store"));

    function update() {
      var max = track.scrollWidth - track.clientWidth;
      bar.style.transform = "scaleX(" + (max > 0 ? track.scrollLeft / max : 1).toFixed(3) + ")";
      var mid = track.getBoundingClientRect().left + track.clientWidth / 2;
      stores.forEach(function (s) {
        var r = s.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - mid) / (track.clientWidth * 0.6);
        s.style.setProperty("--lit", Math.max(0, 1 - d).toFixed(3));
      });
    }
    /* Desplazamiento suave propio (igual de fluido hacia los dos lados).
       Sin scroll-snap: el ajuste magnético era lo que "frenaba" la calle al volver hacia la izquierda. */
    var target = 0, anim = 0;
    function maxScroll() { return Math.max(0, track.scrollWidth - track.clientWidth); }
    function glide(x) {
      target = u.clamp(x, 0, maxScroll());
      if (!anim) anim = requestAnimationFrame(step);
    }
    function step() {
      var cur = track.scrollLeft, d = target - cur;
      var next = cur + d * (u.reduced() ? 1 : 0.2);
      if (Math.abs(d) < 0.75 || Math.round(next) === Math.round(cur)) next = target;
      track.scrollLeft = next;
      anim = next === target ? 0 : requestAnimationFrame(step);
    }
    function stopGlide() { if (anim) cancelAnimationFrame(anim); anim = 0; target = track.scrollLeft; }
    track.addEventListener("scroll", function () {
      if (!anim && !(drag && drag.moved)) target = track.scrollLeft; // scroll nativo (trackpad, táctil)
      update();
    }, { passive: true });
    // rueda vertical → desplazamiento horizontal
    track.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // gesto horizontal: lo gestiona el navegador
      e.preventDefault();
      var k = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? track.clientWidth : 1;
      glide((anim ? target : track.scrollLeft) + e.deltaY * k);
    }, { passive: false });
    // arrastrar con el ratón
    var drag = null;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      stopGlide();
      drag = { x: e.clientX, s: track.scrollLeft, moved: false };
    });
    window.addEventListener("pointermove", onDrag);
    function onDrag(e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; track.classList.add("is-drag"); }
      if (!drag.moved) return;
      track.scrollLeft = drag.s - dx;
      target = track.scrollLeft;
    }
    function endDrag() { if (drag) setTimeout(function () { drag = null; }, 0); track.classList.remove("is-drag"); }
    window.addEventListener("pointerup", endDrag);
    track.addEventListener("click", function (e) { if (drag && drag.moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    // flechas: de escaparate en escaparate
    function storeStep(dir) {
      var lefts = stores.map(function (s) { return s.offsetLeft - stores[0].offsetLeft; });
      var cur = anim ? target : track.scrollLeft, dest = cur;
      if (dir > 0) { for (var i = 0; i < lefts.length; i++) if (lefts[i] > cur + 4) { dest = lefts[i]; break; } }
      else { for (var j = lefts.length - 1; j >= 0; j--) if (lefts[j] < cur - 4) { dest = lefts[j]; break; } }
      glide(dest);
    }
    el.querySelectorAll(".street-btn").forEach(function (b) {
      b.addEventListener("click", function () { storeStep(+b.dataset.dir); });
    });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); storeStep(e.key === "ArrowRight" ? 1 : -1); }
    });
    requestAnimationFrame(update);
    var off = u.onResize(update);
    enter(el, ".store");
    return function () { off(); window.removeEventListener("pointermove", onDrag); window.removeEventListener("pointerup", endDrag); };
  };

  /* ================= 03 · MESAS RESERVADAS ================= */
  builders.experiencias = function (el, a) {
    el.innerHTML = '<div class="area-bg area-bg--warm" aria-hidden="true"><canvas class="warm-bokeh"></canvas></div>' +
      '<div class="area-layout area-layout--split">' + header(a) +
        '<div class="tables" role="list">' +
          a.projects.map(function (id, i) {
            var p = u.project(id);
            return '<a role="listitem" class="table table--' + (i + 1) + '" href="' + projHref(id) + '">' +
              '<span class="table-top" aria-hidden="true">' +
                tableSVG() +
                '<span class="candle candle--a"><span class="candle-flame"></span><span class="candle-glow"></span></span>' +
                '<span class="candle candle--b"><span class="candle-flame"></span><span class="candle-glow"></span></span>' +
              "</span>" +
              '<span class="placecard">' +
                '<span class="placecard-res">Reservado</span>' +
                '<span class="placecard-title">' + u.esc(p.title) + "</span>" +
                '<span class="placecard-meta">' + u.esc(p.table) + "</span>" +
                '<span class="placecard-sum">' + plainSummary(p) + "</span>" +
                '<span class="placecard-cta">Tomar asiento ' + u.icons.next + "</span>" +
              "</span>" +
            "</a>";
          }).join("") +
        "</div>" +
      "</div>";

    // bokeh cálido
    var cv = el.querySelector(".warm-bokeh"), f, set;
    function build() { f = u.fitCanvas(cv, 1.5); set = SR.city.bokehSet(f.w < 700 ? 16 : 30, 8, f.w, f.h, ["255,180,100", "255,150,70", "255,215,160", "200,60,60"]); }
    build();
    var stop = u.loop(function (dt, t) {
      f.ctx.clearRect(0, 0, f.w, f.h);
      SR.city.drawBokeh(f.ctx, set, t);
    });
    var off = u.onResize(build);
    el.querySelectorAll(".table").forEach(function (t) { t.addEventListener("pointerenter", function () { SR.audio.tick(); }); });
    enter(el, ".table");
    return function () { stop(); off(); };
  };

  /* ================= 04 · EL MURO Y LA LINTERNA ================= */
  builders.impacto = function (el, a) {
    var p = u.project(a.projects[0]);
    var back = u.has(p.wallBack) ? u.esc(p.wallBack) : "La otra lectura";
    el.innerHTML = '<div class="area-bg area-bg--wall" aria-hidden="true"></div>' +
      '<div class="area-layout area-layout--split">' + header(a) +
        '<div class="wall" data-torch="off">' +
          '<div class="wall-layer wall-layer--front" aria-hidden="true">' + wallArt(false, p) + "</div>" +
          '<div class="wall-layer wall-layer--back" aria-hidden="true">' + wallArt(true, p, back) + "</div>" +
          '<div class="wall-torch" aria-hidden="true"></div>' +
          '<a class="wall-cta" href="' + projHref(p.id) + '"><span class="t-label">Proyecto</span><span class="wall-cta-title">' + u.esc(p.title) + '</span><span class="wall-cta-sub">' + u.esc(p.kicker) + '</span><span class="wall-cta-go">Ver el proyecto ' + u.icons.next + "</span></a>" +
          '<button class="wall-switch" type="button" aria-pressed="false">Encender linterna</button>' +
        "</div>" +
      "</div>";
    if (SR.config.showPending && !u.has(p.wallBack)) {
      el.querySelector(".wall").insertAdjacentHTML("beforeend", '<span class="tbd wall-tbd">' + u.esc(p.wallBack.hint) + "</span>");
    }

    var wall = el.querySelector(".wall");
    var sw = el.querySelector(".wall-switch");
    var on = false, x = 0.5, y = 0.45, tx = 0.5, ty = 0.45, r = 0, tr = 0;
    function setOn(v) {
      on = v; wall.dataset.torch = v ? "on" : "off";
      sw.setAttribute("aria-pressed", v ? "true" : "false");
      sw.textContent = v ? "Apagar linterna" : "Encender linterna";
      tr = v ? 1 : 0;
      SR.audio.tick();
    }
    sw.addEventListener("click", function () { setOn(!on); });
    function mv(e) {
      var rc = wall.getBoundingClientRect();
      tx = (e.clientX - rc.left) / rc.width; ty = (e.clientY - rc.top) / rc.height;
      if (!on && e.pointerType === "mouse") setOn(true);
    }
    wall.addEventListener("pointermove", mv);
    wall.addEventListener("pointerdown", function (e) { mv(e); if (!on) setOn(true); });
    var stop = u.loop(function (dt, t) {
      if (!on) { tx = 0.5 + Math.sin(t * 0.6) * 0.18; ty = 0.45 + Math.cos(t * 0.8) * 0.1; }
      x += (tx - x) * 0.12; y += (ty - y) * 0.12; r += (tr - r) * 0.08;
      wall.style.setProperty("--x", (x * 100).toFixed(2) + "%");
      wall.style.setProperty("--y", (y * 100).toFixed(2) + "%");
      wall.style.setProperty("--r", (60 + r * 150).toFixed(1) + "px");
      wall.style.setProperty("--o", (0.35 + r * 0.65).toFixed(3));
    });
    enter(el, ".wall");
    return function () { stop(); };
  };

  SR.wallArt = wallArt;
  /* Mesa vista desde arriba: tablero de madera, camino de mesa y cuatro cubiertos */
  function tableSVG() {
    function setting(x, y, flip) {
      var gy = flip ? y - 19 : y + 19; // copas hacia el centro de la mesa
      return '<g>' +
        '<rect x="' + (x - 21) + '" y="' + (y - 17) + '" width="42" height="34" rx="5" fill="#e9dcc6" opacity=".55"/>' + // mantel individual
        '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fbf6ec" stroke="#d6c9b2" stroke-width="1"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="8.5" fill="none" stroke="#e3d8c4" stroke-width="1"/>' +
        '<rect x="' + (x - 27) + '" y="' + (y - 9) + '" width="6" height="18" rx="1.5" fill="#7a2232" opacity=".85"/>' + // servilleta
        '<rect x="' + (x - 18) + '" y="' + (y - 10) + '" width="2" height="20" rx="1" fill="#cdbfa6"/>' + // tenedor
        '<rect x="' + (x + 17) + '" y="' + (y - 10) + '" width="2" height="20" rx="1" fill="#cdbfa6"/>' + // cuchillo
        '<circle cx="' + (x + 24) + '" cy="' + gy + '" r="3.6" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.7)" stroke-width="1"/>' +
      "</g>";
    }
    return '<svg class="table-svg" viewBox="0 0 240 150" aria-hidden="true">' +
      '<rect x="6" y="10" width="228" height="130" rx="8" fill="#3b2517"/>' +
      '<rect x="6" y="10" width="228" height="130" rx="8" fill="url(#tbl-grain)" opacity=".35"/>' +
      '<defs><linearGradient id="tbl-grain" x1="0" x2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset=".5" stop-color="#2a180e"/><stop offset="1" stop-color="#5a3a24"/></linearGradient></defs>' +
      '<rect x="6" y="64" width="228" height="22" fill="#efe4d0" opacity=".9"/>' + // camino de mesa
      '<rect x="6" y="64" width="228" height="22" fill="none" stroke="#c9a86b" stroke-width=".8" stroke-dasharray="2 3" opacity=".7"/>' +
      '<circle cx="120" cy="75" r="5" fill="#7a2232" opacity=".8"/><circle cx="113" cy="78" r="3" fill="#4f6b3a"/><circle cx="127" cy="72" r="3" fill="#4f6b3a"/>' + // centro floral
      setting(72, 36, false) + setting(168, 36, false) + setting(72, 114, true) + setting(168, 114, true) +
    "</svg>";
  }

  function wallArt(isBack, p, back) {
    // Caja de coleccionable genérica (ilustración propia en SVG)
    var fig = isBack
      ? '<circle cx="150" cy="190" r="62" fill="#1f6b5c"/><path d="M104 170c20-6 30 8 48 2s26-20 44-6M96 206c26 10 40-6 62 2s30 8 46-4" stroke="#8fd1b8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M150 128v-10M150 262v-10" stroke="#e9c45a" stroke-width="4"/><path d="M90 258h120" stroke="#3a7cb0" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="M84 272h132" stroke="#3a7cb0" stroke-width="5" stroke-linecap="round" opacity=".5"/>'
      : '<rect x="112" y="118" width="76" height="66" rx="22" fill="#e8d9c4"/><circle cx="135" cy="152" r="9" fill="#141414"/><circle cx="165" cy="152" r="9" fill="#141414"/><rect x="122" y="184" width="56" height="64" rx="12" fill="#7a2232"/><rect x="128" y="246" width="18" height="26" rx="6" fill="#141414"/><rect x="154" y="246" width="18" height="26" rx="6" fill="#141414"/>';
    var label = isBack ? back : "Edición coleccionista";
    return '<div class="mural">' +
      '<span class="tag tag--1">' + (isBack ? "mira otra vez" : "mira dos veces") + "</span>" +
      '<span class="tag tag--2">' + u.area("impacto").n + "</span>" +
      '<span class="tag tag--3">' + (isBack ? "¿y después?" : "pop culture") + "</span>" +
      '<svg class="toybox" viewBox="0 0 300 380">' +
        '<rect x="20" y="20" width="260" height="340" rx="10" fill="' + (isBack ? "#0f2a24" : "#d64a2f") + '"/>' +
        '<rect x="20" y="20" width="260" height="58" rx="10" fill="' + (isBack ? "#123a31" : "#f2c230") + '"/>' +
        '<text x="150" y="58" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="22" letter-spacing="4" fill="' + (isBack ? "#8fd1b8" : "#141414") + '">' + (isBack ? "2023" : "VINYL") + "</text>" +
        '<rect x="56" y="96" width="188" height="200" rx="90" fill="' + (isBack ? "#081a16" : "#f7efe3") + '" stroke="' + (isBack ? "#2b7a68" : "#141414") + '" stroke-width="4"/>' +
        fig +
        '<rect x="20" y="306" width="260" height="54" fill="' + (isBack ? "#123a31" : "#141414") + '"/>' +
        '<text x="150" y="340" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="15" letter-spacing="2.5" fill="' + (isBack ? "#e9c45a" : "#f2c230") + '">' + u.esc(isBack ? "35.000.000 FIGURAS" : "COLLECTIBLE FIGURE") + "</text>" +
      "</svg>" +
      '<p class="mural-line">' + label + "</p>" +
    "</div>";
  }

  /* ================= 01 · DISTRITO FINANCIERO ================= */
  builders.datos = function (el, a) {
    var floors = a.phases;
    el.innerHTML = '<div class="area-bg area-bg--fin" aria-hidden="true"><canvas class="fin-towers"></canvas></div>' +
      '<div class="area-layout area-layout--fin">' + header(a) +
        '<div class="fin-grid">' +
          '<section class="lobby" aria-label="Directorio del edificio">' +
            '<p class="lobby-title">Directorio</p>' +
            a.projects.map(function (id) {
              var p = u.project(id);
              return '<a class="lobby-row" href="' + projHref(id) + '">' +
                '<span class="lobby-name">' + u.esc(p.title) + '<small>' + u.esc(p.kicker) + "</small></span>" +
                (p.simulation ? '<span class="lobby-badge">Simulación</span>' : '<span class="lobby-badge lobby-badge--r">Investigación</span>') +
                "</a>";
            }).join("") +
            '<p class="lobby-note">Bank of America y Fidelity International son simulaciones profesionales formativas, no puestos de trabajo.</p>' +
          "</section>" +
          '<section class="elevator" aria-label="Ascensor: las cuatro fases de cómo pienso">' +
            '<div class="elev-top"><span class="elev-display" aria-live="polite"><span class="elev-arrow">▲</span><span class="elev-floor num">00</span></span><span class="elev-name">Vestíbulo</span></div>' +
            '<div class="elev-shaft">' +
              '<div class="elev-room">' +
                floors.map(function (f, i) {
                  return '<div class="elev-phase" data-i="' + i + '" hidden>' +
                    '<p class="t-kicker">Planta ' + f.n + "</p>" +
                    '<h2 class="elev-phase-title t-display">' + u.esc(f.name) + "</h2>" +
                    '<p class="elev-phase-text">' + u.esc(f.text) + "</p>" +
                    '<div class="elev-links">' + f.links.map(function (l) {
                      var p = u.project(l.p);
                      var sec = l.s ? p.sections.find(function (s) { return s.key === l.s; }) : null;
                      return '<a class="elev-link" href="' + projHref(l.p, l.s) + '"><span>' + u.esc(p.brand) + "</span><b>" + u.esc(sec ? sec.label : p.kicker) + "</b></a>";
                    }).join("") + "</div>" +
                  "</div>";
                }).join("") +
                '<div class="elev-phase elev-phase--lobby" data-i="-1"><p class="t-kicker">Vestíbulo</p><h2 class="elev-phase-title t-display">Observar, cuestionar, interpretar, aplicar.</h2><p class="elev-phase-text">Así analizo las cosas. Pulsa una planta.</p></div>' +
              "</div>" +
              '<div class="elev-door elev-door--l" aria-hidden="true"></div><div class="elev-door elev-door--r" aria-hidden="true"></div>' +
            "</div>" +
            '<div class="elev-panel" role="group" aria-label="Plantas">' +
              floors.map(function (f, i) {
                return '<button class="elev-btn" type="button" data-i="' + i + '"><span class="num">' + f.n + "</span>" + u.esc(f.name) + "</button>";
              }).join("") +
            "</div>" +
          "</section>" +
        "</div>" +
      "</div>" +
      '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + tickerItems() + tickerItems() + "</div></div>";

    // torres de cristal
    var cv = el.querySelector(".fin-towers"), f, L1, L2;
    function build() {
      f = u.fitCanvas(cv, 1.5);
      L1 = SR.city.layer({ w: Math.max(f.w, 800), h: f.h * 0.95, seed: 55, color: "#0b1630", minH: f.h * 0.2, maxH: f.h * 0.9, minW: 60, maxW: 140, lit: 0.1, warm: 0.4, glass: true, spires: true, winW: 2.4, winH: 1.2, winGap: 3, winGapY: 4 });
      L2 = SR.city.layer({ w: Math.max(f.w, 800) * 1.1, h: f.h * 0.7, seed: 91, color: "#060c1c", minH: f.h * 0.1, maxH: f.h * 0.6, minW: 80, maxW: 180, lit: 0.16, warm: 0.6, glass: true, winW: 3, winH: 1.4, winGap: 3.4, winGapY: 5 });
    }
    build();
    var mx = 0, tmx = 0;
    function mv(e) { tmx = e.clientX / window.innerWidth - 0.5; }
    window.addEventListener("pointermove", mv);
    var stop = u.loop(function (dt, t) {
      mx += (tmx - mx) * 0.05;
      var ctx = f.ctx;
      SR.city.sky(ctx, f.w, f.h, [[0, "#02040b"], [0.6, "#0a1530"], [1, "#152847"]]);
      SR.city.draw(ctx, L1, f.h - L1.h, mx * 20 + t * 1.5);
      SR.city.draw(ctx, L2, f.h - L2.h, mx * 50 + t * 3);
    });
    var off = u.onResize(build);

    // ascensor
    var current = -1, busy = false;
    var display = el.querySelector(".elev-floor"), arrow = el.querySelector(".elev-arrow"), name = el.querySelector(".elev-name");
    var doors = el.querySelectorAll(".elev-door");
    var btns = el.querySelectorAll(".elev-btn");
    function show(i) {
      el.querySelectorAll(".elev-phase").forEach(function (p) { p.hidden = +p.dataset.i !== i; });
    }
    function goFloor(i) {
      if (busy || i === current) return;
      busy = true;
      var from = current < 0 ? 0 : current + 1, to = i + 1;
      arrow.textContent = to > from ? "▲" : "▼";
      btns.forEach(function (b) { b.classList.toggle("is-on", +b.dataset.i === i); });
      SR.audio.tick();
      var noAnim = !window.gsap || u.reduced();
      function arrive() {
        current = i; show(i);
        display.textContent = String(to).padStart(2, "0");
        name.textContent = floors[i].name;
        SR.audio.chime(i * 2, 0.55);
        if (noAnim) { busy = false; return; }
        gsap.to(doors[0], { xPercent: -100, duration: 0.7, ease: "power2.inOut" });
        gsap.to(doors[1], { xPercent: 100, duration: 0.7, ease: "power2.inOut", onComplete: function () { busy = false; } });
        gsap.from(el.querySelectorAll('.elev-phase[data-i="' + i + '"] > *'), { y: 16, opacity: 0, duration: 0.6, stagger: 0.06, delay: 0.25, ease: "power3.out" });
      }
      if (noAnim) return arrive();
      gsap.to(doors, { xPercent: 0, duration: 0.5, ease: "power2.inOut", onComplete: function () {
        var o = { v: from };
        gsap.to(o, { v: to, duration: 0.35 + Math.abs(to - from) * 0.25, ease: "power1.inOut",
          onUpdate: function () { display.textContent = String(Math.round(o.v)).padStart(2, "0"); },
          onComplete: arrive });
      } });
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { goFloor(+b.dataset.i); }); });
    // puertas abiertas en el vestíbulo
    if (window.gsap) { gsap.set(doors[0], { xPercent: -100 }); gsap.set(doors[1], { xPercent: 100 }); }
    else doors.forEach(function (d) { d.style.display = "none"; });

    enter(el, ".lobby, .elevator");
    return function () { stop(); off(); window.removeEventListener("pointermove", mv); };
  };

  function tickerItems() {
    var items = [["PUBLICIDAD", "▲"], ["DATOS", "▲"], ["ESTRATEGIA", "▲"], ["CONSULTORÍA", "▲"], ["FINANZAS", "▲"], ["INVERSIÓN", "▲"], ["CRITERIO", "▲"], ["SIGUIENTE NIVEL", "▲"]];
    return items.map(function (x) { return "<span>" + x[0] + ' <b class="up">' + x[1] + "</b></span>"; }).join("");
  }

  SR.views.area = {
    mount: function (el, params) {
      var a = u.area(params.id);
      el.classList.add("scene--scroll", "area", "area--" + a.id);
      el.setAttribute("aria-label", a.name);
      return builders[a.id](el, a);
    }
  };
})();
