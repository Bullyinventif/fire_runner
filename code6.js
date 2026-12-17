gdjs.EcranCode = {};
gdjs.EcranCode.localVariables = [];
gdjs.EcranCode.idToCallbackMap = new Map();
gdjs.EcranCode.GDShardObjects1= [];
gdjs.EcranCode.GDPlayerLightObjects1= [];
gdjs.EcranCode.GDPlayerObjects1= [];
gdjs.EcranCode.GDBrasierObjects1= [];
gdjs.EcranCode.GDTorchObjects1= [];
gdjs.EcranCode.GDCoinObjects1= [];
gdjs.EcranCode.GDBatObjects1= [];
gdjs.EcranCode.GDGhostObjects1= [];
gdjs.EcranCode.GDSpiderObjects1= [];
gdjs.EcranCode.GDExitDoorObjects1= [];
gdjs.EcranCode.GDSpotLightObjects1= [];
gdjs.EcranCode.GDBrasierTextObjects1= [];
gdjs.EcranCode.GDCoinTextObjects1= [];
gdjs.EcranCode.GDMessageTextObjects1= [];
gdjs.EcranCode.GDEndTitleObjects1= [];
gdjs.EcranCode.GDEndTextObjects1= [];
gdjs.EcranCode.GDFondObjects1= [];
gdjs.EcranCode.GDJoystickObjects1= [];
gdjs.EcranCode.GDEndPanelObjects1= [];
gdjs.EcranCode.GDEndBorderObjects1= [];
gdjs.EcranCode.GDBarFrameObjects1= [];
gdjs.EcranCode.GDBarFillObjects1= [];
gdjs.EcranCode.GDBarIconObjects1= [];
gdjs.EcranCode.GDIconBrasierObjects1= [];
gdjs.EcranCode.GDIconCoinObjects1= [];
gdjs.EcranCode.GDEndStarObjects1= [];
gdjs.EcranCode.GDMiniTileObjects1= [];
gdjs.EcranCode.GDMiniBrasierObjects1= [];
gdjs.EcranCode.GDMiniDoorObjects1= [];
gdjs.EcranCode.GDMiniPlayerObjects1= [];
gdjs.EcranCode.GDFireRingObjects1= [];
gdjs.EcranCode.GDFireButtonObjects1= [];
gdjs.EcranCode.GDFireButtonIconObjects1= [];
gdjs.EcranCode.GDPassageObjects1= [];
gdjs.EcranCode.GDStatueObjects1= [];
gdjs.EcranCode.GDDalleObjects1= [];
gdjs.EcranCode.GDVaseObjects1= [];
gdjs.EcranCode.GDColonneObjects1= [];
gdjs.EcranCode.GDSlimeObjects1= [];
gdjs.EcranCode.GDRatObjects1= [];
gdjs.EcranCode.GDBassinObjects1= [];
gdjs.EcranCode.GDBassinVideObjects1= [];
gdjs.EcranCode.GDRefletObjects1= [];
gdjs.EcranCode.GDTonneauObjects1= [];
gdjs.EcranCode.GDBarricadeObjects1= [];
gdjs.EcranCode.GDGrilleObjects1= [];
gdjs.EcranCode.GDPorteCleObjects1= [];
gdjs.EcranCode.GDCoffreObjects1= [];
gdjs.EcranCode.GDWagonnetObjects1= [];
gdjs.EcranCode.GDBossObjects1= [];
gdjs.EcranCode.GDIconCleObjects1= [];
gdjs.EcranCode.GDDiablotinObjects1= [];
gdjs.EcranCode.GDBouleObjects1= [];
gdjs.EcranCode.GDExplosionObjects1= [];
gdjs.EcranCode.GDFumeeObjects1= [];
gdjs.EcranCode.GDGuideFlecheObjects1= [];
gdjs.EcranCode.GDGuideIconeObjects1= [];
gdjs.EcranCode.GDBoutonEcranObjects1= [];


gdjs.EcranCode.userFunc0x97f128 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const game = runtimeScene.getGame(), R = gdjs.RuntimeGameRenderer;
  // ---------- Taille du jeu selon l'ecran
  const [iw, ih] = game.lampyreFenetre || [R.getWindowInnerWidth(), R.getWindowInnerHeight()];
  if (iw > 0 && ih > 0) {
    const debout = iw < ih * 1.12, W = debout ? 800 : Math.round(720 * iw / ih), H = debout ? Math.round(800 * ih / iw) : 720;
    game.lampyreDebout = debout; game.lampyreEchelle = iw / W;
    if (game.getGameResolutionWidth() !== W || game.getGameResolutionHeight() !== H) {
      game.setGameResolutionResizeMode(''); game.setGameResolutionSize(W, H);
    }
    if (runtimeScene.getViewportWidth() !== W || runtimeScene.getViewportHeight() !== H) runtimeScene.onGameResolutionResized();
  }
  const W = game.getGameResolutionWidth(), H = game.getGameResolutionHeight(), ech = game.lampyreEchelle || 1;
  const calque = runtimeScene.hasLayer('UI') ? 'UI' : '', cam = runtimeScene.getLayer(calque);
  cam.setCameraX(W / 2); if (calque) cam.setCameraY(H / 2);

  // ---------- Bouton agrandir. Le navigateur n'accepte le plein ecran que dans un vrai toucher : on ecoute donc la page.
  if (!game.lampyreEcran) {
    const E = game.lampyreEcran = { zone: null, dedans: false, dernier: 0, aide: false };
    const doc = document, plein = () => doc.fullscreenElement || doc.webkitFullscreenElement;
    E.basculer = () => {
      if (plein()) { (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc); return; }
      const page = doc.documentElement, f = page.requestFullscreen || page.webkitRequestFullscreen;
      if (!f) { E.aide = true; return; }
      try {
        Promise.resolve(f.call(page, { navigationUI: 'hide' })).then(() => { const o = window.screen && window.screen.orientation; if (o && o.lock && game.lampyreTouch) return o.lock('landscape').catch(() => {}); }).catch(() => { E.aide = true; });
      } catch (e) { E.aide = true; }
    };
    const dans = (e) => {
      const t = e.changedTouches ? e.changedTouches[0] : e, c = game.getRenderer().getCanvas(); if (!t || !c || !E.zone) return false;
      const b = c.getBoundingClientRect(), x = (t.clientX - b.left) / b.width * game.getGameResolutionWidth(), y = (t.clientY - b.top) / b.height * game.getGameResolutionHeight(), z = E.zone;
      return x > z[0] && y > z[1] && x < z[2] && y < z[3];
    };
    const debut = (e) => { E.dedans = dans(e); if (E.dedans) E.touche = Date.now(); };
    const fin = (e) => { const ok = E.dedans && dans(e); E.dedans = false; if (ok && Date.now() - E.dernier > 500) { E.dernier = Date.now(); E.basculer(); } };
    for (const n of ['touchstart', 'mousedown']) doc.addEventListener(n, debut, true);
    for (const n of ['touchend', 'mouseup']) doc.addEventListener(n, fin, true);
  }
  const E = game.lampyreEcran, titre = runtimeScene.getName() === 'Titre', vars = runtimeScene.getVariables();
  if (titre) vars.get('SurBouton').setBoolean(Date.now() - (E.touche || 0) < 400);
  let bouton = runtimeScene.getObjects('BoutonEcran')[0];
  if (!bouton) { bouton = runtimeScene.createObject('BoutonEcran'); bouton.setLayer(calque); bouton.setZOrder(62); }
  const installe = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  const visible = !installe && (titre || (game.lampyreTouch && vars.get('State').getAsString() === 'play'));
  const t = Math.round(Math.max(48, Math.min(46 / ech, 96))), bx = titre ? W - t - 24 : 24, by = titre ? 24 : 138;
  bouton.setWidth(t); bouton.setHeight(t); bouton.setOpacity(titre ? 255 : 190); bouton.hide(!visible);
  bouton.setPosition(bx + cam.getCameraX() - W / 2, by + cam.getCameraY() - H / 2);
  E.zone = visible ? [bx - 14, by - 14, bx + t + 14, by + t + 14] : null;
  // Plein ecran refuse (iPhone, ou page qui l'interdit) : on explique l'autre moyen
  if (E.aide) {
    const texte = /iPhone|iPad|iPod/.test(window.navigator.userAgent) ? 'Partager, puis « Sur l\'écran d\'accueil »' : 'Ouvre le jeu dans son propre onglet pour l\'agrandir';
    if (titre) { const o = runtimeScene.getObjects('Aide')[0]; if (o) { game.lampyreAide = texte; E.aide = false; } }
    else if (runtimeScene.lampyre) { runtimeScene.lampyre.dire(texte); E.aide = false; }
  }
};
gdjs.EcranCode.eventsList0 = function(runtimeScene) {

{


gdjs.EcranCode.userFunc0x97f128(runtimeScene);

}


};

gdjs.EcranCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EcranCode.GDShardObjects1.length = 0;
gdjs.EcranCode.GDPlayerLightObjects1.length = 0;
gdjs.EcranCode.GDPlayerObjects1.length = 0;
gdjs.EcranCode.GDBrasierObjects1.length = 0;
gdjs.EcranCode.GDTorchObjects1.length = 0;
gdjs.EcranCode.GDCoinObjects1.length = 0;
gdjs.EcranCode.GDBatObjects1.length = 0;
gdjs.EcranCode.GDGhostObjects1.length = 0;
gdjs.EcranCode.GDSpiderObjects1.length = 0;
gdjs.EcranCode.GDExitDoorObjects1.length = 0;
gdjs.EcranCode.GDSpotLightObjects1.length = 0;
gdjs.EcranCode.GDBrasierTextObjects1.length = 0;
gdjs.EcranCode.GDCoinTextObjects1.length = 0;
gdjs.EcranCode.GDMessageTextObjects1.length = 0;
gdjs.EcranCode.GDEndTitleObjects1.length = 0;
gdjs.EcranCode.GDEndTextObjects1.length = 0;
gdjs.EcranCode.GDFondObjects1.length = 0;
gdjs.EcranCode.GDJoystickObjects1.length = 0;
gdjs.EcranCode.GDEndPanelObjects1.length = 0;
gdjs.EcranCode.GDEndBorderObjects1.length = 0;
gdjs.EcranCode.GDBarFrameObjects1.length = 0;
gdjs.EcranCode.GDBarFillObjects1.length = 0;
gdjs.EcranCode.GDBarIconObjects1.length = 0;
gdjs.EcranCode.GDIconBrasierObjects1.length = 0;
gdjs.EcranCode.GDIconCoinObjects1.length = 0;
gdjs.EcranCode.GDEndStarObjects1.length = 0;
gdjs.EcranCode.GDMiniTileObjects1.length = 0;
gdjs.EcranCode.GDMiniBrasierObjects1.length = 0;
gdjs.EcranCode.GDMiniDoorObjects1.length = 0;
gdjs.EcranCode.GDMiniPlayerObjects1.length = 0;
gdjs.EcranCode.GDFireRingObjects1.length = 0;
gdjs.EcranCode.GDFireButtonObjects1.length = 0;
gdjs.EcranCode.GDFireButtonIconObjects1.length = 0;
gdjs.EcranCode.GDPassageObjects1.length = 0;
gdjs.EcranCode.GDStatueObjects1.length = 0;
gdjs.EcranCode.GDDalleObjects1.length = 0;
gdjs.EcranCode.GDVaseObjects1.length = 0;
gdjs.EcranCode.GDColonneObjects1.length = 0;
gdjs.EcranCode.GDSlimeObjects1.length = 0;
gdjs.EcranCode.GDRatObjects1.length = 0;
gdjs.EcranCode.GDBassinObjects1.length = 0;
gdjs.EcranCode.GDBassinVideObjects1.length = 0;
gdjs.EcranCode.GDRefletObjects1.length = 0;
gdjs.EcranCode.GDTonneauObjects1.length = 0;
gdjs.EcranCode.GDBarricadeObjects1.length = 0;
gdjs.EcranCode.GDGrilleObjects1.length = 0;
gdjs.EcranCode.GDPorteCleObjects1.length = 0;
gdjs.EcranCode.GDCoffreObjects1.length = 0;
gdjs.EcranCode.GDWagonnetObjects1.length = 0;
gdjs.EcranCode.GDBossObjects1.length = 0;
gdjs.EcranCode.GDIconCleObjects1.length = 0;
gdjs.EcranCode.GDDiablotinObjects1.length = 0;
gdjs.EcranCode.GDBouleObjects1.length = 0;
gdjs.EcranCode.GDExplosionObjects1.length = 0;
gdjs.EcranCode.GDFumeeObjects1.length = 0;
gdjs.EcranCode.GDGuideFlecheObjects1.length = 0;
gdjs.EcranCode.GDGuideIconeObjects1.length = 0;
gdjs.EcranCode.GDBoutonEcranObjects1.length = 0;

gdjs.EcranCode.eventsList0(runtimeScene);
gdjs.EcranCode.GDShardObjects1.length = 0;
gdjs.EcranCode.GDPlayerLightObjects1.length = 0;
gdjs.EcranCode.GDPlayerObjects1.length = 0;
gdjs.EcranCode.GDBrasierObjects1.length = 0;
gdjs.EcranCode.GDTorchObjects1.length = 0;
gdjs.EcranCode.GDCoinObjects1.length = 0;
gdjs.EcranCode.GDBatObjects1.length = 0;
gdjs.EcranCode.GDGhostObjects1.length = 0;
gdjs.EcranCode.GDSpiderObjects1.length = 0;
gdjs.EcranCode.GDExitDoorObjects1.length = 0;
gdjs.EcranCode.GDSpotLightObjects1.length = 0;
gdjs.EcranCode.GDBrasierTextObjects1.length = 0;
gdjs.EcranCode.GDCoinTextObjects1.length = 0;
gdjs.EcranCode.GDMessageTextObjects1.length = 0;
gdjs.EcranCode.GDEndTitleObjects1.length = 0;
gdjs.EcranCode.GDEndTextObjects1.length = 0;
gdjs.EcranCode.GDFondObjects1.length = 0;
gdjs.EcranCode.GDJoystickObjects1.length = 0;
gdjs.EcranCode.GDEndPanelObjects1.length = 0;
gdjs.EcranCode.GDEndBorderObjects1.length = 0;
gdjs.EcranCode.GDBarFrameObjects1.length = 0;
gdjs.EcranCode.GDBarFillObjects1.length = 0;
gdjs.EcranCode.GDBarIconObjects1.length = 0;
gdjs.EcranCode.GDIconBrasierObjects1.length = 0;
gdjs.EcranCode.GDIconCoinObjects1.length = 0;
gdjs.EcranCode.GDEndStarObjects1.length = 0;
gdjs.EcranCode.GDMiniTileObjects1.length = 0;
gdjs.EcranCode.GDMiniBrasierObjects1.length = 0;
gdjs.EcranCode.GDMiniDoorObjects1.length = 0;
gdjs.EcranCode.GDMiniPlayerObjects1.length = 0;
gdjs.EcranCode.GDFireRingObjects1.length = 0;
gdjs.EcranCode.GDFireButtonObjects1.length = 0;
gdjs.EcranCode.GDFireButtonIconObjects1.length = 0;
gdjs.EcranCode.GDPassageObjects1.length = 0;
gdjs.EcranCode.GDStatueObjects1.length = 0;
gdjs.EcranCode.GDDalleObjects1.length = 0;
gdjs.EcranCode.GDVaseObjects1.length = 0;
gdjs.EcranCode.GDColonneObjects1.length = 0;
gdjs.EcranCode.GDSlimeObjects1.length = 0;
gdjs.EcranCode.GDRatObjects1.length = 0;
gdjs.EcranCode.GDBassinObjects1.length = 0;
gdjs.EcranCode.GDBassinVideObjects1.length = 0;
gdjs.EcranCode.GDRefletObjects1.length = 0;
gdjs.EcranCode.GDTonneauObjects1.length = 0;
gdjs.EcranCode.GDBarricadeObjects1.length = 0;
gdjs.EcranCode.GDGrilleObjects1.length = 0;
gdjs.EcranCode.GDPorteCleObjects1.length = 0;
gdjs.EcranCode.GDCoffreObjects1.length = 0;
gdjs.EcranCode.GDWagonnetObjects1.length = 0;
gdjs.EcranCode.GDBossObjects1.length = 0;
gdjs.EcranCode.GDIconCleObjects1.length = 0;
gdjs.EcranCode.GDDiablotinObjects1.length = 0;
gdjs.EcranCode.GDBouleObjects1.length = 0;
gdjs.EcranCode.GDExplosionObjects1.length = 0;
gdjs.EcranCode.GDFumeeObjects1.length = 0;
gdjs.EcranCode.GDGuideFlecheObjects1.length = 0;
gdjs.EcranCode.GDGuideIconeObjects1.length = 0;
gdjs.EcranCode.GDBoutonEcranObjects1.length = 0;


return;

}

gdjs['EcranCode'] = gdjs.EcranCode;
