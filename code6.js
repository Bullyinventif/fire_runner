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
gdjs.EcranCode.GDTexteReglageObjects1= [];
gdjs.EcranCode.GDBoutonTailleObjects1= [];


gdjs.EcranCode.userFunc0xef5f58 = function GDJSInlineCode(runtimeScene) {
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

  // ---------- Taille de l'interface : automatique selon l'ecran, puis choix du joueur (garde sur l'appareil)
  // game.lampyreUI = zoom du calque UI ; lampyreUW, lampyreUH = largeur et hauteur a utiliser pour placer l'interface.
  const S = gdjs.evtTools.storage, NIVEAUX = [['Très petite', 0.65], ['Petite', 0.8], ['Normale', 1], ['Grande', 1.25], ['Très grande', 1.55]];
  if (game.lampyreTouch === undefined) game.lampyreTouch = gdjs.evtTools.common.isMobile();
  if (game.lampyreTaille === undefined) {
    game.lampyreTaille = 2;
    if (S.elementExistsInJSONFile('LampyreReglages', 'Taille')) { const v = new gdjs.Variable(); S.readNumberFromJSONFile('LampyreReglages', 'Taille', runtimeScene, v); const n = Math.round(v.getAsNumber()); if (n >= 0 && n < NIVEAUX.length) game.lampyreTaille = n; }
  }
  const regler = () => {
    const u = NIVEAUX[game.lampyreTaille][1], auto = Math.max(game.lampyreTouch ? 0.85 : 1, Math.min(0.52 / ech, 1.3));
    const ui = game.lampyreUI = Math.max(0.55, Math.min(auto * u, W / 664, H / 470));
    game.lampyreUW = W / ui; game.lampyreUH = H / ui;
    // Commandes tactiles en pixels du jeu : 82 et 66 vrais pixels en taille normale
    const m = Math.min(W, H), J = Math.max(100, Math.min(82 / ech, m * 0.2)) * u, B = Math.max(84, Math.min(66 / ech, m * 0.16)) * u;
    game.lampyreCmd = { J: Math.min(J, W * 0.36), B: Math.min(B, W * 0.3), bas: game.lampyreDebout ? Math.round(H * 0.07) : 34 };
  };
  regler();
  const ui = calque ? game.lampyreUI : 1;
  if (calque) { cam.setCameraZoom(ui); cam.setCameraY(H / ui / 2); }
  cam.setCameraX(W / ui / 2);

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
  const t = Math.round(Math.max(48, Math.min(46 / ech, 96)) / ui), bx = titre ? W - t - 24 : 24, by = titre ? 24 : 138;
  game.lampyreBasBouton = by + t;
  bouton.setWidth(t); bouton.setHeight(t); bouton.setOpacity(titre ? 255 : 190); bouton.hide(!visible);
  bouton.setPosition(bx + cam.getCameraX() - W / ui / 2, by + cam.getCameraY() - H / ui / 2);
  E.zone = visible ? [bx - 14, by - 14, bx + t + 14, by + t + 14].map((v) => v * ui) : null;

  // ---------- Ecran titre : fenetre de reglage, ouverte quand le joueur choisit de jouer (variable Lancer = zone choisie)
  // Barre de flamme et commandes tactiles y sont montrees a leur vraie taille.
  if (titre) {
    if (!runtimeScene.lampyreReglage) {
      const cree = (n, z) => { const o = runtimeScene.createObject(n); o.setLayer(calque); o.setZOrder(z); return o; };
      const G = runtimeScene.lampyreReglage = { fond: cree('EndPanel', 50), bord: cree('EndBorder', 51), barre: cree('BarFrame', 52), jauge: cree('BarFill', 53), coeur: cree('BarIcon', 54), titre: cree('TexteReglage', 56), moins: cree('BoutonTaille', 55), plus: cree('BoutonTaille', 55), tMoins: cree('TexteReglage', 56), tPlus: cree('TexteReglage', 56), nom: cree('TexteReglage', 56), fRetour: cree('EndBorder', 55), retour: cree('TexteReglage', 56), fOk: cree('EndBorder', 55), ok: cree('TexteReglage', 56), joy: cree('Joystick', 58), feu: cree('FireButton', 58), icone: cree('FireButtonIcon', 59) };
      G.titre.setText('Taille de l\'interface'); G.tMoins.setText('-'); G.tPlus.setText('+'); G.retour.setText('Retour'); G.ok.setText('C\'est parti !');
      G.fond.setColor('44;26;36'); G.fond.setOpacity(240); G.bord.setColor('255;184;72'); G.fRetour.setColor('176;140;150'); G.fOk.setColor('255;184;72');
      G.titre.setCharacterSize(40); G.retour.setCharacterSize(34); G.ok.setCharacterSize(34); G.jauge.setAnimationName('Orange');
    }
    if (runtimeScene.lampyreFermer) { runtimeScene.lampyreFermer = false; vars.get('Lancer').setString(''); }
    const G = runtimeScene.lampyreReglage, I = gdjs.evtTools.input, ouvert = vars.get('Lancer').getAsString() !== '';
    const PL = 660, PH = 470, cx = W / 2, haut = cam.getCameraY() - H / 2 + (game.lampyreDebout ? Math.round(H * 0.18) : 30), cy = haut + 275, yb = haut + 395, b = Math.round(Math.max(60, Math.min(44 / ech, 92))), ecart = 190;
    const son = () => gdjs.evtTools.sound.playSound(runtimeScene, 'click_001.ogg', false, 100, 1);
    const partir = () => { son(); gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, vars.get('Lancer').getAsString(), false); };
    const fermer = () => { son(); runtimeScene.lampyreFermer = true; }; // a l'image suivante, pour que le meme toucher ne rouvre pas
    const changer = (sens) => { const n = Math.max(0, Math.min(NIVEAUX.length - 1, game.lampyreTaille + sens)); if (n !== game.lampyreTaille) { game.lampyreTaille = n; S.writeNumberInJSONFile('LampyreReglages', 'Taille', n); regler(); son(); } };
    const touche = (...noms) => noms.some((k) => I.wasKeyJustPressed(runtimeScene, k));
    if (ouvert) { if (touche('Space', 'Return')) partir(); else if (touche('Escape')) fermer(); else if (touche('Left', 'Down')) changer(-1); else if (touche('Right', 'Up')) changer(1); }
    if (ouvert && I.hasAnyTouchOrMouseStarted(runtimeScene)) {
      const id = I.getStartedTouchOrMouseIdentifier(runtimeScene, 0), x = I.getTouchX(runtimeScene, id, calque, 0), y = I.getTouchY(runtimeScene, id, calque, 0);
      if (Math.abs(y - cy) < b * 0.65 && Math.abs(Math.abs(x - cx) - ecart) < b * 0.9) changer(x < cx ? -1 : 1);
      else if (Math.abs(y - yb) < 46 && Math.abs(x - (cx - 170)) < 115) fermer();
      else if (Math.abs(y - yb) < 46 && Math.abs(x - (cx + 125)) < 165) partir();
    }
    const milieu = (o, x, y) => o.setPosition(x - o.getWidth() / 2, y - o.getHeight() / 2);
    for (const [o, tx, x, bout] of [[G.moins, G.tMoins, cx - ecart, 0], [G.plus, G.tPlus, cx + ecart, NIVEAUX.length - 1]]) {
      const fini = game.lampyreTaille === bout; o.setWidth(b); o.setHeight(b); o.setOpacity(fini ? 70 : 220); tx.setOpacity(fini ? 70 : 255); tx.setCharacterSize(Math.round(b * 0.7)); o.setCenterPositionInScene(x, cy); milieu(tx, x, cy);
    }
    for (const o of [G.fond, G.bord]) { o.setWidth(PL); o.setHeight(PH); o.setPosition(cx - PL / 2, haut); }
    milieu(G.titre, cx, haut + 50);
    const z = game.lampyreUI, bx0 = cx - 192 * z, by0 = haut + 160 - 48 * z;
    G.barre.setWidth(384 * z); G.barre.setHeight(96 * z); G.barre.setPosition(bx0, by0);
    G.jauge.setWidth(270 * z); G.jauge.setHeight(12 * z); G.jauge.setPosition(bx0 + 90 * z, by0 + 30 * z);
    G.coeur.setWidth(40 * z); G.coeur.setHeight(40 * z); G.coeur.setPosition(bx0 + 25 * z, by0 + 20 * z);
    G.nom.setText(NIVEAUX[game.lampyreTaille][0]); G.nom.setCharacterSize(Math.round(Math.max(22, Math.min(30 * z, 42)))); milieu(G.nom, cx, cy);
    for (const [f, t, x, l] of [[G.fRetour, G.retour, cx - 170, 220], [G.fOk, G.ok, cx + 125, 310]]) { f.setWidth(l); f.setHeight(80); f.setPosition(x - l / 2, yb - 40); milieu(t, x, yb); }
    for (const k in G) G[k].hide(!ouvert);
    const { J, B, bas } = game.lampyreCmd, y0 = cam.getCameraY() + H / 2, montre = !!game.lampyreTouch;
    for (const [o, s] of [[G.joy, J], [G.feu, B], [G.icone, B * 1.28]]) { o.setWidth(s); o.setHeight(s); o.setOpacity(150); o.hide(!montre || !ouvert); }
    G.joy.setCenterPositionInScene(J / 2 + 48, y0 - J / 2 - bas);
    for (const o of [G.feu, G.icone]) o.setCenterPositionInScene(W - B / 2 - 48, y0 - B / 2 - bas);
  }
  // Plein ecran refuse (iPhone, ou page qui l'interdit) : on explique l'autre moyen
  if (E.aide) {
    const texte = /iPhone|iPad|iPod/.test(window.navigator.userAgent) ? 'Partager, puis « Sur l\'écran d\'accueil »' : 'Ouvre le jeu dans son propre onglet pour l\'agrandir';
    if (titre) { const o = runtimeScene.getObjects('Aide')[0]; if (o) { game.lampyreAide = texte; E.aide = false; } }
    else if (runtimeScene.lampyre) { runtimeScene.lampyre.dire(texte); E.aide = false; }
  }
};
gdjs.EcranCode.eventsList0 = function(runtimeScene) {

{


gdjs.EcranCode.userFunc0xef5f58(runtimeScene);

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
gdjs.EcranCode.GDTexteReglageObjects1.length = 0;
gdjs.EcranCode.GDBoutonTailleObjects1.length = 0;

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
gdjs.EcranCode.GDTexteReglageObjects1.length = 0;
gdjs.EcranCode.GDBoutonTailleObjects1.length = 0;


return;

}

gdjs['EcranCode'] = gdjs.EcranCode;
