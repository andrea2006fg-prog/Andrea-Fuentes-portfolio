/* Estado de la visita: se guarda en el navegador para que, al volver,
   la ruta siga donde la dejaste. */
(function () {
  var KEY = "scenic-route-v1";
  var listeners = [];
  var data = { areas: [], projects: [], visits: 0, sound: true, finalSeen: false, unlockedShown: false };

  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && typeof saved === "object") Object.assign(data, saved);
  } catch (e) { /* almacenamiento no disponible: seguimos sin persistencia */ }

  // En móvil el sonido empieza desactivado (se puede activar con el altavoz)
  var mobile = window.matchMedia && (window.matchMedia("(hover: none) and (pointer: coarse)").matches || window.matchMedia("(max-width: 820px)").matches);
  if (mobile && !data.soundChosen) data.sound = false;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    listeners.forEach(function (fn) { fn(data); });
  }

  var total = SR.areas.length;

  SR.state = {
    data: data,
    on: function (fn) { listeners.push(fn); },
    save: save,

    gear: function () {
      if (data.areas.length >= total && data.finalSeen) return 6;
      return data.areas.length;
    },
    gearLabel: function (g) {
      if (g == null) g = this.gear();
      return g === 0 ? "N" : g + "ª";
    },
    complete: function () { return data.areas.length >= total; },

    /* Devuelve true si la visita sube de marcha */
    visitArea: function (id) {
      if (data.areas.indexOf(id) !== -1) return false;
      data.areas.push(id); save(); return true;
    },
    seeProject: function (id) {
      if (data.projects.indexOf(id) !== -1) return false;
      data.projects.push(id); save(); return true;
    },
    seeFinal: function () {
      if (data.finalSeen || !this.complete()) return false;
      data.finalSeen = true; save(); return true;
    },
    hasArea: function (id) { return data.areas.indexOf(id) !== -1; },
    hasProject: function (id) { return data.projects.indexOf(id) !== -1; },
    countVisit: function () { data.visits += 1; save(); return data.visits; },
    setSound: function (on) { data.sound = !!on; data.soundChosen = true; save(); },
    reset: function () {
      data.areas = []; data.projects = []; data.finalSeen = false; data.unlockedShown = false; save();
    }
  };
})();
