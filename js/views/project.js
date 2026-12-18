/* PROYECTOS
   Cada tipo de proyecto tiene su propia puesta en escena:
   billboard · poster · brand · screening · zodiac · message · reveal · research · simulation */
(function () {
  SR.views = SR.views || {};
  var u = SR.u;

  /* ---------- Piezas comunes ---------- */
  function siblings(p) {
    var a = u.area(p.area), list = a.projects, i = list.indexOf(p.id);
    return { a: a, i: i, n: list.length, prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length] };
  }

  function topbar(p, sib) {
    return '<div class="pj-top">' +
      '<a class="btn-back" href="#/area/' + sib.a.id + '">' + u.icons.back + "Volver a " + u.esc(sib.a.short) + "</a>" +
      '<div class="pj-top-right">' +
        (sib.n > 1 ? '<span class="pj-count num">' + String(sib.i + 1).padStart(2, "0") + " / " + String(sib.n).padStart(2, "0") + "</span>" +
          '<a class="pj-arrow" href="#/proyecto/' + sib.prev + '" aria-label="Proyecto anterior: ' + u.esc(u.project(sib.prev).title) + '">' + u.icons.back + "</a>" +
          '<a class="pj-arrow" href="#/proyecto/' + sib.next + '" aria-label="Proyecto siguiente: ' + u.esc(u.project(sib.next).title) + '">' + u.icons.next + "</a>" : "") +
        '<button class="pj-share" type="button" aria-label="Compartir este proyecto">' + u.icons.share + "<span>Compartir</span></button>" +
      "</div></div>";
  }

  function sectionsHTML(p, opts) {
    opts = opts || {};
    var list = p.sections.filter(function (s) { return u.has(s.body) || SR.config.showPending; });
    if (!list.length) return "";
    var idx = opts.index === false ? "" :
      '<nav class="pj-index" aria-label="Apartados del proyecto"><p class="t-label">Apartados</p>' + list.map(function (s, i) {
        return '<a href="#/proyecto/' + p.id + "/" + s.key + '" data-key="' + s.key + '"><span class="num">' + String(i + 1).padStart(2, "0") + "</span>" + u.esc(s.label) + "</a>";
      }).join("") + "</nav>";
    return '<div class="pj-body' + (opts.index === false ? " pj-body--single" : "") + '">' + idx +
      '<div class="pj-sections">' + list.map(function (s, i) {
        return '<section class="pj-sec" id="sec-' + p.id + "-" + s.key + '" data-key="' + s.key + '">' +
          '<p class="pj-sec-n num">' + String(i + 1).padStart(2, "0") + "</p>" +
          '<h2 class="pj-sec-title">' + u.esc(s.label) + "</h2>" +
          '<div class="pj-sec-body">' + u.text(s.body) + "</div>" +
        "</section>";
      }).join("") + "</div></div>";
  }

  function mediaHTML(p) {
    var items = (p.media || []).filter(function (m) { return m && m.src; });
    if (!items.length) {
      return SR.config.showPending ? '<div class="pj-media"><span class="tbd">Imágenes, vídeos o PDF del proyecto: guárdalos en assets/projects/' + p.id + '/ y añádelos a "media" en js/content.js</span></div>' : "";
    }
    return '<div class="pj-media"><p class="t-label">Ejecución</p><div class="pj-gallery">' + items.map(function (m, i) {
      var cap = m.caption ? '<figcaption>' + u.esc(m.caption) + "</figcaption>" : "";
      if (m.type === "video") return '<figure class="pj-fig pj-fig--video"><video src="' + u.esc(m.src) + '"' + (m.poster ? ' poster="' + u.esc(m.poster) + '"' : "") + ' controls playsinline preload="metadata"></video>' + cap + "</figure>";
      if (m.type === "pdf") return '<figure class="pj-fig pj-fig--pdf"><a class="btn" href="' + u.esc(m.src) + '" target="_blank" rel="noopener">' + u.icons.file + (m.caption ? u.esc(m.caption) : "Abrir PDF") + "</a></figure>";
      return '<figure class="pj-fig"><button class="pj-zoom" type="button" data-i="' + i + '" aria-label="Ampliar imagen"><img src="' + u.esc(m.src) + '" alt="' + u.esc(m.caption || p.title) + '" loading="lazy" decoding="async"></button>' + cap + "</figure>";
    }).join("") + "</div></div>";
  }

  function connectionsHTML(p) {
    var conns = SR.connections.filter(function (c) { return c.a === p.area || c.b === p.area; });
    if (!conns.length) return "";
    return '<div class="pj-conns"><p class="t-label">Conexiones</p><div class="pj-conn-grid">' + conns.map(function (c) {
      var o = u.area(c.a === p.area ? c.b : c.a);
      return '<div class="pj-conn"><p class="pj-conn-head"><span class="pj-conn-n">' + o.n + "</span>" + u.esc(o.name) + "</p>" +
        '<p class="pj-conn-title">' + u.esc(c.title) + '</p><p class="pj-conn-text">' + u.esc(c.text) + "</p>" +
        '<div class="pj-conn-links">' + o.projects.map(function (id) {
          return '<a href="#/proyecto/' + id + '">' + u.esc(u.project(id).title) + "</a>";
        }).join("") + "</div></div>";
    }).join("") + "</div></div>";
  }

  function footer(p, sib) {
    var next = u.project(sib.next);
    var ai = u.areaIndex(sib.a.id), nextArea = SR.areas[(ai + 1) % SR.areas.length];
    var lastInArea = sib.i === sib.n - 1;
    var href = lastInArea ? "#/area/" + nextArea.id : "#/proyecto/" + sib.next;
    var label = lastInArea ? "Siguiente área" : "Siguiente proyecto";
    var title = lastInArea ? nextArea.n + " · " + nextArea.name : next.title;
    return '<footer class="pj-foot">' +
      '<a class="pj-next" href="' + href + '"><span class="t-label">' + label + '</span><span class="pj-next-title">' + u.esc(title) + "</span>" + u.icons.next + "</a>" +
      '<div class="pj-foot-links"><a class="btn-back" href="#/area/' + sib.a.id + '">' + u.icons.back + "Volver a " + u.esc(sib.a.short) + '</a><a class="btn-back" href="#/ruta">Mapa de la ruta</a></div>' +
    "</footer>";
  }

  function heroText(p) {
    return '<p class="t-kicker pj-kicker">' + u.esc(p.kicker) + "</p>" +
      '<h1 class="pj-title t-display">' + u.esc(p.title) + "</h1>" +
      '<div class="pj-summary">' + u.text(p.summary) + "</div>";
  }

  /* ---------- Escenas de cabecera por tipo ---------- */
  var heroes = {
    billboard: function (p) {
      var s = p.screen;
      return '<header class="pj-hero pj-hero--billboard" style="--bg:' + s.bg + ";--fg:" + s.fg + ";--ac:" + s.accent + '">' +
        '<div class="pj-screen"><div class="pj-screen-inner">' + heroText(p) + '</div><span class="bb-scan" aria-hidden="true"></span></div>' +
        '<div class="pj-screen-legs" aria-hidden="true"></div></header>';
    },
    poster: function (p) {
      var img = p.poster
        ? '<button class="pj-poster-img pj-zoom" type="button" data-src="' + u.esc(p.poster) + '" aria-label="Ampliar el cartel"><img src="' + u.esc(p.poster) + '" alt="Cartel ' + u.esc(p.title) + '"></button>'
        : '<div class="pj-poster-empty">' + (SR.config.showPending ? '<span class="tbd">Cartel en alta resolución: guárdalo en assets/projects/erasmus/ y enlázalo en "poster"</span>' : "") + "</div>";
      return '<header class="pj-hero pj-hero--poster" style="--bg:' + p.screen.bg + ";--ac:" + p.screen.accent + '">' +
        '<div class="pj-poster-text">' + heroText(p) + "</div>" +
        '<div class="pj-poster-frame"><span class="pj-poster-clip" aria-hidden="true"></span>' + img + "</div></header>";
    },
    brand: function (p) {
      var s = p.store;
      return '<header class="pj-hero pj-hero--brand pj-theme--' + p.theme + '">' +
        '<p class="pj-brand-sign pj-brand-sign--' + s.signFont + '" aria-hidden="true">' + u.esc(s.sign) + "</p>" +
        '<div class="pj-brand-text">' + heroText(p) + "</div></header>";
    },
    screening: function (p) {
      var v = p.video || {};
      return '<header class="pj-hero pj-hero--cinema">' +
        '<div class="cinema-room">' +
          '<div class="cinema-screen">' + (!v.src && p.poster ? '<img class="cinema-still" src="' + u.esc(p.poster) + '" alt="' + u.esc(p.title) + '">' :
            '<video class="cinema-video" playsinline preload="metadata" controls' + (v.poster ? ' poster="' + u.esc(v.poster) + '"' : "") + ">" +
              (v.src ? '<source src="' + u.esc(v.src) + '" type="video/mp4">' : "") + "</video>" +
            '<div class="cinema-missing" hidden>' + (SR.config.showPending ? '<span class="tbd">Vídeo introductorio: guárdalo como ' + u.esc(v.src || "assets/video/el-sueno-de-marie.mp4") + "</span>" : "") + "</div>" +
            '<button class="cinema-play" type="button" aria-label="Reproducir el vídeo">' + u.icons.play + "<span>Reproducir</span></button>") +
          "</div>" +
          '<div class="cinema-curtain cinema-curtain--l" aria-hidden="true"></div><div class="cinema-curtain cinema-curtain--r" aria-hidden="true"></div>' +
        "</div>" +
        '<div class="cinema-caption">' + heroText(p) + '<a class="btn cinema-skip" href="#/proyecto/' + p.id + "/" + p.sections[0].key + '">Ir al proyecto ' + u.icons.next + "</a></div>" +
      "</header>";
    },
    zodiac: function (p) {
      var signs = "♈♉♊♋♌♍♎♏♐♑♒♓".split("");
      var ring = signs.map(function (g, i) {
        var a = i * 30 * Math.PI / 180;
        return '<text x="' + (200 + Math.sin(a) * 160).toFixed(1) + '" y="' + (200 - Math.cos(a) * 160 + 9).toFixed(1) + '">' + g + "\uFE0E</text>";
      }).join("");
      var ticks = "";
      for (var i = 0; i < 72; i++) {
        var a = i * 5 * Math.PI / 180, r1 = i % 6 ? 186 : 180;
        ticks += '<line x1="' + (200 + Math.sin(a) * r1).toFixed(1) + '" y1="' + (200 - Math.cos(a) * r1).toFixed(1) + '" x2="' + (200 + Math.sin(a) * 192).toFixed(1) + '" y2="' + (200 - Math.cos(a) * 192).toFixed(1) + '"/>';
      }
      return '<header class="pj-hero pj-hero--zodiac">' +
        '<div class="zodiac-text">' + heroText(p) + '<p class="zodiac-hint">Gira la rueda: cada casa revela una parte del evento.</p></div>' +
        '<div class="zodiac">' +
          '<div class="zodiac-dial">' +
          '<svg class="zodiac-wheel" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="194" class="z-outer"/><circle cx="200" cy="200" r="132" class="z-inner"/><g class="z-ticks">' + ticks + '</g><g class="z-signs">' + ring + "</g></svg>" +
          '<div class="zodiac-core"><span class="zodiac-donut" aria-hidden="true"></span><span class="zodiac-core-label"></span></div>' +
          "</div>" +
          '<div class="zodiac-houses" role="tablist" aria-label="Partes del evento">' + p.sections.map(function (s, i) {
            return '<button class="zodiac-house" role="tab" type="button" data-i="' + i + '" style="--a:' + (i * 360 / p.sections.length - 180 / p.sections.length) + 'deg"><span class="num">' + String(i + 1).padStart(2, "0") + "</span>" + u.esc(s.label) + "</button>";
          }).join("") + "</div>" +
        "</div>" +
        '<div class="zodiac-panel" aria-live="polite"></div>' +
      "</header>";
    },
    message: function (p) {
      var msg = u.has(p.message) ? '<p class="msg-text">' + u.esc(p.message) + "</p>" : (SR.config.showPending ? '<span class="tbd">' + u.esc(p.message.hint) + "</span>" : '<p class="msg-text">' + u.esc(p.title) + "</p>");
      return '<header class="pj-hero pj-hero--message">' +
        '<div class="msg-text-wrap">' + heroText(p) + "</div>" +
        '<div class="msg-stage">' +
          '<div class="msg-reveal">' + msg + "</div>" +
          '<button class="msg-hold" type="button"><span class="msg-hold-fill" aria-hidden="true"></span><span class="msg-hold-label">Mantén pulsado para revelar el mensaje</span></button>' +
        "</div></header>";
    },
    reveal: function (p) {
      var back = u.has(p.wallBack) ? u.esc(p.wallBack) : "La otra lectura";
      return '<header class="pj-hero pj-hero--reveal">' +
        '<div class="reveal-text">' + heroText(p) + '<p class="reveal-hint">Arrastra la línea: un mismo objeto, dos lecturas.</p></div>' +
        '<div class="reveal" style="--split:50%">' +
          '<div class="reveal-side reveal-side--a">' + SR.wallArt(false, p) + '<span class="reveal-tag">Lo que ves</span></div>' +
          '<div class="reveal-side reveal-side--b">' + SR.wallArt(true, p, back) + '<span class="reveal-tag">Lo que dice</span></div>' +
          '<div class="reveal-handle" role="slider" tabindex="0" aria-label="Comparar las dos lecturas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span></span></div>' +
        "</div></header>";
    },
    research: function (p) {
      return '<header class="pj-hero pj-hero--research">' +
        '<div class="report-cover">' +
          '<p class="report-meta"><span>Informe de investigación</span><span>Área ' + u.area("datos").n + ' · Datos</span></p>' +
          heroText(p) +
          '<div class="report-steps" aria-hidden="true"><span>Observar</span><span>Cuestionar</span><span>Interpretar</span><span>Aplicar</span></div>' +
        "</div></header>";
    },
    simulation: function (p) {
      return '<header class="pj-hero pj-hero--sim">' +
        '<div class="sim-badge"><span class="sim-dot" aria-hidden="true"></span>Simulación profesional · formativa</div>' +
        heroText(p) +
        '<p class="sim-note">Programa de simulación virtual: una experiencia de aprendizaje orientada a conocer el trabajo del sector. <strong>No es un puesto de trabajo.</strong></p>' +
        (p.credential ? '<a class="btn btn--solid" href="' + u.esc(p.credential) + '" target="_blank" rel="noopener">' + u.icons.link + "Ver certificado</a>" : (SR.config.showPending ? '<span class="tbd tbd--inline">Enlace al certificado (campo "credential")</span>' : "")) +
      "</header>";
    }
  };

  /* ---------- Interacciones por tipo ---------- */
  var behaviours = {
    screening: function (el) {
      var video = el.querySelector(".cinema-video");
      var play = el.querySelector(".cinema-play");
      var missing = el.querySelector(".cinema-missing");
      var curtains = el.querySelectorAll(".cinema-curtain");
      if (!video) {
        if (window.gsap && !u.reduced()) {
          gsap.fromTo(curtains[0], { xPercent: 0 }, { xPercent: -100, duration: 1.6, ease: "power3.inOut", delay: 0.3 });
          gsap.fromTo(curtains[1], { xPercent: 0 }, { xPercent: 100, duration: 1.6, ease: "power3.inOut", delay: 0.3 });
        } else { curtains.forEach(function (c) { c.style.display = "none"; }); }
        return;
      }
      function fail() { video.hidden = true; play.hidden = true; missing.hidden = false; }
      var src = video.querySelector("source");
      if (!src) fail(); else src.addEventListener("error", fail);
      video.addEventListener("error", fail);
      function start() {
        play.hidden = true;
        var pr = video.play();
        if (pr && pr.catch) pr.catch(function () { video.muted = true; video.play().catch(function () { play.hidden = false; }); });
      }
      play.addEventListener("click", start);
      video.addEventListener("play", function () { play.hidden = true; });
      // apertura de telón y arranque del vídeo
      if (window.gsap && !u.reduced()) {
        gsap.fromTo(curtains[0], { xPercent: 0 }, { xPercent: -100, duration: 1.6, ease: "power3.inOut", delay: 0.3 });
        gsap.fromTo(curtains[1], { xPercent: 0 }, { xPercent: 100, duration: 1.6, ease: "power3.inOut", delay: 0.3, onComplete: function () { if (!video.hidden) start(); } });
      } else { curtains.forEach(function (c) { c.style.display = "none"; }); }
      return function () { try { video.pause(); } catch (e) {} };
    },
    zodiac: function (el, p) {
      var wheel = el.querySelector(".zodiac-wheel");
      var panel = el.querySelector(".zodiac-panel");
      var label = el.querySelector(".zodiac-core-label");
      var houses = el.querySelectorAll(".zodiac-house");
      var rot = 0, cur = -1, N = p.sections.length, step = 360 / N;
      function pick(i) {
        if (i === cur) return;
        var delta = ((i - cur + N) % N) || N;
        cur = i; rot += delta * step + 30;
        wheel.style.transform = "rotate(" + rot + "deg)";
        houses.forEach(function (h) { var on = +h.dataset.i === i; h.classList.toggle("is-on", on); h.setAttribute("aria-selected", on); });
        var s = p.sections[i];
        label.textContent = s.label;
        panel.innerHTML = '<p class="t-kicker">Casa ' + String(i + 1).padStart(2, "0") + '</p><h2 class="pj-sec-title">' + u.esc(s.label) + '</h2><div class="pj-sec-body">' + u.text(s.body) + "</div>";
        if (window.gsap && !u.reduced()) gsap.from(panel.children, { y: 14, opacity: 0, stagger: 0.06, duration: 0.5, ease: "power3.out" });
        SR.audio.tick();
      }
      houses.forEach(function (h) { h.addEventListener("click", function () { pick(+h.dataset.i); }); });
      // arrastrar la rueda
      var drag = null;
      wheel.parentNode.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".zodiac-house")) return;
        var r = wheel.getBoundingClientRect();
        drag = { cx: r.left + r.width / 2, cy: r.top + r.height / 2, a: Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)), rot: rot };
        wheel.style.transition = "none";
      });
      function mv(e) {
        if (!drag) return;
        var a = Math.atan2(e.clientY - drag.cy, e.clientX - drag.cx);
        rot = drag.rot + (a - drag.a) * 180 / Math.PI;
        wheel.style.transform = "rotate(" + rot + "deg)";
      }
      function up() {
        if (!drag) return;
        drag = null; wheel.style.transition = "";
        var i = ((Math.round(rot / step) % N) + N) % N;
        cur = -1; pick(i);
      }
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
      pick(0);
      return function () { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); };
    },
    message: function (el) {
      var btn = el.querySelector(".msg-hold"), fill = el.querySelector(".msg-hold-fill"), lab = el.querySelector(".msg-hold-label");
      var reveal = el.querySelector(".msg-reveal");
      var v = 0, holding = false, done = false;
      function down(e) { e.preventDefault(); holding = true; SR.audio.unlock(); }
      function upH() { holding = false; }
      btn.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", upH);
      btn.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); holding = true; } });
      btn.addEventListener("keyup", function () { holding = false; });
      var stop = u.loop(function (dt) {
        if (done) return;
        v = u.clamp(v + (holding ? dt / 1.6 : -dt), 0, 1);
        fill.style.transform = "scaleX(" + v.toFixed(3) + ")";
        reveal.style.setProperty("--v", v.toFixed(3));
        if (v >= 1) { done = true; el.classList.add("is-revealed"); lab.textContent = "Mensaje revelado"; SR.audio.chime(4); }
      });
      return function () { stop(); window.removeEventListener("pointerup", upH); };
    },
    reveal: function (el) {
      var box = el.querySelector(".reveal"), h = el.querySelector(".reveal-handle");
      var drag = false;
      function set(pct) {
        pct = u.clamp(pct, 4, 96);
        box.style.setProperty("--split", pct + "%");
        h.setAttribute("aria-valuenow", Math.round(pct));
      }
      function at(e) { var r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
      box.addEventListener("pointerdown", function (e) { drag = true; at(e); box.setPointerCapture(e.pointerId); });
      box.addEventListener("pointermove", function (e) { if (drag) at(e); });
      box.addEventListener("pointerup", function () { drag = false; });
      h.addEventListener("keydown", function (e) {
        var v = +h.getAttribute("aria-valuenow");
        if (e.key === "ArrowLeft") set(v - 5); if (e.key === "ArrowRight") set(v + 5);
      });
      // pequeña demostración al entrar
      if (window.gsap && !u.reduced()) {
        var o = { v: 50 };
        gsap.timeline({ delay: 0.6 }).to(o, { v: 25, duration: 0.8, ease: "power2.inOut", onUpdate: function () { set(o.v); } })
          .to(o, { v: 70, duration: 1, ease: "power2.inOut", onUpdate: function () { set(o.v); } })
          .to(o, { v: 50, duration: 0.7, ease: "power2.inOut", onUpdate: function () { set(o.v); } });
      }
    }
  };

  /* ---------- Lightbox ---------- */
  function lightbox(src, alt) {
    var lb = u.el("div", "lightbox", '<button class="lightbox-close" type="button" aria-label="Cerrar">' + u.icons.close + '</button><img src="' + u.esc(src) + '" alt="' + u.esc(alt || "") + '">');
    lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    document.body.appendChild(lb);
    var close = function () { lb.classList.remove("is-on"); setTimeout(function () { lb.remove(); }, 300); document.removeEventListener("keydown", key); };
    function key(e) { if (e.key === "Escape") close(); }
    lb.addEventListener("click", close);
    document.addEventListener("keydown", key);
    requestAnimationFrame(function () { lb.classList.add("is-on"); lb.querySelector("button").focus(); });
  }

  SR.views.project = {
    mount: function (el, params) {
      var p = u.project(params.id);
      p.id = params.id;
      var sib = siblings(p);
      var layout = p.layout;
      el.classList.add("scene--scroll", "pj", "pj--" + layout);
      if (p.theme) el.classList.add("pj-theme--" + p.theme);
      if (p.store) el.style.cssText = "--b-bg:" + p.store.bg + ";--b-fg:" + p.store.fg + ";--b-ac:" + p.store.accent;
      if (p.screen) el.style.cssText += ";--p-bg:" + p.screen.bg + ";--p-fg:" + p.screen.fg + ";--p-ac:" + p.screen.accent;

      var bodyOpts = layout === "zodiac" ? { index: false, skipAll: true } : {};
      el.innerHTML =
        '<div class="pj-wrap">' +
          topbar(p, sib) +
          heroes[layout](p) +
          (layout === "zodiac" ? "" : sectionsHTML(p, bodyOpts)) +
          mediaHTML(p) +
          connectionsHTML(p) +
          footer(p, sib) +
        "</div>";

      // comportamiento propio
      var cleanup = behaviours[layout] ? behaviours[layout](el, p) : null;

      // compartir
      el.querySelector(".pj-share").addEventListener("click", function () {
        u.share(p.title + " — Elige el destino. Rompe la ruta.", location.href.split("#")[0] + "#/proyecto/" + p.id);
      });
      // ampliar imágenes
      el.addEventListener("click", function (e) {
        var z = e.target.closest(".pj-zoom");
        if (!z) return;
        var img = z.querySelector("img");
        lightbox(z.dataset.src || img.getAttribute("src"), img.alt);
      });

      // índice con seguimiento del apartado visible
      var links = el.querySelectorAll(".pj-index a");
      var io = null;
      if (links.length && "IntersectionObserver" in window) {
        io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("is-on", a.dataset.key === en.target.dataset.key); });
          });
        }, { root: el, rootMargin: "-35% 0px -55% 0px" });
        el.querySelectorAll(".pj-sec").forEach(function (s) { io.observe(s); });
      }

      // ir a un apartado (enlaces profundos desde el ascensor del área de datos)
      el.__goSection = function (key) {
        if (!key) { el.scrollTo({ top: 0, behavior: "smooth" }); return; }
        var t = el.querySelector('.pj-sec[data-key="' + key + '"]');
        if (!t) return;
        el.scrollTo({ top: t.offsetTop - 90, behavior: u.reduced() ? "auto" : "smooth" });
        t.classList.remove("is-flash"); void t.offsetWidth; t.classList.add("is-flash");
      };
      if (params.section) setTimeout(function () { el.__goSection(params.section); }, 350);

      // entrada
      if (window.gsap && !u.reduced()) {
        gsap.from(el.querySelectorAll(".pj-hero > *"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", delay: 0.05 });
      }
      if ("IntersectionObserver" in window && !u.reduced()) {
        var rv = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); rv.unobserve(en.target); } });
        }, { root: el, threshold: 0.12 });
        el.querySelectorAll(".pj-sec, .pj-media, .pj-conns, .pj-foot").forEach(function (n) { n.classList.add("rv"); rv.observe(n); });
      }

      return function () { if (io) io.disconnect(); if (cleanup) cleanup(); };
    }
  };
})();
