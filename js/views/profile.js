/* PERFIL — "Quién conduce"
   Contraste deliberado con la noche del resto de la web: amanecer
   mediterráneo. Carné de conducir que se gira, dos carriles que se
   unen en una misma dirección y la ambición como manifiesto. */
(function () {
  SR.views = SR.views || {};
  var u = SR.u;

  SR.views.profile = {
    mount: function (el) {
      var pr = SR.profile, c = SR.config;
      el.classList.add("scene--scroll", "profile");
      var name = u.has(c.name) ? u.esc(c.name) : "";
      var initials = name ? name.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("") : "··";
      var groups = Object.keys(pr.interests);

      el.innerHTML =
        '<div class="pf-sky" aria-hidden="true"><span class="pf-sun"></span><span class="pf-sea"></span></div>' +
        '<div class="pf-wrap">' +
          '<a class="btn-back pf-back" href="#/ruta">' + u.icons.back + "Volver a la ruta</a>" +
          '<section class="pf-hero">' +
            '<div class="licence" tabindex="0" role="button" aria-label="Carné de conducir: pulsa para darle la vuelta" aria-pressed="false">' +
              '<div class="licence-inner">' +
                '<div class="licence-face licence-front">' +
                  '<div class="licence-head"><span>Permiso de conducción</span><span class="licence-eu">SR</span></div>' +
                  '<div class="licence-body">' +
                    '<div class="licence-photo">' + (c.photo ? '<img src="' + u.esc(c.photo) + '" alt="Retrato">' : '<span>' + u.esc(initials) + "</span>") + "</div>" +
                    '<dl class="licence-data">' +
                      "<div><dt>1.</dt><dd>" + (name || u.text(c.name, { inline: true })) + "</dd></div>" +
                      "<div><dt>9.</dt><dd>" + u.esc(pr.licence.category) + "</dd></div>" +
                    "</dl>" +
                  "</div>" +
                  '<div class="licence-foot"><span>Ruta: panorámica</span><span class="licence-sig">' + (name ? u.esc(name.split(" ")[0]) : "") + "</span></div>" +
                "</div>" +
                '<div class="licence-face licence-back">' +
                  '<p class="licence-back-title">Categorías habilitadas</p>' +
                  '<ul class="licence-cats">' + pr.skills.map(function (s, i) { return "<li><span>" + String.fromCharCode(65 + i) + "</span>" + u.esc(s) + "</li>"; }).join("") + "</ul>" +
                  '<p class="licence-back-note">Validez: en revisión constante. Siguiente nivel: en curso.</p>' +
                "</div>" +
              "</div>" +
              '<span class="licence-hint">Pulsa para girar</span>' +
            "</div>" +
            '<div class="pf-intro">' +
              '<p class="t-kicker">Quién conduce</p>' +
              '<h1 class="pf-title t-display">' + u.esc(pr.headline) + "</h1>" +
              '<div class="pf-summary">' + u.text(pr.summary) + "</div>" +
            "</div>" +
          "</section>" +

          '<section class="pf-lanes" aria-labelledby="pf-lanes-t">' +
            '<p class="t-kicker">Intereses</p>' +
            '<h2 id="pf-lanes-t" class="pf-h2 t-display">Dos carriles. <em>Una dirección.</em></h2>' +
            '<div class="lanes">' +
              groups.map(function (g, gi) {
                return '<div class="lane lane--' + gi + '"><p class="lane-name">' + u.esc(g) + '</p><ul class="lane-list">' +
                  pr.interests[g].map(function (x) { return "<li>" + u.esc(x) + "</li>"; }).join("") + "</ul></div>";
              }).join("") +
              '<svg class="lanes-merge" viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M10 0 C10 160 100 180 100 260 L100 400 M190 0 C190 160 100 180 100 260"/><path class="lanes-dash" d="M100 270 L100 400"/></svg>' +
              '<div class="lanes-dest"><span class="t-label">Dirección</span><p>Banca · Inversión · Consultoría</p></div>' +
            "</div>" +
          "</section>" +

          '<section class="pf-grid">' +
            block("Experiencia laboral", (SR.experience || []).map(function (x) {
              return '<div class="pf-item"><p class="pf-item-title">' + u.esc(x.company) + '</p><p class="pf-item-text">' + u.esc(x.text) + "</p></div>";
            }).join(""), true) +
            block("Formación", pr.education.map(function (e) {
              return '<div class="pf-item"><p class="pf-item-title">' + u.esc(e.title) + '</p><p class="pf-item-meta">' + u.text(e.place, { inline: true }) + (u.has(e.years) ? " · " + u.esc(e.years) : (SR.config.showPending ? " " + u.text(e.years, { inline: true }) : "")) + "</p></div>";
            }).join("")) +
            block("Competencias", '<ul class="pf-chips">' + pr.skills.map(function (s) { return "<li>" + u.esc(s) + "</li>"; }).join("") + "</ul>") +
            block("Herramientas y conocimientos técnicos", Object.keys(pr.tools).map(function (g) {
              return '<div class="pf-tools"><p class="pf-tools-g">' + u.esc(g) + '</p><ul class="pf-chips">' + pr.tools[g].map(function (t) { return "<li>" + u.esc(t) + "</li>"; }).join("") + "</ul></div>";
            }).join("")) +
            block("Idiomas", '<ul class="pf-langs">' + pr.languages.map(function (l) {
              return '<li><span>' + u.esc(l.name) + "</span><b>" + u.esc(l.level) + "</b></li>";
            }).join("") + "</ul>") +
            block("Formación complementaria", pr.extra.map(function (x) {
              return '<a class="pf-item pf-item--link" href="#/proyecto/' + x.project + '"><p class="pf-item-title">' + u.esc(x.title) + '</p><p class="pf-item-meta">' + u.esc(x.note) + " · ver en el área " + u.area("datos").n + " →</p></a>";
            }).join(""), true) +
            (pr.webDev ? block(pr.webDev.title, '<div class="pf-item-text pf-webdev">' + u.text(pr.webDev.text) + "</div>", true) : "") +
          "</section>" +

          '<section class="pf-manifesto" aria-label="Ambición">' +
            SR.copy.ambition.map(function (l, i) { return '<p class="pf-mline" style="--i:' + i + '">' + u.esc(l) + "</p>"; }).join("") +
          "</section>" +

          '<a class="pf-next" href="#/contacto"><span class="t-label">Siguiente</span><span class="pf-next-title">El próximo destino</span>' + u.icons.next + "</a>" +
        "</div>";

      function block(title, html, wide) {
        if (!html) return "";
        return '<div class="pf-block' + (wide ? " pf-block--wide" : "") + '"><h3 class="pf-block-title">' + u.esc(title) + "</h3>" + html + "</div>";
      }

      // carné: girar
      var lic = el.querySelector(".licence");
      function flip() {
        lic.classList.toggle("is-flipped");
        lic.setAttribute("aria-pressed", lic.classList.contains("is-flipped"));
        SR.audio.tick();
      }
      lic.addEventListener("click", flip);
      lic.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      // inclinación con el ratón
      lic.addEventListener("pointermove", function (e) {
        if (u.touch()) return;
        var r = lic.getBoundingClientRect();
        lic.style.setProperty("--tx", ((e.clientY - r.top) / r.height - 0.5) * -10 + "deg");
        lic.style.setProperty("--ty", ((e.clientX - r.left) / r.width - 0.5) * 14 + "deg");
      });
      lic.addEventListener("pointerleave", function () { lic.style.setProperty("--tx", "0deg"); lic.style.setProperty("--ty", "0deg"); });

      // apariciones
      var io = null;
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(function (en) {
          en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
        }, { root: el, threshold: 0.2 });
        el.querySelectorAll(".pf-lanes, .pf-block, .pf-manifesto").forEach(function (n) { io.observe(n); });
      } else el.querySelectorAll(".pf-lanes, .pf-block, .pf-manifesto").forEach(function (n) { n.classList.add("is-in"); });

      if (window.gsap && !u.reduced()) {
        gsap.from(lic, { rotationY: -70, y: 40, opacity: 0, duration: 1.3, ease: "power3.out", delay: 0.1, clearProps: "transform" });
        gsap.from(el.querySelectorAll(".pf-intro > *"), { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", delay: 0.25 });
      }
      // el horizonte (línea del mar) siempre por debajo del texto de cabecera
      var sky = el.querySelector(".pf-sky"), hero = el.querySelector(".pf-hero");
      function fitSky() {
        var bottom = hero.getBoundingClientRect().bottom - el.getBoundingClientRect().top + el.scrollTop;
        sky.style.height = Math.max(window.innerHeight * 1.2, (bottom + 56) / 0.67) + "px";
      }
      fitSky();
      window.addEventListener("resize", fitSky);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSky);
      setTimeout(fitSky, 1300); // tras la animación de entrada

      return function () { if (io) io.disconnect(); window.removeEventListener("resize", fitSky); };
    }
  };
})();
