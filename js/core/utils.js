/* Utilidades compartidas */
(function () {
  var reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isTBD(v) { return !!(v && typeof v === "object" && v.tbd); }
  function has(v) {
    if (v == null || v === "") return false;
    if (isTBD(v)) return false;
    if (Array.isArray(v)) return v.length > 0;
    return true;
  }

  /* Devuelve HTML para un valor de contenido.
     - texto normal → párrafos (separados por línea en blanco)
     - TBD → bloque "pendiente" (solo si showPending) */
  function text(v, opts) {
    opts = opts || {};
    if (isTBD(v)) {
      if (!SR.config.showPending) return "";
      return '<span class="tbd' + (opts.inline ? " tbd--inline" : "") + '">' + esc(v.hint) + "</span>";
    }
    if (!has(v)) return "";
    if (opts.inline) return esc(v);
    return String(v).split(/\n\s*\n/).map(function (p) {
      return "<p>" + esc(p.trim()).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  /* Texto plano (para atributos, títulos) */
  function plain(v, fallback) { return has(v) ? String(v) : (fallback || ""); }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* Pseudoaleatorio con semilla: la ciudad se dibuja igual en cada visita */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Bucle de animación que se pausa con la pestaña oculta */
  function loop(fn) {
    var id = 0, last = performance.now(), alive = true;
    function frame(now) {
      if (!alive) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!document.hidden) fn(dt, now / 1000);
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return function stop() { alive = false; cancelAnimationFrame(id); };
  }

  /* Ajusta un canvas a su tamaño CSS con densidad de píxeles limitada */
  function fitCanvas(canvas, maxDpr) {
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr || 2);
    var r = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h, dpr: dpr };
  }

  function onResize(fn) {
    var t = 0;
    function h() { clearTimeout(t); t = setTimeout(fn, 120); }
    window.addEventListener("resize", h);
    return function () { window.removeEventListener("resize", h); };
  }

  var icons = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m3.5 6.5 8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4m-4 4 4-4 4 4M5 13v6h14v-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v4h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };

  function copyText(str) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(str);
    return new Promise(function (res, rej) {
      var ta = document.createElement("textarea");
      ta.value = str; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); }
      ta.remove();
    });
  }

  /* Comparte un enlace: menú nativo si existe; si no, copia al portapapeles */
  function share(title, url) {
    if (navigator.share) {
      return navigator.share({ title: title, url: url }).catch(function () {});
    }
    return copyText(url).then(function () {
      SR.toast("Enlace copiado. <strong>Pásaselo a quien quieras.</strong>");
    }, function () { SR.toast(url); });
  }

  SR.u = {
    esc: esc, isTBD: isTBD, has: has, text: text, plain: plain, el: el,
    clamp: clamp, lerp: lerp, rng: rng, loop: loop, fitCanvas: fitCanvas, onResize: onResize,
    icons: icons, copyText: copyText, share: share,
    reduced: function () { return reducedMQ.matches; },
    touch: function () { return window.matchMedia("(hover: none)").matches; },
    area: function (id) { return SR.areas.find(function (a) { return a.id === id; }); },
    areaIndex: function (id) { return SR.areas.findIndex(function (a) { return a.id === id; }); },
    project: function (id) { return SR.projects[id]; },
    projectCount: function () { return Object.keys(SR.projects).length; }
  };
})();
