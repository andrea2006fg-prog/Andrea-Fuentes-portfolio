/* Rutas con hash: permiten volver atrás con el navegador y compartir
   un enlace directo a cualquier área o proyecto.
     #/            → intro
     #/ruta        → mapa principal
     #/area/<id>   → área
     #/proyecto/<id>[/<apartado>]
     #/perfil  ·  #/contacto                                       */
(function () {
  var stage = document.getElementById("stage");
  var current = null; // { name, params, el, destroy }
  var u = SR.u;

  function parse(hash) {
    var parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return { name: "intro", params: {} };
    switch (parts[0]) {
      case "ruta": return { name: "map", params: {} };
      case "area": return u.area(parts[1]) ? { name: "area", params: { id: parts[1] } } : { name: "map", params: {} };
      case "proyecto": return u.project(parts[1]) ? { name: "project", params: { id: parts[1], section: parts[2] } } : { name: "map", params: {} };
      case "perfil": return { name: "profile", params: {} };
      case "contacto": return { name: "contact", params: {} };
      default: return { name: "map", params: {} };
    }
  }

  function key(r) { return r.name + ":" + (r.params.id || ""); }

  function crumbsFor(r) {
    var map = { label: "Ruta", href: "#/ruta" };
    if (r.name === "map") return [{ label: "Ruta" }];
    if (r.name === "area") { var a = u.area(r.params.id); return [map, { label: a.n + " · " + a.name }]; }
    if (r.name === "project") {
      var p = u.project(r.params.id), pa = u.area(p.area);
      return [map, { label: pa.n + " · " + pa.short, href: "#/area/" + pa.id }, { label: p.title }];
    }
    if (r.name === "profile") return [map, { label: "Perfil" }];
    if (r.name === "contact") return [map, { label: "¿Seguimos?" }];
    return [];
  }

  function transitionFor(prev, next) {
    if (!prev) return "none";
    if (prev.name === "intro") return "none"; // la intro hace su propia salida
    if (next.name === "area" && !(prev.name === "project" && u.project(prev.params.id).area === next.params.id)) {
      var a = u.area(next.params.id);
      return { tab: "Salida " + a.n, title: a.name, sub: a.place };
    }
    if (next.name === "contact" && prev.name !== "contact") return { tab: "¿Seguimos?", title: "Nueva York, quizá.", sub: "Hablemos" };
    if (next.name === "profile" && prev.name !== "profile") return { tab: "Parada", title: "Quién conduce", sub: "Perfil" };
    return "fade";
  }

  function mount(r) {
    var view = SR.views[r.name];
    var el = u.el("section", "scene scene--" + r.name);
    el.setAttribute("data-scene", r.name);
    stage.appendChild(el);
    var destroy = view.mount(el, r.params) || function () {};
    var old = current;
    current = { name: r.name, params: r.params, el: el, destroy: destroy };
    if (old) { try { old.destroy(); } catch (e) { console.error(e); } old.el.remove(); }

    // HUD
    var inIntro = r.name === "intro";
    document.body.classList.toggle("is-scrolling-scene", r.name === "project" || r.name === "profile" || r.name === "contact" || el.classList.contains("scene--scroll") && el.scrollHeight > el.clientHeight + 40);
    SR.hud.show(!inIntro);
    SR.hud.closeDrawer();
    SR.hud.setCrumbs(crumbsFor(r));
    SR.hud.setActive(r.name === "profile" ? "perfil" : r.name === "contact" ? "contacto" : r.name === "map" ? "mapa" : "");
    var activeArea = r.name === "area" ? r.params.id : r.name === "project" ? u.project(r.params.id).area : "";
    SR.hud.renderExits(activeArea);

    document.title = titleFor(r);
    afterVisit(r);
  }

  function titleFor(r) {
    var base = "Elige el destino. Rompe la ruta.";
    if (r.name === "area") return u.area(r.params.id).name + " — " + base;
    if (r.name === "project") return u.project(r.params.id).title + " — " + base;
    if (r.name === "profile") return "Perfil — " + base;
    if (r.name === "contact") return "Hablemos — " + base;
    return base + " — Portfolio";
  }

  /* Progreso: marchas y proyectos descubiertos */
  function afterVisit(r) {
    if (r.name === "area" || r.name === "project") {
      var areaId = r.name === "area" ? r.params.id : u.project(r.params.id).area;
      if (r.name === "project") SR.state.seeProject(r.params.id);
      if (SR.state.visitArea(areaId)) {
        var g = SR.state.gear();
        setTimeout(function () {
          SR.hud.updateGear(true);
          SR.audio.shift();
          if (SR.state.complete() && !SR.state.data.unlockedShown) {
            SR.state.data.unlockedShown = true; SR.state.save();
            SR.audio.chime(7);
            SR.toast("<strong>5ª marcha.</strong> " + u.esc(SR.copy.gearUnlocked), 7000);
          } else {
            SR.toast("<strong>" + SR.state.gearLabel(g) + " marcha.</strong> " + (g === 1 ? "La ruta ha empezado. " : "") + u.esc(SR.copy.gearRule), 3600);
          }
        }, 650);
      }
    }
    if (r.name === "contact" && SR.state.seeFinal()) {
      setTimeout(function () {
        SR.hud.updateGear(true); SR.audio.shift(); SR.audio.chime(12);
        SR.toast("<strong>6ª marcha.</strong> El siguiente nivel siempre está un poco más allá del mapa.", 6000);
      }, 900);
    }
  }

  function handle() {
    var next = parse(location.hash);
    if (current && key(current) === key(next)) {
      // mismo destino: solo cambia el apartado dentro del proyecto
      if (next.name === "project" && current.el.__goSection) current.el.__goSection(next.params.section);
      return;
    }
    var t = transitionFor(current, next);
    if (t === "none") mount(next);
    else if (t === "fade") SR.transition.fade(function () { mount(next); });
    else SR.transition.road(t, function () { mount(next); });
  }

  /* Escape: subir un nivel */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !current || document.querySelector(".lightbox")) return;
    if (current.name === "project") location.hash = "#/area/" + u.project(current.params.id).area;
    else if (current.name === "area" || current.name === "profile" || current.name === "contact") location.hash = "#/ruta";
  });

  SR.router = {
    start: function () { window.addEventListener("hashchange", handle); handle(); },
    go: function (h) { if (location.hash === h) handle(); else location.hash = h; },
    current: function () { return current; }
  };
})();
