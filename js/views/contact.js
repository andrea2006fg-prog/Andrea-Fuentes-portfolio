/* CIERRE — "El próximo destino"
   Una invitación, no un formulario: un sobre sobre la mesa, Nueva York
   tras la ventana. Correo y LinkedIn. */
(function () {
  SR.views = SR.views || {};
  var u = SR.u;

  SR.views.contact = {
    mount: function (el) {
      var c = SR.config, cp = SR.copy;
      el.classList.add("contact");
      var complete = SR.state.complete();
      var hasMail = u.has(c.email), hasIn = u.has(c.linkedin);

      var actions =
        (hasMail ? '<a class="inv-act" href="mailto:' + u.esc(c.email) + '">' + u.icons.mail + "<span><small>Correo</small>" + u.esc(c.email) + "</span></a>" +
          '<button class="inv-copy" type="button" aria-label="Copiar correo">' + u.icons.copy + "</button>" : u.text(c.email)) +
        (hasIn ? '<a class="inv-act inv-act--in" href="' + u.esc(c.linkedin) + '" target="_blank" rel="noopener">' + u.icons.linkedin + "<span><small>LinkedIn</small>Ver perfil</span></a>" : u.text(c.linkedin));

      el.innerHTML =
        '<canvas class="scene-bg ct-city" aria-hidden="true"></canvas>' +
        '<div class="ct-window" aria-hidden="true"><i></i><i></i><i></i></div>' +
        '<div class="ct-table" aria-hidden="true"></div>' +
        '<div class="ct-wrap">' +
          '<div class="envelope" data-open="false">' +
            '<div class="env-back" aria-hidden="true"></div>' +
            '<div class="invite" id="invite">' +
              '<p class="inv-kicker">Elige el destino · Rompe la ruta</p>' +
              '<h1 class="inv-title">' + u.esc(cp.closingTitle) + "</h1>" +
              '<p class="inv-sub">' + u.esc(cp.closingSub) + "</p>" +
              '<p class="inv-msg">' + u.esc(cp.closingMessage) + "</p>" +
              (complete ? '<p class="inv-unlocked">' + u.esc(cp.closingUnlocked) + "</p>" : "") +
              '<div class="inv-actions">' + actions + "</div>" +
              '<p class="inv-sign">' + (u.has(c.name) ? "— " + u.esc(c.name) : "") + "</p>" +
            "</div>" +
            '<div class="env-front" aria-hidden="true"></div>' +
            '<div class="env-flap" aria-hidden="true"></div>' +
            '<button class="env-seal" type="button" aria-controls="invite" aria-expanded="false"><span>Abrir</span></button>' +
          "</div>" +
          '<div class="ct-extra">' +
            '<button class="btn ct-share" type="button">' + u.icons.share + "Enseñárselo a alguien</button>" +
            '<a class="btn-back" href="#/ruta">' + u.icons.back + "Volver a la ruta</a>" +
            '<button class="ct-restart" type="button">Empezar la ruta de nuevo</button>' +
          "</div>" +
        "</div>";

      // ciudad tras la ventana
      var cv = el.querySelector(".ct-city"), f, L1, L2, L3, bk;
      function build() {
        f = u.fitCanvas(cv, 1.5);
        L1 = SR.city.layer({ w: Math.max(f.w, 900), h: f.h * 0.5, seed: 301, color: "#0c1834", minH: f.h * 0.06, maxH: f.h * 0.45, minW: 18, maxW: 60, lit: 0.08, spires: true, glass: true });
        L2 = SR.city.layer({ w: Math.max(f.w, 900), h: f.h * 0.4, seed: 302, color: "#081127", minH: f.h * 0.05, maxH: f.h * 0.36, minW: 24, maxW: 80, lit: 0.15, spires: true, glass: true, winW: 2, winH: 2.4 });
        L3 = SR.city.layer({ w: Math.max(f.w, 900), h: f.h * 0.22, seed: 303, color: "#050b1a", minH: f.h * 0.04, maxH: f.h * 0.2, minW: 40, maxW: 110, lit: 0.22, winW: 2.4, winH: 2.6 });
        bk = SR.city.bokehSet(20, 77, f.w, f.h * 0.7, ["255,210,150", "255,190,120", "190,210,255"]);
      }
      build();
      var stop = u.loop(function (dt, t) {
        var ctx = f.ctx;
        SR.city.sky(ctx, f.w, f.h, [[0, "#02040a"], [0.45, "#0a1530"], [0.72, "#1c2f57"], [0.8, "#3b3550"], [1, "#0a0d16"]]);
        var hz = f.h * 0.78;
        var halo = ctx.createRadialGradient(f.w * 0.5, hz, 0, f.w * 0.5, hz, f.w * 0.5);
        halo.addColorStop(0, "rgba(233,165,79,.22)"); halo.addColorStop(1, "rgba(233,165,79,0)");
        ctx.fillStyle = halo; ctx.fillRect(0, 0, f.w, f.h);
        SR.city.draw(ctx, L1, hz - L1.h, t * 1.2);
        SR.city.draw(ctx, L2, hz - L2.h + 6, t * 2);
        SR.city.draw(ctx, L3, hz - L3.h + 10, t * 3);
        SR.city.drawBokeh(ctx, bk, t);
      });
      var off = u.onResize(build);

      // sobre
      var env = el.querySelector(".envelope"), seal = el.querySelector(".env-seal");
      function open() {
        if (env.dataset.open === "true") return;
        env.dataset.open = "true";
        seal.setAttribute("aria-expanded", "true");
        SR.audio.chime(5, 0.6);
        if (window.gsap && !u.reduced()) {
          gsap.from(el.querySelectorAll(".invite > *"), { y: 16, opacity: 0, stagger: 0.07, duration: 0.7, ease: "power3.out", delay: 0.75 });
        }
        setTimeout(function () { var a = el.querySelector(".inv-act"); if (a) a.focus({ preventScroll: true }); }, 1400);
      }
      seal.addEventListener("click", open);
      el.querySelector(".env-front").addEventListener("click", open);
      if (u.reduced()) open();

      var copyBtn = el.querySelector(".inv-copy");
      if (copyBtn) copyBtn.addEventListener("click", function () {
        u.copyText(String(c.email)).then(function () { SR.toast("Correo copiado. <strong>Te espero.</strong>"); });
      });
      el.querySelector(".ct-share").addEventListener("click", function () {
        u.share("Elige el destino. Rompe la ruta.", location.href.split("#")[0]);
      });
      el.querySelector(".ct-restart").addEventListener("click", function () {
        SR.state.reset(); SR.hud.updateGear(true);
        location.hash = "#/";
      });

      if (window.gsap && !u.reduced()) {
        gsap.from(env, { y: 80, rotation: -4, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.2 });
        gsap.from(el.querySelectorAll(".ct-extra > *"), { opacity: 0, y: 10, stagger: 0.08, delay: 0.8, duration: 0.6 });
      }
      return function () { stop(); off(); };
    }
  };
})();
