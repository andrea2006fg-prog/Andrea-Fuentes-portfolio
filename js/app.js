/* Arranque */
(function () {
  // desbloquea (y reanuda si el navegador lo suspendió) el audio con cada interacción
  function unlock() { if (SR.state.data.sound) SR.audio.unlock(); }
  ["pointerdown", "keydown", "touchend"].forEach(function (ev) { window.addEventListener(ev, unlock, { passive: true }); });

  SR.router.start();
})();
