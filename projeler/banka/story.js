// Temel ile Dursun banka soyuyor — cizgi-short hikâyesi (Türkçe fıkra)
// Çekimler kelime sırasına bağlı (E.W): ses değişse de zamanlama kendiliğinden oturur.
export const meta = { fps: 30, tail: 1.9 };
// not: motorda E.W genişlik sayısıyla gölgeleniyor → kendi kelime yardımcımız
const WF = (E, n) => { const w = E.words[Math.max(0, Math.min(n, E.words.length - 1))]; return w ? Math.round(w.s * 30) : 0; };

// [kelime no, çekim adı] — kelime numaraları script.txt'deki sıraya göre
const SHOTS = [[0, "hook"], [5, "broke"], [7, "idea"], [12, "night"], [15, "enter"], [20, "search"], [24, "see1"], [28, "open1"],
  [34, "waste"], [41, "eat1"], [46, "see2"], [51, "open2"], [58, "eat2"], [62, "confused"], [65, "huge"], [71, "leave"],
  [74, "news"], [78, "headline"], [999, "react"]];

const BX = 0, IN = 100, NP = 300; // sokak/banka, banka içi, gazete
const S1 = [IN - 2.2, 0, -3.3], S2 = [IN + 2.6, 0, -3.3]; // iki büyük kasa
let R = {};

function shotTable(E) {
  const n = E.words.length, last = E.words[n - 1];
  const end = last ? Math.round(last.e * 30) : 1400;
  const tab = SHOTS.map(([w, name]) => [w === 0 ? 0 : w === 999 ? end + 4 : Math.max(0, WF(E, w) - 3), name]);
  return { tab, end: end + 57 };
}
const shotAt = (f, T) => { const S = T.tab; let i = 0; while (i < S.length - 1 && f >= S[i + 1][0]) i++; return { i, name: S[i][1], f0: S[i][0], f1: (S[i + 1] || [T.end])[0], t: f - S[i][0] }; };

// ---------- modeller ----------
function makeBowl(E, parent, pos) {
  const g = E.group(parent, pos);
  E.cyl(0.17, 0.11, 0.12, E.mat("#ffffff"), [0, 0, 0], { parent: g, seg: 20 });
  E.cyl(0.13, 0.13, 0.012, E.mat("#3f6fb5"), [0, 0.07, 0], { parent: g, seg: 20 }).scale.set(1.24, 1, 1.24);
  const cream = E.cyl(0.155, 0.155, 0.02, E.mat("#fbf1d6"), [0, 0.105, 0], { parent: g, seg: 20 });
  const cin = E.group(g, [0, 0.127, 0]);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.03 + (i % 3) * 0.035; E.sphere(0.012, E.mat("#8a4a22"), [Math.cos(a) * r, 0, Math.sin(a) * r], { parent: cin, seg: 6, scale: [1, 0.4, 1] }); }
  const sp = E.cyl(0.01, 0.01, 0.26, E.mat("#c9ced8"), [0, 0, 0], { parent: g, seg: 6, center: true }); sp.position.set(0.07, 0.2, 0.02); sp.rotation.z = -0.55;
  return { g, cream, cin };
}
function makeSafe(E, pos, s = 1) {
  const g = E.group(null, pos), metal = E.mat("#ffffff", { map: E.T.metal("#7d8796") }), dark = E.mat("#2a2630"), steel = E.mat("#c9ced8");
  const W = 1.3 * s, H = 1.7 * s, D = 1.0 * s;
  // kasa gövdesi: arka + yanlar + üst/alt (önü açık)
  E.box(W, H, 0.1, metal, [0, 0, -D / 2 + 0.05], { parent: g });
  E.box(0.1, H, D, metal, [-W / 2 + 0.05, 0, 0], { parent: g }); E.box(0.1, H, D, metal, [W / 2 - 0.05, 0, 0], { parent: g });
  E.box(W, 0.12, D, metal, [0, H - 0.12, 0], { parent: g }); E.box(W, 0.18, D, metal, [0, 0, 0], { parent: g });
  E.box(W - 0.2, 0.05, D - 0.15, dark, [0, H * 0.42, 0], { parent: g }); // raf
  const glow = E.box(W - 0.22, H - 0.34, 0.02, E.mat("#ffe7a8", { emissive: "#ffd27a", glow: 0.9 }), [0, 0.18, -D / 2 + 0.11], { parent: g }); glow.userData.noink = true;
  const bowl = makeBowl(E, g, [0, H * 0.42 + 0.05, 0.05]);
  // kapı (sol menteşe)
  const door = E.group(g, [-W / 2, 0, D / 2]);
  E.box(W, H, 0.14, metal, [W / 2, 0, 0.07], { parent: door });
  E.box(W - 0.24, H - 0.3, 0.03, E.mat("#ffffff", { map: E.T.metal("#8d97a6") }), [W / 2, 0.15, 0.15], { parent: door });
  const dial = E.cyl(0.17 * s, 0.17 * s, 0.06, steel, [0, 0, 0], { parent: door, seg: 20, center: true }); dial.rotation.x = Math.PI / 2; dial.position.set(W * 0.42, H * 0.6, 0.19);
  const wheel = E.group(door, [W * 0.66, H * 0.38, 0.2]);
  for (let i = 0; i < 3; i++) { const b = E.box(0.36 * s, 0.035, 0.035, steel, [0, 0, 0], { parent: wheel, center: true }); b.position.y = 0; b.rotation.z = (i / 3) * Math.PI; }
  E.label(E.T.sign("-196°C", { bg: "#e8f4ff", fg: "#2b5f9a", size: 120 }), 0.36 * s, 0.13 * s, [W * 0.42, H * 0.82, 0.17], { parent: door });
  for (const y of [0.3, H - 0.3]) E.cyl(0.04, 0.04, 0.22, steel, [0.02, y - 0.11, 0.02], { parent: door, seg: 8 });
  g.userData = { door, wheel, glow, bowl };
  return g;
}
function makeBank(E, x, z) {
  const { T } = E, g = E.group(null, [x, 0, z]), stone = E.mat("#ffffff", { map: T.stone("#d8d0bf") }), white = E.mat("#f1ece0");
  E.box(16, 8.4, 9, stone, [0, 0.6, -4.5], { parent: g });
  for (let i = 0; i < 3; i++) E.box(14 - i * 0.6, 0.2, 2.6 - i * 0.6, E.mat("#cfc6b2"), [0, i * 0.2, 0.9 - i * 0.3], { parent: g });
  for (let i = 0; i < 6; i++) { const cx = -6 + i * 2.4; if (Math.abs(cx) < 1.3) continue; E.cyl(0.42, 0.48, 6.6, white, [cx, 0.6, 0.6], { parent: g, seg: 16 }); E.box(1.1, 0.3, 1.1, white, [cx, 7.15, 0.6], { parent: g }); }
  E.box(15, 0.9, 1.6, white, [0, 7.4, 0.4], { parent: g });
  const sh = new E.THREE.Shape(); sh.moveTo(-7.8, 0); sh.lineTo(7.8, 0); sh.lineTo(0, 2.4); sh.lineTo(-7.8, 0);
  const ped = new E.THREE.Mesh(new E.THREE.ExtrudeGeometry(sh, { depth: 1.4, bevelEnabled: false }), white); ped.position.set(0, 8.3, -0.3); E.add(ped, g);
  E.label(T.sign("BANK", { bg: "#2b2633", fg: "#f2c23a", size: 200, border: "#f2c23a" }), 4.4, 0.8, [0, 7.45, 1.22], { parent: g });
  R.clock = E.group(g, [0, 9.25, 1.15]);
  E.cyl(0.62, 0.62, 0.08, E.mat("#fbf6e8"), [0, 0, 0], { parent: R.clock, seg: 24, center: true, rot: [Math.PI / 2, 0, 0] });
  R.hand1 = E.box(0.06, 0.45, 0.03, E.mat("#2b2633"), [0, 0, 0.06], { parent: R.clock }); R.hand2 = E.box(0.05, 0.32, 0.03, E.mat("#2b2633"), [0, 0, 0.07], { parent: R.clock });
  // kapı: iki kanat
  E.box(2.6, 3.6, 0.2, E.mat("#2b2026"), [0, 0.6, -0.05], { parent: g });
  R.doorL = E.group(g, [-1.2, 0.6, 0.1]); R.doorR = E.group(g, [1.2, 0.6, 0.1]);
  const dm = E.mat("#ffffff", { map: T.wood("#6b4428") }), gold = E.mat("#e8c45a");
  E.box(1.2, 3.4, 0.12, dm, [0.6, 0, 0], { parent: R.doorL }); E.sphere(0.07, gold, [1.05, 1.7, 0.1], { parent: R.doorL });
  E.box(1.2, 3.4, 0.12, dm, [-0.6, 0, 0], { parent: R.doorR }); E.sphere(0.07, gold, [-1.05, 1.7, 0.1], { parent: R.doorR });
  R.doorGlow = E.box(2.3, 3.3, 0.02, E.mat("#ffd98a", { emissive: "#ffc65a", glow: 0.8 }), [0, 0.65, -0.12], { parent: g }); R.doorGlow.userData.noink = true;
  for (const wx of [-5, 5]) for (const wy of [2.2, 5.0]) E.box(1.3, 1.8, 0.05, E.mat("#2f3f5a"), [wx, wy, 0.02], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E; E.T = T;
  E.ground(T.cobble("#b9b2a4"), 700, 0.25);
  // ---------- Amerika sokağı + banka ----------
  S.street({ len: 160, width: 10, z: 4.5 });
  R.bank = makeBank(E, BX, -6);
  const tall = (x, z, floors, wall, rot = 0) => S.building(x, z, { w: 9, d: 8, floors, wall, rot, flatRoof: true, chimney: false, win: "#8fb8d8", shutter: null, brick: true });
  tall(BX - 14, -9, 9, "#b86a4a"); tall(BX + 14, -9, 11, "#c98a5a"); tall(BX - 24, -10, 14, "#8a7a6a"); tall(BX + 24, -10, 8, "#a85a4a");
  tall(BX - 9.2, 15, 7, "#a8604a", Math.PI); tall(BX, 15, 10, "#b88a6a", Math.PI); tall(BX + 9.2, 15, 6, "#9a6a5a", Math.PI); tall(BX - 18.4, 15, 12, "#c27a5a", Math.PI); tall(BX + 18.4, 15, 9, "#a87a5a", Math.PI);
  for (let i = 0; i < 7; i++) S.building(BX - 42 + i * 14, 42, { w: 10, d: 10, floors: 16 + (i * 5) % 13, wall: ["#9aa3b2", "#b8a68a", "#8a94a6"][i % 3], flatRoof: true, chimney: false, win: "#bcd8ec", shutter: null, rot: Math.PI });
  for (let i = 0; i < 6; i++) S.building(BX - 40 + i * 16, -40, { w: 10, d: 10, floors: 18 + (i * 7) % 12, wall: ["#9aa3b2", "#b8a68a", "#8a94a6"][i % 3], flatRoof: true, chimney: false, win: "#bcd8ec", shutter: null });
  S.lamp(BX - 9.5, 0.4, { on: true }); S.lamp(BX + 9.5, 0.4, { on: true }); R.lampsOn = true;
  S.car(BX + 4.6, 9.2, { col: "#f2c23a" }); S.car(BX - 11, 3.2, { col: "#3f6fb5", rot: Math.PI });
  S.signpost(BX - 2.2, 9.9, "NEW YORK", { bg: "#2f6b3a", fg: "#ffffff", rot: Math.PI });
  S.tree(BX + 8.2, 0.8, { s: 0.8 }); S.tree(BX - 8.2, 0.8, { s: 0.8 });
  R.moon = E.sphere(4, E.flat("#fff4c8", { fog: false }), [BX + 30, 55, -150]); R.moon.userData.noink = true;
  // gazete standı (ertesi gün)
  R.stand = E.group(null, [BX + 4.2, 0, 1.2]);
  E.box(1.6, 1.0, 0.8, E.mat("#ffffff", { map: T.planks("#3f6b4a", 4) }), [0, 0, 0], { parent: R.stand });
  for (let i = 0; i < 4; i++) E.box(0.5, 0.06, 0.66, E.mat("#f3eedf"), [-0.45 + (i % 2) * 0.9, 1.0 + Math.floor(i / 2) * 0.06, 0], { parent: R.stand });
  E.label(T.sign("GAZETE", { bg: "#b8262e", fg: "#ffffff", size: 150 }), 1.4, 0.4, [0, 1.9, -0.3], { parent: R.stand });
  for (const dx of [-0.75, 0.75]) E.cyl(0.04, 0.04, 2.0, E.mat("#2b2f3a"), [dx, 0, -0.3], { parent: R.stand, seg: 6 });

  // ---------- banka içi ----------
  const room = S.room({ x: IN, z: 0, w: 17, d: 10, h: 5.6, wall: T.wallpaper("#5a6b7a", "#52626f", "stripe"), floor: T.tiles("#e9e4da", "#2b2633", 6), floorRep: 0.25, window: false, door: false });
  room.children[0].position.y = 0.006; // sokak taşı zeminiyle üst üste binmesin (z-fighting)
  // duvar boyu kiralık kasa dolapları
  const lk = E.mat("#ffffff", { map: T.metal("#9aa3b0") }), knob = E.mat("#e8c45a");
  for (let cx = -8; cx <= 8; cx += 0.8) for (let cy = 0; cy < 6; cy++) {
    if (Math.abs(cx - (S1[0] - IN)) < 1.0 && cy < 3) continue;
    E.box(0.76, 0.66, 0.4, lk, [IN + cx, 0.6 + cy * 0.7, -4.78]);
    E.sphere(0.035, knob, [IN + cx + 0.22, 0.95 + cy * 0.7, -4.56], { seg: 8 });
  }
  E.box(17, 0.6, 0.5, E.mat("#3a3440"), [IN, 0, -4.76]);
  R.safe1 = makeSafe(E, S1, 1); R.safe2 = makeSafe(E, S2, 1);
  for (const x of [-6.5, 6.5]) E.cyl(0.4, 0.45, 5.6, E.mat("#ffffff", { map: T.marble("#e6dfd2") }), [IN + x, 0, -2.5], { seg: 16 });
  S.rug(IN, 0.5, 4.5, 6, "#8a2a32");
  E.label(T.sign("KASA DAİRESİ", { bg: "#2b2633", fg: "#f2c23a", size: 140 }), 3.2, 0.6, [IN, 4.9, -4.5]);
  for (const x of [-4, 0, 4]) { const l = S.hangLamp ? S.hangLamp(IN + x, 5.6, -1) : null; }

  // ---------- gazete (tam ekran) ----------
  const pic = (g, x, y, w, h) => {
    g.fillStyle = "#5a6b7a"; g.fillRect(x, y, w, h);
    for (const [cx, open] of [[x + w * 0.28, 1], [x + w * 0.72, 1]]) {
      g.fillStyle = "#8d97a6"; g.fillRect(cx - 70, y + 40, 140, 210); g.strokeStyle = "#1d1622"; g.lineWidth = 6; g.strokeRect(cx - 70, y + 40, 140, 210);
      g.fillStyle = "#2a2630"; g.fillRect(cx - 54, y + 56, 108, 178);
      g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(cx - 34, y + 150); g.lineTo(cx + 34, y + 150); g.lineTo(cx + 22, y + 182); g.lineTo(cx - 22, y + 182); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#efe6d2"; g.beginPath(); g.ellipse(cx, y + 150, 34, 9, 0, 0, 7); g.fill(); g.stroke();
    }
    g.fillStyle = "#ffffff"; g.font = "900 34px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.fillText("BOŞ!", x + w * 0.5, y + h - 22);
  };
  R.paper = E.plane(2.1, 2.8, E.mat("#ffffff", { map: T.newspaper("DÜNYANIN EN BÜYÜK\nSPERM BANKASI\nSOYULDU!", { paper: "NEW YORK POSTASI", date: "2 ARALIK · SON DAKİKA", col: "#b8262e", picDraw: pic }), side: E.THREE.DoubleSide }), [NP, 1.6, 0]);
  E.box(30, 20, 0.2, E.flat("#1d1622"), [NP, -4, -3]);

  // ---------- karakterler ----------
  E.actor("temel", { shirt: "#3a5a8a", jacket: "#2b2633", pants: "#2f3440", shoes: "#1d1622", hat: "cap", hatCol: "#3a3a44", moustache: "#1d1410", hair: "short", hairCol: "#1d1410", seed: 7, skin: "#f0caa0" });
  E.actor("dursun", { shirt: "#8a3a3a", jacket: "#3a2e2a", pants: "#3a3440", shoes: "#1d1622", hat: "cap", hatCol: "#6b4428", moustache: "#2a1d16", build: "stout", hair: "short", hairCol: "#2a1d16", seed: 12, skin: "#e9be94" });
  E.actor("boy", { shirt: "#f2c23a", pants: "#5a4a3a", hat: "cap", hatCol: "#b8262e", build: "kid", seed: 33, skin: "#f6dcc0" });
}

export function frame(f, E) {
  const X = E.X, TB = shotTable(E), sh = shotAt(f, TB), t = sh.t, A = [], FX = [];
  const W = (i) => WF(E, i);
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const pop = (f0, n = 9) => X.back(X.span(f, f0, f0 + n));
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, caption;
  const flashIn = (f0, n = 6) => Math.max(0, 1 - Math.abs(f - f0) / n);
  const talk = (a, b) => E.talk(f, a, b);
  const chew = (seed) => 0.3 + 0.3 * Math.sin(f * 0.9 + seed);
  const eatArms = (seed) => { const k = 0.5 + 0.5 * Math.sin(f * 0.32 + seed); return [[18, 92], [18 + 20 * k, 92 + 56 * k]]; };

  // varsayılan durumlar
  for (const [safe, f0] of [[R.safe1, W(28)], [R.safe2, W(53)]]) {
    const o = X.easeOut(X.span(f, f0, f0 + 14)); const u = safe.userData;
    u.door.rotation.y = -1.9 * o; u.wheel.rotation.z = -3 * X.smooth(X.span(f, f0 - 14, f0 + 2));
    u.glow.visible = o > 0.05; u.bowl.g.visible = true;
  }
  // yenince kâseler kasada boş kalır (ellerine aldılar)
  R.safe1.userData.bowl.g.visible = f < W(34);
  R.safe2.userData.bowl.g.visible = f < W(58);
  const dOpen = X.smooth(X.span(f, W(16), W(18) + 6));
  R.doorL.rotation.y = -1.3 * dOpen; R.doorR.rotation.y = 1.3 * dOpen; R.doorGlow.visible = dOpen > 0.05 && f < W(74);
  R.stand.visible = f >= W(74) - 3;
  // saat: gece yarısı
  const hh = sh.name === "night" ? 0 : 0.5; R.hand1.rotation.z = -hh; R.hand2.rotation.z = -hh * 12;

  switch (sh.name) {
    case "hook": { // Temel ile Dursun Amerika'da yaşarken
      light = "golden";
      A.push({ id: "temel", pos: [BX - 0.65, 0, 6.6], st: st(1, { face: "happy", arms: f > W(3) ? "present" : "hang", look: 0.3, talk: 0 }) });
      A.push({ id: "dursun", pos: [BX + 0.65, 0, 6.4], st: st(2, { face: "grin", arms: f > W(3) ? "wave" : "hip", phase: f / 30, look: -0.3 }) });
      if (f >= W(3)) FX.push({ kind: "sparkle", pos: [BX - 2.2, 2.6, 9.9], size: 1.1, t: X.span(f, W(3), W(3) + 30) });
      cam = E.camAt(f, [{ f: 0, pos: [BX + 0.1, 1.6, 3.0], look: [BX, 1.5, 7], fov: 44 }, { f: sh.f1, pos: [BX + 0.6, 1.9, 1.4], look: [BX, 3.2, 10], fov: 50 }]);
      dof = { focus: [BX, 1.4, 6.5], amount: 5 }; focusPt = [BX, 0, 6.5];
      break;
    }
    case "broke": { // paraları bitmiş
      light = "golden";
      const p0 = W(6);
      A.push({ id: "temel", pos: [BX - 0.55, 0, 6.6], st: st(1, { face: f >= p0 ? "sad" : "nervous", arms: "shrug", look: 0.2, sweat: f >= p0 }) });
      A.push({ id: "dursun", pos: [BX + 0.6, 0, 6.4], st: st(2, { face: f >= p0 ? "shock" : "nervous", arms: "holdR", prop: { kind: "bag", hand: "r", text: "0", col: "#b8a07a" }, look: 0.5 }) });
      if (f >= p0) FX.push({ kind: "puff", pos: [BX + 1.05, 1.3, 6.3], size: 0.8, t: X.span(f, p0, p0 + 24) });
      if (f >= p0 + 6) FX.push({ kind: "cross", pos: [BX - 0.1, 2.75, 6.5], size: 0.5 * pop(p0 + 6) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.1, 1.55, 3.4], look: [BX, 1.35, 6.5], fov: 42 }, { f: sh.f1, pos: [BX + 0.05, 1.55, 3.9], look: [BX, 1.4, 6.5], fov: 42 }]);
      dof = { focus: [BX, 1.4, 6.5], amount: 7 }; focusPt = [BX, 0, 6.5];
      break;
    }
    case "idea": { // Bir banka soymayı kafalarına koymuşlar
      light = ["golden", "dramatic", X.span(f, W(10), W(11) + 10)];
      const i0 = W(8), look = X.smooth(X.span(f, i0, i0 + 18));
      A.push({ id: "temel", pos: [BX - 0.6, 0, 6.6], st: st(1, { face: f >= W(10) ? "sly" : "think", arms: f >= W(10) ? "point" : "chin", look: 0.2 }) });
      A.push({ id: "dursun", pos: [BX + 0.6, 0, 6.4], st: st(2, { face: f >= W(10) ? "grin" : "wow", arms: f >= W(11) ? "cheer" : "hang", look: -0.4 }) });
      if (f >= i0 - 2) FX.push({ kind: "idea", pos: [BX - 0.6, 2.95, 6.6], size: 0.75 * pop(i0 - 2) });
      if (f >= W(11)) FX.push({ kind: "money", pos: [BX, 4.2, -2], size: 1.8, t: X.span(f, W(11), W(11) + 40) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.2, 1.6, 3.6], look: [BX, 1.5, 6.5], fov: 44 }, { f: i0 + 10, pos: [BX + 0.2, 1.6, 3.8], look: [BX, 1.6, 6.5], fov: 44 }, { f: sh.f1, pos: [BX + 2.8, 2.4, 10.3], look: [BX, 5.0, -6], fov: 48 }]);
      dof = { focus: f < i0 + 14 ? [BX, 1.4, 6.5] : [BX, 4, -6], amount: 4 }; focusPt = [BX, 0, 4];
      break;
    }
    case "night": { // Gece yarısı olmuş
      light = "night";
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 3.2, 17], look: [BX, 6.5, -6], fov: 46 }, { f: sh.f1, pos: [BX, 2.4, 12.5], look: [BX, 6.8, -6], fov: 46 }]);
      if (f >= W(13)) FX.push({ kind: "zzz", pos: [BX + 6.5, 9, -1], size: 1.4, t: ((f - W(13)) % 50) / 50 });
      FX.push({ kind: "sparkle", pos: [BX, 9.3, 1.4], size: 1.4, t: (f % 40) / 40 });
      dof = { focus: [BX, 5, -5], amount: 3 }; focusPt = [BX, 0, -4];
      break;
    }
    case "enter": { // kapıları açıp
      light = "night";
      const walk = X.span(f, W(18), sh.f1 + 6);
      const tz = 3.2 - 2.6 * walk;
      A.push({ id: "dursun", pos: [BX + 0.55, 0, tz + 0.2], st: st(2, { face: "nervous", arms: f < W(18) ? "reach" : "hang", legs: walk > 0 ? "walk" : "stand", phase: f / 20, look: -0.4 }) });
      A.push({ id: "temel", pos: [BX - 0.55, 0, tz], st: st(1, { face: "sly", arms: "whisper", legs: walk > 0 ? "walk" : "stand", phase: f / 20 + 0.5, look: 0.4 }) });
      if (f < W(18)) FX.push({ kind: "sweat", pos: [BX + 0.95, 2.25, tz + 0.2], size: 0.25 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 2.2, 1.7, 7.4], look: [BX, 1.6, 0.6], fov: 44 }, { f: sh.f1, pos: [BX + 1.2, 1.6, 6.2], look: [BX, 1.5, 0], fov: 44 }]);
      dof = { focus: [BX, 1.4, tz], amount: 5 }; focusPt = [BX, 0, 1];
      break;
    }
    case "search": { // içeride kasaları aramaya koyulmuşlar
      light = "interior";
      const k = X.span(f, sh.f0, sh.f1);
      A.push({ id: "temel", pos: [IN - 2.8 + 2.2 * k, 0, 1.4], st: st(1, { face: "think", arms: "holdR", prop: { kind: "flashlight", hand: "r" }, legs: "walk", phase: f / 22, look: 0.7 }) });
      A.push({ id: "dursun", pos: [IN - 3.8 + 2.2 * k, 0, 1.9], st: st(2, { face: "nervous", arms: "holdR", prop: { kind: "magnifier", hand: "r" }, legs: "walk", phase: f / 22 + 0.5, look: 0.6 }) });
      FX.push({ kind: "question", pos: [IN - 3.8 + 2.2 * k, 2.6, 1.9], size: 0.45 * pop(sh.f0 + 20) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN - 3.6, 1.8, 6.6], look: [IN - 2.6, 1.6, 0], fov: 46 }, { f: sh.f1, pos: [IN - 1.4, 1.8, 6.2], look: [IN - 1.2, 1.6, 0], fov: 46 }]);
      dof = { focus: [IN - 2, 1.4, 1.6], amount: 5 }; focusPt = [IN - 2, 0, 0];
      break;
    }
    case "see1": { // Temel bir kasa görmüş
      light = "interior";
      const s0 = W(26);
      A.push({ id: "temel", pos: [IN - 1.0, 0, 0.9], st: st(1, { face: f >= s0 ? "wow" : "think", arms: f >= s0 ? "point" : "holdR", prop: f >= s0 ? undefined : { kind: "flashlight", hand: "r" }, look: -0.7 }), flip: true });
      A.push({ id: "dursun", pos: [IN + 0.1, 0, 1.6], st: st(2, { face: f >= s0 + 6 ? "shock" : "nervous", arms: "hang", look: -0.8 }) });
      if (f >= s0) FX.push({ kind: "exclaim", pos: [IN - 1.0, 2.6, 0.9], size: 0.6 * pop(s0) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN + 1.6, 1.7, 5.2], look: [IN - 1.2, 1.3, -1.2], fov: 46 }, { f: sh.f1, pos: [IN + 0.8, 1.6, 4.4], look: [IN - 1.6, 1.2, -2], fov: 46 }]);
      dof = { focus: [IN - 1.4, 1.2, -1], amount: 4 }; focusPt = [IN - 1, 0, 0];
      break;
    }
    case "open1": case "open2": { // Açmışlar, içinden bir kâse muhallebi çıkmış!
      light = "interior";
      const two = sh.name === "open2", S = two ? S2 : S1, o0 = two ? W(53) : W(28), b0 = two ? W(55) - 3 : W(31) - 3;
      const sx = S[0];
      A.push({ id: "temel", pos: [sx - 0.95, 0, -1.6], st: st(1, { face: f >= b0 ? "wow" : "determined", arms: f < o0 + 6 ? "reach" : "up", look: 0.6 }) });
      A.push({ id: "dursun", pos: [sx + 1.0, 0, -1.4], st: st(2, { face: f >= b0 ? (two ? "think" : "shock") : "nervous", arms: f >= b0 ? (two ? "chin" : "up") : "hang", look: -0.6 }) });
      if (f >= o0 + 4 && f < o0 + 30) FX.push({ kind: "sparkle", pos: [sx, 1.4, -2.6], size: 1.2, t: X.span(f, o0 + 4, o0 + 30) });
      if (f >= b0) FX.push({ kind: two ? "question" : "exclaim", pos: [sx + 0.55, 1.85, -2.4], size: 0.35 * pop(b0) });
      const ins = X.smooth(X.span(f, b0 - 8, b0 + 8));
      cam = ins < 0.01
        ? E.camAt(f, [{ f: sh.f0, pos: [sx + 0.2, 1.7, 2.6], look: [sx, 1.1, -3], fov: 46 }, { f: b0 - 8, pos: [sx + 0.1, 1.5, 1.6], look: [sx, 1.0, -3], fov: 46 }])
        : E.camAt(f, [{ f: b0 - 8, pos: [sx + 0.1, 1.5, 1.6], look: [sx, 1.0, -3], fov: 46 }, { f: b0 + 8, pos: [sx + 0.05, 1.12, -1.65], look: [sx, 0.78, -3.3], fov: 40 }, { f: sh.f1, pos: [sx + 0.02, 1.08, -1.9], look: [sx, 0.78, -3.3], fov: 38 }]);
      dof = ins > 0.5 ? { focus: [sx, 0.8, -3.2], amount: 9 } : { focus: [sx, 1.1, -2.6], amount: 4 };
      focusPt = [sx, 0, -2];
      break;
    }
    case "waste": { // E bu kadar uğraştık, boşa gitmesin
      light = "interior";
      A.push({ id: "temel", pos: [IN - 2.8, 0, -1.2], st: st(1, { face: f >= W(38) ? "happy" : "think", arms: "hold", prop: { kind: "pudding", hand: "l", dx: 18, dy: 8 }, look: 0.4, talk: f >= W(38) ? talk(W(38), W(40) + 10) : 0 }) });
      A.push({ id: "dursun", pos: [IN - 1.5, 0, -0.9], st: st(2, { face: f < W(38) ? "talk" : "grin", arms: f < W(38) ? "shrug" : "present", look: -0.5, talk: f < W(38) ? talk(W(34), W(38)) : 0 }) });
      if (f >= W(37)) FX.push({ kind: "sweat", pos: [IN - 1.0, 2.3, -0.8], size: 0.25 * pop(W(37)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN - 2.0, 1.55, 3.0], look: [IN - 2.1, 1.35, -1], fov: 44 }, { f: sh.f1, pos: [IN - 2.3, 1.55, 2.5], look: [IN - 2.1, 1.4, -1], fov: 44 }]);
      dof = { focus: [IN - 2.1, 1.3, -1], amount: 7 }; focusPt = [IN - 2, 0, -1];
      break;
    }
    case "eat1": { // Ve Temel bunu afiyetle yemiş
      light = "interior";
      const e0 = W(44), empty = f > W(45) + 14;
      A.push({ id: "temel", pos: [IN - 2.6, 0, -1.2], st: st(1, { face: empty ? "laugh" : "happy", arms: empty ? "hold" : eatArms(0), prop: { kind: "pudding", hand: "l", dx: 18, dy: 8, empty }, look: 0.2, talk: empty ? 0 : chew(0), blush: true }) });
      A.push({ id: "dursun", pos: [IN - 1.4, 0, -0.6], st: st(2, { face: "wow", arms: "chin", look: -0.7 }) });
      if (f >= e0) FX.push({ kind: "hearts", pos: [IN - 2.4, 2.6, -1.1], size: 0.8, t: X.span(f, e0, e0 + 40) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN - 2.4, 1.55, 1.8], look: [IN - 2.5, 1.45, -1.2], fov: 42 }, { f: sh.f1, pos: [IN - 2.5, 1.55, 1.3], look: [IN - 2.5, 1.5, -1.2], fov: 42 }]);
      dof = { focus: [IN - 2.6, 1.4, -1.2], amount: 9 }; focusPt = [IN - 2.4, 0, -1];
      break;
    }
    case "see2": { // Sonra bir kasa daha görmüşler
      light = "interior";
      const s0 = W(48), mv = X.smooth(X.span(f, sh.f0, sh.f1));
      A.push({ id: "temel", pos: [IN - 1.2 + 1.4 * mv, 0, -0.6], st: st(1, { face: f >= s0 ? "wow" : "happy", arms: f >= s0 ? "point" : "hold", prop: f >= s0 ? undefined : { kind: "pudding", hand: "l", dx: 18, dy: 8, empty: true }, legs: mv < 0.98 ? "walk" : "stand", phase: f / 22, look: 0.7 }) });
      A.push({ id: "dursun", pos: [IN - 0.2 + 1.4 * mv, 0, 0.1], st: st(2, { face: f >= s0 + 4 ? "grin" : "neutral", arms: f >= s0 + 4 ? "cheer" : "hang", legs: mv < 0.98 ? "walk" : "stand", phase: f / 22 + 0.5, look: 0.8 }) });
      if (f >= s0) FX.push({ kind: "exclaim", pos: [IN + 0.2 + 1.4 * mv, 2.6, -0.6], size: 0.55 * pop(s0) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN - 1.0, 1.8, 4.4], look: [IN + 0.6, 1.3, -1.4], fov: 46 }, { f: sh.f1, pos: [IN + 0.2, 1.7, 4.0], look: [IN + 2.2, 1.2, -2.4], fov: 46 }]);
      dof = { focus: [IN + 1.6, 1.2, -1.8], amount: 4 }; focusPt = [IN + 1.5, 0, -1];
      break;
    }
    case "eat2": { // Bunu da Dursun yemiş
      light = "interior";
      const empty = f > W(61) + 14;
      A.push({ id: "dursun", pos: [IN + 2.9, 0, -1.0], st: st(2, { face: empty ? "laugh" : "happy", arms: empty ? "hold" : eatArms(1.5), prop: { kind: "pudding", hand: "l", dx: 18, dy: 8, empty }, look: -0.2, talk: empty ? 0 : chew(1), blush: true }) });
      A.push({ id: "temel", pos: [IN + 1.7, 0, -0.5], st: st(1, { face: "smug", arms: "hip", look: 0.6 }) });
      if (f >= W(60)) FX.push({ kind: "hearts", pos: [IN + 3.0, 2.6, -0.9], size: 0.8, t: X.span(f, W(60), W(60) + 40) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN + 2.7, 1.55, 2.1], look: [IN + 2.6, 1.45, -1], fov: 42 }, { f: sh.f1, pos: [IN + 2.8, 1.55, 1.6], look: [IN + 2.7, 1.5, -1], fov: 42 }]);
      dof = { focus: [IN + 2.7, 1.4, -1], amount: 9 }; focusPt = [IN + 2.6, 0, -1];
      break;
    }
    case "confused": { // İkisi de şaşırmış
      light = "interior";
      A.push({ id: "temel", pos: [IN + 0.15, 0, 0.4], st: st(1, { face: "shock", arms: "shrug", look: 0.5, sweat: true }) });
      A.push({ id: "dursun", pos: [IN + 1.35, 0, 0.6], st: st(2, { face: "shock", arms: "shrug", look: -0.5, sweat: true }) });
      FX.push({ kind: "question", pos: [IN + 0.15, 2.6, 0.4], size: 0.5 * pop(sh.f0 + 4) });
      if (f >= sh.f0 + 8) FX.push({ kind: "question", pos: [IN + 1.4, 2.7, 0.6], size: 0.5 * pop(sh.f0 + 8) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN + 0.75, 1.6, 5.0], look: [IN + 0.75, 1.45, 0.4], fov: 42 }, { f: sh.f1, pos: [IN + 0.75, 1.6, 4.5], look: [IN + 0.75, 1.5, 0.4], fov: 42 }]);
      dof = { focus: [IN + 0.75, 1.4, 0.5], amount: 7 }; focusPt = [IN + 0.7, 0, 0.5];
      break;
    }
    case "huge": { // Koca bankada nasıl para olmaz? diye
      light = "interior";
      A.push({ id: "temel", pos: [IN - 0.5, 0, 0.6], st: st(1, { face: "sad", arms: "shrug", look: 0.3 }) });
      A.push({ id: "dursun", pos: [IN + 0.6, 0, 0.8], st: st(2, { face: "angry", arms: "hip", look: -0.3, talk: talk(W(65), W(69) + 8) }) });
      if (f >= W(66)) FX.push({ kind: "question", pos: [IN, 3.6, 0.4], size: 1.3 * pop(W(66), 12) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IN, 2.4, 4.4], look: [IN, 1.6, 0], fov: 46 }, { f: sh.f1, pos: [IN, 5.0, 8.2], look: [IN, 1.6, -2], fov: 52 }]);
      dof = { focus: [IN, 1.4, 0.6], amount: 3 }; focusPt = [IN, 0, 0];
      break;
    }
    case "leave": { // oradan çekip gitmişler
      light = "night";
      const k = X.span(f, sh.f0, sh.f1 + 10);
      for (const [id, dx, seed] of [["temel", -0.5, 1], ["dursun", 0.55, 2]]) A.push({ id, pos: [BX + dx - 3.6 * k, 0, 1.6 + 1.8 * k], flip: true, st: st(seed, { face: id === "temel" ? "sad" : "happy", arms: id === "dursun" ? [[10, 4], [62, 40]] : "hang", legs: "walk", phase: f / 20 + seed * 0.5, look: -0.6, ...(id === "dursun" ? { blush: true } : {}) }) });
      FX.push({ kind: "question", pos: [BX - 0.5 - 3.6 * k, 2.6, 1.6 + 1.8 * k], size: 0.4 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 1.6, 1.9, 7.0], look: [BX - 0.8, 1.5, 1.4], fov: 46 }, { f: sh.f1, pos: [BX - 0.6, 1.8, 7.6], look: [BX - 2.8, 1.4, 3.2], fov: 46 }]);
      dof = { focus: [BX - 1.5, 1.4, 2.5], amount: 4 }; focusPt = [BX - 1.5, 0, 2];
      break;
    }
    case "news": { // Ertesi gün gazetelerde manşet
      light = "day"; flash = flashIn(sh.f0, 6);
      A.push({ id: "boy", pos: [BX + 3.0, 0, 2.0], st: st(5, { face: "talk", arms: "holdR", prop: { kind: "paper", hand: "r" }, talk: 0.4 + 0.4 * Math.abs(Math.sin(f * 0.4)), look: 0.4 }) });
      FX.push({ kind: "burst", pos: [BX + 3.6, 2.4, 1.8], size: 0.75 * pop(sh.f0 + 6), opt: { text: "SON DAKİKA!", size: 54 } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 2.4, 2.4, 9.4], look: [BX + 3.4, 1.6, 1.2], fov: 44 }, { f: sh.f1, pos: [BX + 3.3, 1.45, 4.3], look: [BX + 3.3, 1.2, 1.4], fov: 44 }]);
      dof = { focus: [BX + 3.4, 1.3, 1.6], amount: 5 }; focusPt = [BX + 3.4, 0, 1.6];
      break;
    }
    case "headline": { // Dünyanın en büyük sperm bankası soyuldu!
      light = "day";
      const k = X.easeOut(X.span(f, sh.f0, sh.f0 + 16));
      R.paper.rotation.z = (1 - k) * Math.PI * 4; R.paper.scale.setScalar(Math.max(0.01, k));
      const zoom = X.smooth(X.span(f, sh.f0 + 16, sh.f1));
      cam = { pos: [NP, 1.6, 5.4 - 0.5 * zoom], look: [NP, 1.6 + 0.15 * zoom, 0], fov: 40 };
      flash = flashIn(sh.f0 + 15, 4) * 0.6;
      break;
    }
    case "react": { // son tepki: ikisi gazeteyi okuyor
      light = "day";
      A.push({ id: "temel", pos: [BX + 3.0, 0, 2.3], st: st(1, { face: "shock", arms: "hold", prop: { kind: "paper", hand: "l", dx: 18 }, look: 0.3, sweat: true }) });
      A.push({ id: "dursun", pos: [BX + 4.15, 0, 2.5], st: st(2, { face: "scared", arms: "facepalm", look: -0.4, sweat: true, blush: true }) });
      FX.push({ kind: "exclaim", pos: [BX + 3.0, 2.65, 2.3], size: 0.55 * pop(sh.f0 + 2) });
      FX.push({ kind: "exclaim", pos: [BX + 4.2, 2.7, 2.5], size: 0.55 * pop(sh.f0 + 6) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 3.55, 1.6, 6.6], look: [BX + 3.55, 1.45, 2.3], fov: 42 }, { f: sh.f1, pos: [BX + 3.55, 1.6, 6.0], look: [BX + 3.55, 1.5, 2.3], fov: 42 }]);
      { const k = E.shake(f, sh.f0, 0.05, 10); cam.pos = [cam.pos[0] + k[0], cam.pos[1] + k[1], cam.pos[2]]; }
      dof = { focus: [BX + 3.5, 1.4, 2.4], amount: 6 }; focusPt = [BX + 3.5, 0, 2.4];
      break;
    }
  }
  R.paper.visible = sh.name === "headline";
  return { cam, light, dof, actors: A, fx: FX, flash, overlay, focusPt, caption };
}
