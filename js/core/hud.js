/* HUD: marca, migas, perfil/contacto, sonido, caja de cambios,
   accesos directos a las áreas y menú móvil. */
(function () {
  var hud = document.getElementById("hud");
  var dash = document.getElementById("dash");
  var crumbs = document.getElementById("hud-crumbs");
  var exits = document.getElementById("dash-exits");
  var gearValue = document.getElementById("gear-value");
  var knob = document.getElementById("gear-knob");
  var odo = document.getElementById("odo-value");
  var soundBtn = document.getElementById("sound-toggle");
  var menuBtn = document.getElementById("menu-toggle");
  var drawer = document.getElementById("drawer");
  var drawerInner = document.getElementById("drawer-inner");
  var gearBtn = document.getElementById("gearbox");
  var toastEl = document.getElementById("toast");
  var toastTimer = 0;
  var u = SR.u;

  /* Posiciones de la palanca en la rejilla en H */
  var POS = { 0: [32, 32], 1: [14, 14], 2: [14, 50], 3: [32, 14], 4: [32, 50], 5: [50, 14], 6: [50, 50] };

  // marca el hueco de la 6ª (el siguiente nivel) como línea discontinua
  (function () {
    var svg = gearBtn.querySelector("svg");
    var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", "M50 32v18"); p.setAttribute("class", "gearbox-sixth");
    svg.insertBefore(p, knob);
    gearBtn.querySelector(".gearbox-gate path").setAttribute("d", "M14 14v36M32 14v36M50 14v18M14 32h36");
  })();

  function toast(html, ms) {
    toastEl.innerHTML = html;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, ms || 4200);
  }
  SR.toast = toast;

  function updateMeta() {
    gearBtn.classList.toggle("is-complete", SR.state.complete());
    var n = SR.state.data.projects.length, total = u.projectCount();
    odo.textContent = String(n).padStart(2, "0") + "/" + total;
    var oa = document.getElementById("odo-areas");
    if (oa) oa.textContent = SR.state.data.areas.length + "/" + SR.areas.length;
    renderExits();
  }

  function updateGear(animate) {
    var g = SR.state.gear();
    gearValue.textContent = SR.state.gearLabel(g);
    var p = POS[g];
    if (animate && window.gsap && !u.reduced()) {
      // pasa por punto muerto, como un cambio real
      gsap.timeline()
        .to(knob, { attr: { cx: knob.getAttribute("cx"), cy: 32 }, duration: 0.12, ease: "power2.in" })
        .to(knob, { attr: { cx: p[0] }, duration: 0.12, ease: "power1.inOut" })
        .to(knob, { attr: { cy: p[1] }, duration: 0.2, ease: "back.out(2)" });
      gearBtn.classList.remove("is-shift"); void gearBtn.offsetWidth; gearBtn.classList.add("is-shift");
    } else {
      knob.setAttribute("cx", p[0]); knob.setAttribute("cy", p[1]);
    }
    updateMeta();
  }

  function renderExits(activeArea) {
    if (activeArea !== undefined) exits.dataset.active = activeArea || "";
    var act = exits.dataset.active;
    exits.innerHTML = SR.areas.map(function (a) {
      var cls = "exit-btn" + (SR.state.hasArea(a.id) ? " is-visited" : "") + (act === a.id ? " is-active" : "");
      return '<a class="' + cls + '" href="#/area/' + a.id + '" aria-label="Área ' + a.n + ': ' + u.esc(a.name) + '">' +
        '<span class="exit-btn-n">' + a.n + '</span><span class="exit-btn-name">' + u.esc(a.short) + "</span></a>";
    }).join("");
  }

  function setCrumbs(list) {
    crumbs.innerHTML = (list || []).map(function (c, i) {
      var last = i === list.length - 1;
      return (i ? '<span class="crumb-sep" aria-hidden="true">/</span>' : "") +
        (c.href && !last ? '<a href="' + c.href + '">' + u.esc(c.label) + "</a>" : '<span aria-current="' + (last ? "page" : "false") + '">' + u.esc(c.label) + "</span>");
    }).join("");
  }

  function setActive(route) {
    hud.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("is-active", a.dataset.nav === route);
    });
  }

  function show(v) {
    hud.hidden = !v; dash.hidden = !v;
    if (v && window.gsap && !u.reduced() && !hud.dataset.shown) {
      hud.dataset.shown = "1";
      gsap.from(hud, { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" });
      gsap.from(dash, { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.1 });
    }
  }

  /* Sonido */
  function syncSound() {
    var on = SR.state.data.sound;
    soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    soundBtn.setAttribute("aria-label", on ? "Silenciar sonido" : "Activar sonido");
    soundBtn.classList.toggle("is-muted", !on);
  }
  soundBtn.addEventListener("click", function () {
    SR.audio.setEnabled(!SR.state.data.sound); syncSound();
  });
  syncSound();

  /* Panel de la caja de cambios */
  gearBtn.addEventListener("click", function () {
    var done = SR.state.data.areas.length;
    var lines = SR.areas.map(function (a) {
      return (SR.state.hasArea(a.id) ? "●" : "○") + " " + a.n + " " + u.esc(a.short);
    }).join(" &nbsp; ");
    var msg = SR.state.complete()
      ? "<strong>Cinco de cinco.</strong> La 6ª marcha te espera en el próximo destino."
      : "<strong>" + u.esc(SR.copy.gearRule) + "</strong> Llevas " + done + " de 5 áreas.";
    toast(msg + '<br><span style="opacity:.7;font-size:12px">' + lines + "</span>", 5200);
  });

  /* Menú móvil */
  function buildDrawer() {
    drawerInner.innerHTML =
      '<p class="t-label">Áreas</p>' +
      SR.areas.map(function (a) {
        return '<a class="drawer-link" href="#/area/' + a.id + '"><span class="drawer-n">' + a.n + "</span>" + u.esc(a.name) + "</a>";
      }).join("") +
      '<div class="drawer-sep"></div>' +
      '<a class="drawer-link" href="#/ruta"><span class="drawer-n">↺</span>Mapa de la ruta</a>' +
      '<a class="drawer-link" href="#/perfil"><span class="drawer-n">ID</span>Perfil</a>' +
      '<a class="drawer-link" href="#/contacto"><span class="drawer-n">→</span>Contacto</a>';
  }
  function setDrawer(open) {
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("drawer-open", open);
  }
  menuBtn.addEventListener("click", function () { setDrawer(drawer.hidden); });
  drawer.addEventListener("click", function (e) { if (e.target === drawer || e.target.closest("a")) setDrawer(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !drawer.hidden) setDrawer(false); });
  buildDrawer();

  /* Tic al pasar por enlaces del HUD */
  [hud, dash].forEach(function (n) {
    n.addEventListener("pointerenter", function (e) {
      if (e.target.closest && e.target.closest("a,button")) SR.audio.tick();
    }, true);
  });

  SR.state.on(updateMeta);
  updateGear(false);

  SR.hud = { show: show, setCrumbs: setCrumbs, updateGear: updateGear, renderExits: renderExits, setActive: setActive, closeDrawer: function () { setDrawer(false); } };
})();
