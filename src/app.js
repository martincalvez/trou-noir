"use strict";
// ───────── Constantes ─────────
const THEMES = {
  h: { name: "Histoire", color: "#FF9A4D" },
  g: { name: "Géo", color: "#7FB8FF" },
  a: { name: "Actu & web", color: "#C9A7FF" },
  c: { name: "Ciné & séries", color: "#FF6B6B" },
  m: { name: "Musique & stars", color: "#F2A0E8" },
  sp: { name: "Sport", color: "#9BE08A" },
  n: { name: "Animaux", color: "#E8C77A" },
  s: { name: "Métiers & divers", color: "#8FE3E0" },
  p: { name: "Spécial Pologne", color: "#FF8FA3" },
};
const YELLOW = "#FFD84D", CREAM = "#FFF6EC", INK = "#161616";
const LEVELS = ["Trou noir", "Huître", "Poisson rouge", "Cerveau en veille", "Petit flottement", "Dans la moyenne", "Ça cogite", "Ça cogite fort", "Lumière allumée", "Premier de la classe", "Encyclopédie sur pattes"];
const MAX = 10;
const DUREES = { courte: { label: "Courte", start: 5, pull: 14, hint: "≈ 10 min" }, moyenne: { label: "Moyenne", start: 7, pull: 28, hint: "≈ 20 min" }, longue: { label: "Longue", start: 10, pull: 42, hint: "≈ 30 min" } };
const MISES = {
  1: { label: "Facile", win: 0, lose: -1, txt: "Juste : rien · Erreur : −1" },
  2: { label: "Moyenne", win: 1, lose: -1, txt: "Juste : +1 · Erreur : −1" },
  3: { label: "Difficile", win: 2, lose: -2, txt: "Juste : +2 · Erreur : −2" },
};
const DOWN = {
  9: "Toujours premier·e de la classe, mais ça glisse.",
  8: "La lumière vacille un peu.",
  7: "Ça cogite encore. Pour l’instant.",
  6: "Rien de grave… en apparence.",
  5: "Bienvenue dans la moyenne. C’est confortable, non ?",
  4: "Ça sent le roussi.",
  3: "Le cerveau vient de passer en mode avion.",
  2: "Trois secondes de mémoire, comme un poisson rouge.",
  1: "Une huître aurait peut-être trouvé.",
  0: "Aspiré·e par le Trou noir.",
};
const UP = ["Ça remonte !", "Le cerveau se rallume.", "Joli coup.", "On applaudit."];
const TIME = { qcm: 20, flag: 20, vf: 10, est: 25, frise: 30 };
const WEIGHTS = { qcm: 4, vf: 2, flag: 2, est: 1, frise: 1 };
const TYPE_NAMES = { qcm: "QCM", vf: "Vrai ou faux", flag: "Drapeau", est: "Estimation", frise: "Frise" };

// ───────── Stockage ─────────
const store = {
  get(k, d) { try { const v = localStorage.getItem("tn_" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("tn_" + k, JSON.stringify(v)); } catch {} },
};
let seen = new Set(store.get("seen", []));
const saveSeen = () => store.set("seen", [...seen]);

// ───────── Outils ─────────
const $app = document.getElementById("app");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rand = (a) => a[Math.floor(Math.random() * a.length)];
const fmt = (n) => (Math.abs(n) < 10000 ? String(n).replace(".", ",") : Number(n).toLocaleString("fr-FR"));
const qi = (lvl) => lvl * 20;
const reduced = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const setBg = (c) => { document.body.style.background = c; document.querySelector('meta[name="theme-color"]').setAttribute("content", c); };
const actions = {};
let timer = null;

function render(html, bg = YELLOW) {
  clearTimer();
  setBg(bg);
  $app.innerHTML = html.replace(/>[^<]+/g, (x) => x.replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1"));
  $app.classList.remove("enter"); void $app.offsetWidth; $app.classList.add("enter");
  window.scrollTo(0, 0);
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll("[data-to]").forEach((el) => { el.style.width = el.dataset.to; })));
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b || b.disabled) return;
  const fn = actions[b.dataset.act];
  if (fn) fn(b.dataset.arg, b);
});

// Retour haptique : navigator.vibrate (Android) ou l’astuce du switch Safari (iOS 18+)
const hapticLabel = (() => { const l = document.createElement("label"); l.setAttribute("aria-hidden", "true"); l.style.cssText = "position:fixed;left:-9999px;opacity:0"; const i = document.createElement("input"); i.type = "checkbox"; i.setAttribute("switch", ""); l.appendChild(i); document.body.appendChild(l); return l; })();
function haptic(times = 1) {
  if (navigator.vibrate) { navigator.vibrate(times > 1 ? [60, 60, 60] : 40); return; }
  for (let k = 0; k < times; k++) setTimeout(() => hapticLabel.click(), k * 120);
}
function shake() { $app.classList.remove("shake"); void $app.offsetWidth; $app.classList.add("shake"); }

function clearTimer() { if (timer) { clearInterval(timer.iv); clearTimeout(timer.to); timer = null; } }
function startTimer(sec, onEnd) {
  clearTimer();
  const t0 = Date.now(), bar = document.getElementById("tbar"), lab = document.getElementById("tlab");
  if (bar) { bar.style.transition = "none"; bar.style.width = "100%"; void bar.offsetWidth; bar.style.transition = `width ${sec}s linear`; bar.style.width = "0%"; }
  const tick = () => { const left = Math.max(0, Math.ceil(sec - (Date.now() - t0) / 1000)); if (lab) lab.textContent = left + " s"; };
  tick();
  timer = { iv: setInterval(tick, 250), to: setTimeout(() => { clearTimer(); onEnd(); }, sec * 1000) };
}
const timerHtml = () => `<div class="col6"><div class="bar"><i id="tbar"></i></div><span class="small b" id="tlab"></span></div>`;

// ───────── Drapeaux dessinés ─────────
function flagSvg(spec) {
  const [kind, rest = ""] = spec.split(":"), cols = rest.split(",");
  let vb = "0 0 300 200", inner = "";
  if (kind === "v" || kind === "h") {
    const parts = cols.map((c) => { const [col, w] = c.split("*"); return { col, w: +(w || 1) }; });
    const tot = parts.reduce((s, p) => s + p.w, 0); let acc = 0;
    inner = parts.map((p) => { const s = acc / tot, e = p.w / tot; acc += p.w;
      return kind === "v" ? `<rect x="${s * 300}" y="0" width="${e * 300 + 0.5}" height="200" fill="${p.col}"/>` : `<rect x="0" y="${s * 200}" width="300" height="${e * 200 + 0.5}" fill="${p.col}"/>`; }).join("");
  } else if (kind === "circle") inner = `<rect width="300" height="200" fill="${cols[0]}"/><circle cx="${cols[2]}" cy="100" r="60" fill="${cols[1]}"/>`;
  else if (kind === "nordic") { vb = "0 0 37 28"; inner = `<rect width="37" height="28" fill="${cols[0]}"/><rect x="12" width="4" height="28" fill="${cols[1]}"/><rect y="12" width="37" height="4" fill="${cols[1]}"/>`; }
  else if (kind === "nordic2") { vb = "0 0 22 16"; inner = `<rect width="22" height="16" fill="${cols[0]}"/><rect x="6" width="4" height="16" fill="${cols[1]}"/><rect y="6" width="22" height="4" fill="${cols[1]}"/><rect x="7" width="2" height="16" fill="${cols[2]}"/><rect y="7" width="22" height="2" fill="${cols[2]}"/>`; }
  else if (kind === "swiss") { vb = "0 0 32 32"; inner = `<rect width="32" height="32" fill="#DA291C"/><rect x="13" y="6" width="6" height="20" fill="#fff"/><rect x="6" y="13" width="20" height="6" fill="#fff"/>`; }
  else if (kind === "czech") inner = `<rect width="300" height="100" fill="#fff"/><rect y="100" width="300" height="100" fill="#D7141A"/><path d="M0 0L150 100L0 200Z" fill="#11457E"/>`;
  return `<svg class="flag${kind === "swiss" ? " sq" : ""}" viewBox="${vb}" role="img" aria-label="Drapeau à identifier">${inner}</svg>`;
}

// ───────── Questions ─────────
const allowed = () => (G && G.themes) || Object.keys(THEMES);
// Le foot reste une petite part du sport
const isFoot = (q) => q.t === "sp" && /foot|Ligue des champions|Mbappé|Lewandowski|Deuxième étoile/.test(q.q + JSON.stringify(q.items || ""));
function draw(pool) {
  let from = pool.filter((q) => !seen.has(q.id));
  if (!from.length) { // tout a été vu : on ressort les plus anciennes
    const age = new Map([...seen].map((id, i) => [id, i]));
    from = pool.slice().sort((a, b) => age.get(a.id) - age.get(b.id)).slice(0, Math.ceil(pool.length / 3));
  }
  const other = from.filter((q) => !isFoot(q));
  if (other.length && other.length < from.length) from = Math.random() < 0.12 ? from.filter(isFoot) : other;
  const types = [...new Set(from.map((q) => q.type))], type = rand(types.flatMap((ty) => Array(WEIGHTS[ty]).fill(ty)));
  const q = rand(from.filter((x) => x.type === type));
  seen.delete(q.id); seen.add(q.id); saveSeen();
  return q;
}
const pickMise = (theme, d) => draw(QUESTIONS.filter((q) => q.t === theme && q.d === d));
// Duels et tours de table : chaque thème a sa chance, quel que soit son nombre de questions, et le sport deux fois moins
function pickEvent(types, d) {
  const pool = (t) => QUESTIONS.filter((q) => q.t === t && types.includes(q.type) && (!d || q.d === d));
  const ok = allowed().filter((t) => pool(t).length), fresh = ok.filter((t) => pool(t).some((q) => !seen.has(q.id)));
  return draw(pool(rand((fresh.length ? fresh : ok).flatMap((t) => (t === "sp" ? [t] : [t, t])))));
}
// Tous les thèmes passent avant qu’un thème revienne ; ceux qui ont encore du neuf aux trois niveaux passent d’abord
const stocked = (t) => [1, 2, 3].every((d) => QUESTIONS.some((q) => q.t === t && q.d === d && !seen.has(q.id)));
function nextTheme() {
  let bag = (G.bag || []).filter((t) => allowed().includes(t));
  if (!bag.some(stocked)) { const rest = shuffle(allowed().filter((t) => !bag.includes(t) && t !== G.lastT)); bag = bag.concat(rest); }
  if (!bag.length) bag = shuffle(allowed());
  const t = bag.find(stocked) || bag[0];
  G.bag = bag.filter((x) => x !== t);
  if (t === "sp" && allowed().length > 3) { G.skipSport = G.skipSport === undefined ? Math.random() < 0.5 : !G.skipSport; if (G.skipSport) return nextTheme(); } // le sport sort un tour sur deux
  G.lastT = t;
  return t;
}
function answerHtml(q) {
  if (q.type === "qcm" || q.type === "flag") return esc(q.c[0]);
  if (q.type === "vf") return q.v ? "Vrai" : "Faux";
  if (q.type === "est") return `${fmt(q.v)}${q.u ? " " + esc(q.u) : ""} <span class="small">(± ${fmt(q.tol)} accepté)</span>`;
  return `<ol class="olist">${q.items.map((it) => `<li>${esc(it[0])} <span class="small">· ${esc(it[1])}</span></li>`).join("")}</ol>`;
}

// Affiche une question et appelle done(correct | "pass", valeur)
// opts : who, badge, silent (pas de correction visible), player (jokers)
function ask(q, opts, done) {
  const th = THEMES[q.t], p = opts.player;
  const can5050 = p && p.j5050 && (q.type === "qcm" || q.type === "flag");
  const jokers = p && (can5050 || p.jpass) ? `<div class="row g10">${can5050 ? `<button class="btn joker" data-act="j5050">50/50</button>` : ""}${p.jpass ? `<button class="btn joker" data-act="jpass">Passer</button>` : ""}</div>` : "";
  const head = `<div class="row between"><span class="pill dark">${esc(opts.who)}</span>${opts.badge ? `<span class="pill">${esc(opts.badge)}</span>` : ""}</div>${timerHtml()}
  <div class="col10"><span class="label">${th.name} · ${TYPE_NAMES[q.type]}</span><h1 class="h1 q${q.type === "flag" ? " sm" : ""}">${esc(q.q)}</h1></div>`;
  let finished = false;
  const finish = (ok, val) => { if (finished) return; finished = true; clearTimer(); done(ok, val); };
  actions.jpass = () => { p.jpass = 0; finish("pass", null); };

  if (q.type === "qcm" || q.type === "flag" || q.type === "vf") {
    const choices = q.type === "vf" ? ["Vrai", "Faux"] : shuffle(q.c), good = q.type === "vf" ? (q.v ? "Vrai" : "Faux") : q.c[0];
    render(`${head}${q.type === "flag" ? flagSvg(q.flag) : ""}<div class="grid2${q.type === "vf" ? " vf" : ""}">${choices.map((c, i) => `<button class="btn ans" data-act="ans" data-arg="${i}">${esc(c)}</button>`).join("")}</div>${jokers}`, th.color);
    actions.ans = (i) => {
      const val = choices[+i], ok = val === good;
      if (opts.silent) return finish(ok, val);
      clearTimer();
      document.querySelectorAll(".ans").forEach((b) => { b.disabled = true; const t = choices[+b.dataset.arg]; if (t === good) b.classList.add("ok"); else if (t === val) b.classList.add("ko"); else b.classList.add("dim"); });
      document.querySelectorAll(".joker").forEach((b) => { b.disabled = true; });
      setTimeout(() => finish(ok, val), 650);
    };
    actions.j5050 = (_, btn) => {
      p.j5050 = 0; btn.remove();
      shuffle([...document.querySelectorAll(".ans")].filter((b) => choices[+b.dataset.arg] !== good)).slice(0, 2).forEach((b) => { b.disabled = true; b.classList.add("gone"); });
    };
    startTimer(TIME[q.type] + bonus(), () => finish(false, null));
  } else if (q.type === "est") {
    render(`${head}<form class="col12" data-form="est" autocomplete="off"><label class="small b" for="num">Ta réponse${q.u ? " (" + esc(q.u) + ")" : ""}</label>
      <input id="num" class="num" inputmode="decimal" enterkeyhint="done" placeholder="?">
      <button class="btn dark big" type="submit">Valider</button></form>${jokers}`, th.color);
    const input = document.getElementById("num");
    setTimeout(() => input.focus(), 50);
    const read = () => { const n = parseFloat(input.value.replace(/\s/g, "").replace(",", ".")); return isNaN(n) ? null : n; };
    document.querySelector("[data-form=est]").onsubmit = (e) => { e.preventDefault(); const v = read(); if (v === null) { input.focus(); return; } input.blur(); finish(Math.abs(v - q.v) <= q.tol, v); };
    startTimer(TIME.est + bonus(), () => { input.blur(); const v = read(); finish(v !== null && Math.abs(v - q.v) <= q.tol, v); });
  } else {
    const items = shuffle(q.items.map((it, i) => ({ label: it[0], idx: i })));
    let order = [];
    const draw = () => {
      document.getElementById("frise").innerHTML = items.map((it, k) => { const pos = order.indexOf(k); return `<button class="btn fr ${pos >= 0 ? "picked" : ""}" data-act="fr" data-arg="${k}"><span class="num-badge">${pos >= 0 ? pos + 1 : ""}</span><span>${esc(it.label)}</span></button>`; }).join("");
      document.getElementById("frok").disabled = order.length < items.length;
    };
    render(`${head}<p class="small b">Touche les éléments dans l’ordre. Touche à nouveau pour annuler.</p><div class="col10" id="frise"></div>
      <button class="btn dark big" id="frok" data-act="frok">Valider l’ordre</button>${jokers}`, th.color);
    actions.fr = (k) => { k = +k; const i = order.indexOf(k); if (i >= 0) order.splice(i, 1); else order.push(k); draw(); };
    actions.frok = () => finish(order.every((k, i) => items[k].idx === i), order.map((k) => items[k].label));
    draw();
    startTimer(TIME.frise + bonus(), () => finish(order.length === items.length && order.every((k, i) => items[k].idx === i), null));
  }
}

// ───────── Palmarès ─────────
const keyOf = (name) => name.trim().toLowerCase();
function savePalmares() {
  const pal = store.get("palmares", {}), top = Math.max(...G.players.map((p) => p.lvl));
  G.players.forEach((p) => {
    const k = keyOf(p.name), r = pal[k] || { name: p.name, games: 0, wins: 0, falls: 0, best: 0, ok: 0, n: 0 };
    r.name = p.name; r.games++; if (p.lvl === top) r.wins++; if (p.lvl <= 0) r.falls++;
    r.best = Math.max(r.best, p.st.best); r.ok += p.st.ok; r.n += p.st.n;
    pal[k] = r;
  });
  store.set("palmares", pal);
}
actions.palmares = () => {
  const rows = Object.values(store.get("palmares", {})).sort((a, b) => b.wins - a.wins || b.wins / b.games - a.wins / a.games);
  render(`<div class="row between"><span class="label">Palmarès</span><button class="btn slim" data-act="home">Retour</button></div>
  <h1 class="title">Qui domine le voyage ?</h1>
  ${rows.length ? rows.map((r, i) => `<div class="card col6"><div class="row between"><span class="answer">${i + 1}. ${esc(r.name)}</span><span class="pill">${r.wins} victoire${r.wins > 1 ? "s" : ""}</span></div>
    <span class="small">${r.games} partie${r.games > 1 ? "s" : ""} · ${r.falls} chute${r.falls > 1 ? "s" : ""} dans le Trou noir · ${r.n ? Math.round((r.ok / r.n) * 100) : 0} % de bonnes réponses · série record : ${r.best}</span></div>`).join("")
    : `<div class="card"><p class="lead">Aucune partie terminée pour l’instant. Le premier qui gagne ouvre le bal.</p></div>`}
  <p class="small">Chaque joueur est reconnu à son prénom : un nouveau venu entre au classement dès sa première partie, il suffit d’écrire son prénom pareil à chaque fois.</p>
  <div class="grow"></div>${rows.length ? `<button class="link" data-act="palreset">Remettre le palmarès à zéro</button>` : ""}`);
};
actions.palreset = () => render(`<h1 class="title">Effacer le palmarès ?</h1><p class="lead">Toutes les victoires et les chutes seront perdues.</p><div class="grow"></div>
  <button class="btn dark big" data-act="palresetok">Oui, effacer</button><button class="btn big" data-act="palmares">Non, garder</button>`);
actions.palresetok = () => { store.set("palmares", {}); actions.palmares(); };

// ───────── Accueil ─────────
let G = null, updateReady = false;
const settings = Object.assign({ names: ["Lola", "Martin"], duree: "courte", themes: Object.keys(THEMES), mode: "solo", impNames: null, impHint: true }, store.get("settings", {}));
settings.themes = settings.themes.filter((t) => THEMES[t]);
if (settings.themes.length < 2) settings.themes = Object.keys(THEMES);
if (!settings.themesV2) { settings.themes = Object.keys(THEMES).filter((t) => settings.themes.includes(t) || ["c", "m", "sp", "n"].includes(t)); settings.themesV2 = true; store.set("settings", settings); }
const saveSettings = () => store.set("settings", settings);
const bonus = () => (G && G.mode === "equipes" ? 10 : 0);

function namesEditor(list, key, teams) {
  return `${list.map((n, i) => `<div class="row g10"><input class="txt" data-${key}="${i}" value="${esc(n)}" maxlength="${teams ? 22 : 14}" placeholder="${teams ? `Équipe ${i + 1}` : `Joueur ${i + 1}`}" aria-label="${teams ? "Nom de l’équipe" : "Nom du joueur"} ${i + 1}">${list.length > 2 ? `<button class="btn sq" data-act="rm" data-arg="${key}:${i}" aria-label="Retirer">×</button>` : ""}</div>`).join("")}
    ${list.length < 8 ? `<button class="btn slim" data-act="add" data-arg="${key}">+ Ajouter ${teams ? "une équipe" : "un joueur"}</button>` : ""}`;
}
const readList = (key, list) => document.querySelectorAll(`[data-${key}]`).forEach((el) => { list[+el.getAttribute(`data-${key}`)] = el.value.trim(); });
const listOf = (key) => (key === "imp" ? settings.impNames : settings.names);
const redraw = (key) => (key === "imp" ? impSetup() : home());

function home() {
  const teams = settings.mode === "equipes", saved = store.get("game", null);
  render(`<div class="col6 top"><span class="label">Le quiz où il ne faut pas tomber</span><h1 class="title">Trou Noir</h1></div>
  ${updateReady ? `<button class="btn slim" data-act="reload">Nouvelle version prête : recharger</button>` : ""}
  <div class="card col12"><div class="seg two">
    <button class="btn seg-b ${!teams ? "on" : ""}" data-act="mode" data-arg="solo">Chacun pour soi</button>
    <button class="btn seg-b ${teams ? "on" : ""}" data-act="mode" data-arg="equipes">En équipes</button></div>
    <span class="label">${teams ? "Équipes" : "Joueurs"}</span>
    ${namesEditor(settings.names, "name", teams)}
    ${teams ? `<span class="small">Chaque équipe se concerte avant de répondre : le chrono a 10 secondes de plus.</span>` : ""}
  </div>
  <div class="card col12"><span class="label">Thèmes</span><div class="chips">
    ${Object.entries(THEMES).map(([k, t]) => `<button class="chip ${settings.themes.includes(k) ? "on" : ""}" style="--c:${t.color}" data-act="theme" data-arg="${k}" aria-pressed="${settings.themes.includes(k)}">${t.name}</button>`).join("")}
  </div><span class="small">Au moins deux thèmes.</span></div>
  <div class="card col12"><span class="label">Durée</span><div class="seg">
    ${Object.entries(DUREES).map(([k, v]) => `<button class="btn seg-b ${settings.duree === k ? "on" : ""}" data-act="duree" data-arg="${k}"><span>${v.label}</span><span class="small">${v.hint}</span></button>`).join("")}
  </div></div>
  ${saved ? `<button class="btn" data-act="start">Nouvelle partie</button>` : ""}
  <div class="grid2 small-btns"><button class="btn" data-act="solo">Jouer en solo</button><button class="btn" data-act="imp">L’Imposteur</button></div>
  <div class="row center g10"><button class="link" data-act="palmares">Palmarès</button><button class="link" data-act="rules">Les règles</button></div>
  <div class="dock">${saved ? `<button class="btn dark big" data-act="resume">Reprendre la partie<span class="small sub">${saved.players.map((p) => esc(p.name)).join(", ")}</span></button>` : `<button class="btn dark big" data-act="start">Lancer la partie</button>`}</div>`);
}
const readNames = () => readList("name", settings.names);
actions.add = (key) => { const l = listOf(key); readList(key, l); l.push(""); redraw(key); const last = document.querySelector(`[data-${key}="${l.length - 1}"]`); last && last.focus(); };
actions.rm = (arg) => { const [key, i] = arg.split(":"), l = listOf(key); readList(key, l); l.splice(+i, 1); redraw(key); };
actions.duree = (k) => { readNames(); settings.duree = k; saveSettings(); home(); };
actions.mode = (m) => { readNames(); settings.mode = m; saveSettings(); home(); };
actions.theme = (k) => {
  readNames();
  const on = settings.themes.includes(k);
  if (on && settings.themes.length <= 2) { haptic(2); shake(); return; }
  settings.themes = on ? settings.themes.filter((t) => t !== k) : [...settings.themes, k];
  saveSettings(); home();
};
actions.resume = () => { G = store.get("game", null); if (!G) return home(); if (G.pending) { delete G.pending; actions.next(); } else passScreen(); };
actions.start = () => {
  readNames();
  settings.names = settings.names.map((n, i) => n || (settings.mode === "equipes" ? `Équipe ${i + 1}` : `Joueur ${i + 1}`));
  saveSettings();
  const start = DUREES[settings.duree].start;
  G = { mode: settings.mode, duree: settings.duree, themes: settings.themes.slice(), players: settings.names.map((name) => ({ name, lvl: start, shown: start, shield: false, j5050: 1, jpass: 1, st: { th: {}, streak: 0, best: 0, hard: 0, easy: 0, turns: 0, ok: 0, n: 0 } })), cur: 0, turns: 0 };
  passScreen();
};
actions.home = () => home();
actions.rules = () => {
  const total = QUESTIONS.length, vus = QUESTIONS.filter((q) => seen.has(q.id)).length;
  render(`<div class="row between"><span class="label">Les règles</span><button class="btn slim" data-act="home">Retour</button></div>
  <div class="card col10 rules">
    <p><b>Le but :</b> ne pas tomber dans le Trou noir. Tout le monde part en haut de l’échelle de QI.</p>
    <p><b>À ton tour :</b> un thème tombe. Tu choisis ta mise, puis tu réponds avant la fin du chrono (10 s pour un vrai ou faux, 20 s pour un QCM, 10 s de plus en équipes).</p>
    <p><b>Facile :</b> une erreur coûte 1 cran.<br><b>Moyenne :</b> +1 si juste, −1 si faux.<br><b>Difficile :</b> +2 si juste, −2 si faux.</p>
    <p><b>Jokers :</b> chaque joueur a un 50/50 et un « Passer » par partie.</p>
    <p><b>Les événements</b> tombent au hasard : Vol, Duel, Bouclier, Tour de table.</p>
    <p><b>Fin :</b> dès que quelqu’un touche le fond. Le plus haut gagne.</p>
    <p><b>Le Trou noir grossit :</b> si la partie dure, il aspire tout le monde d’un cran à chaque tour.</p>
    <p><b>Mort subite :</b> si tout le monde est à 1 cran du fond, même question pour tous. Qui se trompe tombe.</p>
    <p><b>Partie interrompue ?</b> Elle est gardée : rouvre le jeu et touche « Reprendre la partie ».</p>
  </div>
  <div class="card col10"><span class="small">${vus} questions déjà vues sur ${total}. Elles ne reviennent pas avant d’avoir fait le tour.</span>
  <button class="btn slim" data-act="reset">Remettre toutes les questions en jeu</button></div>`);
};
actions.reset = () => { seen = new Set(); saveSeen(); actions.rules(); };

// ───────── Partie ─────────
function ladder(highlight) {
  return `<div class="card col10"><span class="label">L’échelle de QI</span>
  ${G.players.map((p, i) => { const from = p.shown ?? p.lvl; p.shown = p.lvl;
    return `<div class="row g10 ${i === highlight ? "b" : ""}"><span class="pname">${esc(p.name)}</span>
  <div class="bar thin grow"><i class="lv" style="width:${(from / MAX) * 100}%;background:${i === highlight ? "#3D5AFE" : INK}" data-to="${(p.lvl / MAX) * 100}%"></i></div><span class="qi">${qi(p.lvl)}</span></div>`; }).join("")}
  </div>`;
}
const P = () => G.players[G.cur];
const jokerLine = (p) => { const j = [p.j5050 && "50/50", p.jpass && "Passer"].filter(Boolean); return j.length ? `Jokers : ${j.join(" · ")}` : "Plus de jokers"; };

function passScreen() {
  store.set("game", G);
  const p = P();
  if (G.solo) return render(`<span class="label">Survie en solo</span><h1 class="title">${esc(p.name)}</h1>
  <p class="lead">${p.st.ok} bonne${p.st.ok > 1 ? "s" : ""} réponse${p.st.ok > 1 ? "s" : ""} · QI ${qi(p.lvl)} · ${LEVELS[p.lvl]}</p>
  <div class="row g10 wrap"><span class="pill">${jokerLine(p)}</span>${(store.get("solo", {})[keyOf(p.name)] || {}).best ? `<span class="pill">Record : ${store.get("solo", {})[keyOf(p.name)].best}</span>` : ""}</div>
  ${ladder(0)}<div class="grow"></div>
  <button class="btn dark big" data-act="go">Question suivante</button>
  <button class="link" data-act="quit">Arrêter</button>`);
  render(`<span class="label">${G.mode === "equipes" ? "Au tour de l’équipe" : "Passe le téléphone à"}</span><h1 class="title">${esc(p.name)}</h1>
  <p class="lead">QI ${qi(p.lvl)} · ${LEVELS[p.lvl]}</p>
  <div class="row g10 wrap">${p.shield ? `<span class="pill">Bouclier actif</span>` : ""}<span class="pill">${jokerLine(p)}</span>${G.justPulled && G.cur === 0 ? `<span class="pill dark">Aspirés : −1 cran</span>` : ""}</div>
  ${ladder(G.cur)}<div class="grow"></div>
  <button class="btn dark big" data-act="go">C’est moi, on y va</button>
  <button class="link" data-act="quit">Arrêter la partie</button>`);
}
actions.quit = () => render(`<h1 class="title">Arrêter la partie ?</h1><p class="lead">Les scores de cette partie seront perdus.</p><div class="grow"></div>
  <button class="btn dark big" data-act="quitok">Oui, arrêter</button><button class="btn big" data-act="back">Non, continuer</button>`);
actions.quitok = () => { store.set("game", null); home(); };
actions.back = () => passScreen();
actions.go = () => {
  if (!G.solo && G.turns >= G.players.length && Math.random() < 0.3) return eventScreen(rand(["vol", "duel", "bouclier", "tour", "vol", "duel"]));
  themeScreen({});
};

function themeScreen(ctx) {
  const t = nextTheme(), th = THEMES[t], p = P();
  G.turn = { t, ...ctx };
  render(`<div class="row between"><span class="pill dark">À toi, ${esc(p.name)}</span>${p.shield ? `<span class="pill">Bouclier actif</span>` : ""}</div>
  <div class="col6"><span class="label">Le thème</span><h1 class="title">${th.name}</h1></div>
  ${ctx.vol !== undefined ? `<p class="lead">Si tu réponds juste, tu voles un cran à ${esc(G.players[ctx.vol].name)}.</p>` : ""}
  <span class="label">Choisis ta mise</span>
  <div class="col12">${[1, 2, 3].map((d) => `<button class="btn mise" data-act="mise" data-arg="${d}"><span class="b">${MISES[d].label}</span><span class="small">${MISES[d].txt}</span></button>`).join("")}</div>
  <div class="grow"></div><p class="small">QI ${qi(p.lvl)} · ${LEVELS[p.lvl]} · ${jokerLine(p)}</p>`, th.color);
}
actions.mise = (d) => {
  d = +d; G.turn.d = d;
  const q = pickMise(G.turn.t, d);
  G.turn.q = q;
  ask(q, { who: "À toi, " + P().name, badge: `Mise ${MISES[d].label.toLowerCase()}`, player: P() }, (ok, val) => (ok === "pass" ? passed(q) : resolveTurn(ok, val)));
};

function move(p, delta) {
  if (delta < 0 && p.shield) { p.shield = false; return { blocked: true, delta: 0 }; }
  const before = p.lvl; p.lvl = Math.max(0, Math.min(MAX, p.lvl + delta));
  return { blocked: false, delta: p.lvl - before };
}
function moveLine(p, r) {
  if (r.blocked) return `Le bouclier de ${esc(p.name)} encaisse l’erreur.`;
  if (r.delta < 0) return `${esc(p.name)} descend de ${-r.delta} cran${r.delta < -1 ? "s" : ""} : QI ${qi(p.lvl)}, « ${LEVELS[p.lvl]} ». ${DOWN[p.lvl]}`;
  if (r.delta > 0) return `${esc(p.name)} monte de ${r.delta} cran${r.delta > 1 ? "s" : ""} : QI ${qi(p.lvl)}, « ${LEVELS[p.lvl]} ». ${rand(UP)}`;
  return `${esc(p.name)} reste à QI ${qi(p.lvl)}.`;
}
function record(p, t, ok, d) {
  const s = p.st; s.n++; if (ok) s.ok++;
  s.th[t] = s.th[t] || [0, 0]; s.th[t][1]++; if (ok) s.th[t][0]++;
  s.streak = ok ? s.streak + 1 : 0; s.best = Math.max(s.best, s.streak);
  if (d) { s.turns++; if (d === 3) s.hard++; if (d === 1) s.easy++; }
}

function passed(q) {
  resultScreen("Question passée.", q, [`${esc(P().name)} utilise son joker. Personne ne bouge.`]);
}
function resolveTurn(ok, val) {
  const p = P(), m = MISES[G.turn.d], q = G.turn.q, lines = [];
  record(p, q.t, ok, G.turn.d);
  const r = move(p, ok ? m.win : m.lose);
  lines.push(moveLine(p, r));
  if (ok && G.turn.vol !== undefined) {
    const v = G.players[G.turn.vol], rv = move(v, -1);
    if (rv.blocked) lines.push(`Vol raté : ${esc(v.name)} avait un bouclier.`);
    else if (rv.delta < 0) { move(p, 1); lines.push(`Vol réussi : ${esc(p.name)} pique un cran à ${esc(v.name)}.`); }
  }
  if (ok && p.st.streak >= 3) lines.push(`Série de ${p.st.streak} bonnes réponses.`);
  if (ok) haptic(1); else { haptic(2); shake(); }
  resultScreen(ok ? "Bien joué !" : val === null ? "Temps écoulé." : "Raté.", q, lines);
}
function resultScreen(title, q, lines, extra = "") {
  store.set("game", Object.assign({}, G, { pending: true }));
  const th = THEMES[q.t];
  render(`<div class="col6"><span class="label">${th.name}</span><h1 class="title">${title}</h1></div>
  <div class="card col10"><span class="label">La réponse</span>${q.type === "flag" ? flagSvg(q.flag).replace('class="flag', 'class="flag mini') : ""}<div class="answer">${answerHtml(q)}</div></div>${extra}
  ${lines.map((l) => `<p class="lead">${l}</p>`).join("")}
  <div class="grow"></div>${ladder(-1)}
  <button class="btn dark big" data-act="next">Suivant</button>`, th.color);
}
actions.next = () => {
  const down = G.players.find((p) => p.lvl <= 0);
  if (down) return fall(down, () => (G.solo ? (store.set("game", null), soloOver(down)) : gameOver()));
  if (!G.solo && G.players.length > 1 && G.players.every((p) => p.lvl === 1)) return suddenDeath();
  G.cur = (G.cur + 1) % G.players.length; G.turns++;
  if (G.duree && G.cur === 0 && G.turns >= DUREES[G.duree].pull) return pull();
  passScreen();
};
// Passé un certain nombre de questions, le Trou noir aspire tout le monde d’un cran à chaque tour (sans jamais faire tomber)
function pull() {
  G.players.forEach((p) => { p.lvl = Math.max(1, p.lvl - 1); });
  const all = G.players.every((p) => p.lvl === 1), first = !G.pulled;
  G.pulled = true; G.justPulled = !first;
  if (!first && !all) return passScreen();
  haptic(2);
  const last = G.players.length - 1;
  render(`<span class="label">${first ? "La partie s’éternise" : "Plus personne n’est à l’abri"}</span><h1 class="title xl pop">Le Trou noir grossit</h1>
  <p class="lead">${first ? "À partir de maintenant, il aspire tout le monde d’un cran à la fin de chaque tour." : "Tout le monde est à 1 cran du fond."}</p>
  ${ladder(-1)}<div class="grow"></div><button class="btn dark big" data-act="pulled">${all ? "Mort subite" : "On continue"}</button>`, CREAM);
  actions.pulled = () => { if (all) { G.cur = last; suddenDeath(); } else passScreen(); };
}

// ───────── Événements ─────────
const EVENTS = {
  vol: { name: "Vol", txt: "Réponds juste et tu voles un cran à un adversaire." },
  duel: { name: "Duel", txt: "Choisis un adversaire. Même question pour vous deux, en secret. Qui se trompe descend d’un cran." },
  bouclier: { name: "Bouclier", txt: "Ta prochaine erreur ne comptera pas. Garde-le bien." },
  tour: { name: "Tour de table", txt: "Une estimation pour tout le monde, en secret. Le plus loin descend d’un cran, le plus proche monte d’un cran." },
};
function eventScreen(kind) {
  const ev = EVENTS[kind], p = P(), others = G.players.map((x, i) => i).filter((i) => i !== G.cur);
  let body;
  if (kind === "vol" || kind === "duel") {
    body = others.length === 1 ? `<button class="btn dark big" data-act="evt" data-arg="${kind}:${others[0]}">Contre ${esc(G.players[others[0]].name)}</button>`
      : `<span class="label">Choisis ta cible</span><div class="col12">${others.map((i) => `<button class="btn" data-act="evt" data-arg="${kind}:${i}">${esc(G.players[i].name)} · QI ${qi(G.players[i].lvl)}</button>`).join("")}</div>`;
  } else body = `<button class="btn dark big" data-act="evt" data-arg="${kind}">Compris</button>`;
  haptic(1);
  render(`<div class="row between"><span class="pill dark">À toi, ${esc(p.name)}</span><span class="pill">Événement</span></div>
  <div class="col10 pop"><h1 class="title xl">${ev.name}</h1><p class="lead">${ev.txt}</p></div><div class="grow"></div>${body}`, CREAM);
}
actions.evt = (arg) => {
  const [kind, target] = arg.split(":");
  if (kind === "vol") return themeScreen({ vol: +target });
  if (kind === "bouclier") { P().shield = true; return themeScreen({}); }
  if (kind === "duel") return duel(+target);
  if (kind === "tour") return tourDeTable();
};

function duel(target) {
  const a = G.cur, q = pickEvent(["qcm"], 2), names = [G.players[a].name, G.players[target].name], answers = [];
  const step = (k) => {
    const who = [a, target][k];
    render(`<span class="label">Duel · question secrète</span><h1 class="title">${esc(G.players[who].name)}</h1><p class="lead">Les autres, on ne regarde pas.</p><div class="grow"></div><button class="btn dark big" data-act="duelgo">Je suis prêt·e</button>`, CREAM);
    actions.duelgo = () => ask(q, { who: G.players[who].name, badge: "Duel", silent: true }, (ok) => {
      answers[k] = ok; record(G.players[who], q.t, ok, null);
      if (k === 0) step(1); else reveal();
    });
  };
  const reveal = () => {
    const lines = [];
    [a, target].forEach((idx, k) => { const p = G.players[idx]; lines.push(answers[k] ? `${esc(p.name)} a trouvé.` : moveLine(p, move(p, -1))); });
    if (answers.every(Boolean)) lines.push("Égalité parfaite, personne ne bouge.");
    haptic(answers.every(Boolean) ? 1 : 2);
    resultScreen(`Duel : ${esc(names[0])} contre ${esc(names[1])}`, q, lines);
  };
  step(0);
}

function tourDeTable() {
  const q = pickEvent(["est"]), n = G.players.length, order = [...Array(n).keys()].map((k) => (G.cur + k) % n), vals = {};
  const step = (k) => {
    const idx = order[k], p = G.players[idx];
    render(`<span class="label">Tour de table · en secret</span><h1 class="title">${esc(p.name)}</h1><p class="lead">Les autres, on ne regarde pas.</p><div class="grow"></div><button class="btn dark big" data-act="tdtgo">Je suis prêt·e</button>`, CREAM);
    actions.tdtgo = () => ask(q, { who: p.name, badge: "Tour de table", silent: true }, (ok, v) => { vals[idx] = v; if (k + 1 < n) step(k + 1); else reveal(); });
  };
  const reveal = () => {
    const dist = (i) => (vals[i] === null || vals[i] === undefined ? Infinity : Math.abs(vals[i] - q.v));
    const ds = order.map(dist), min = Math.min(...ds), max = Math.max(...ds), lines = [];
    const rows = order.slice().sort((x, y) => dist(x) - dist(y)).map((i) => `<div class="row between"><span>${esc(G.players[i].name)}</span><span class="b">${vals[i] === null || vals[i] === undefined ? "—" : fmt(vals[i])}</span></div>`).join("");
    if (min !== max) order.forEach((i) => { const p = G.players[i]; if (dist(i) === max) lines.push(moveLine(p, move(p, -1))); else if (dist(i) === min) lines.push(moveLine(p, move(p, 1))); });
    else lines.push("Tout le monde à égalité, personne ne bouge.");
    haptic(2);
    resultScreen("Tour de table", q, lines, `<div class="card col6"><span class="label">Les réponses</span>${rows}</div>`);
  };
  step(0);
}

// ───────── Fin ─────────
function fall(loser, then) {
  if (reduced()) return then();
  const o = document.createElement("div");
  o.className = "fall"; o.setAttribute("aria-hidden", "true");
  o.innerHTML = `<div class="hole"></div><div class="victim">${esc(G.players.filter((p) => p.lvl <= 0).map((p) => p.name).join(" + "))}</div>`;
  document.body.appendChild(o);
  haptic(2);
  setTimeout(() => { then(); setTimeout(() => o.remove(), 60); }, 1700);
}
function titleFor(p, winner) {
  const s = p.st, ratio = s.n ? s.ok / s.n : 0;
  if (winner && s.hard >= 3) return "Tête brûlée couronnée";
  if (s.best >= 5) return "Inarrêtable";
  if (s.hard >= 3) return "Tête brûlée";
  if (s.turns >= 3 && s.easy / s.turns >= 0.6) return "Prudent·e comme un chat";
  if (ratio >= 0.75) return "Encyclopédie ambulante";
  if (s.n >= 3 && ratio < 0.4) return "Touriste de la culture G";
  return winner ? "Cerveau du jour" : "Bon·ne élève";
}
function themesOf(p) {
  const list = Object.entries(p.st.th).filter(([, v]) => v[1] >= 2).map(([t, v]) => ({ t, r: v[0] / v[1], v }));
  if (list.length < 2) return "";
  list.sort((a, b) => b.r - a.r);
  const b = list[0], w = list[list.length - 1];
  return `<span class="small">Point fort : ${THEMES[b.t].name} (${b.v[0]}/${b.v[1]}) · Point faible : ${THEMES[w.t].name} (${w.v[0]}/${w.v[1]})</span>`;
}
function gameOver() {
  const fallen = G.players.filter((p) => p.lvl <= 0).map((p) => esc(p.name));
  store.set("game", null);
  savePalmares();
  const top = Math.max(...G.players.map((p) => p.lvl)), ranking = G.players.slice().sort((x, y) => y.lvl - x.lvl);
  const winners = ranking.filter((p) => p.lvl === top).map((p) => esc(p.name));
  render(`<span class="label light">Fin de la partie</span><h1 class="title light">${fallen.length > 1 ? `${fallen.join(" et ")} sont tombés` : `${fallen[0]} est tombé·e`} dans le Trou noir.</h1>
  <p class="lead light">${winners.join(" et ")} ${winners.length > 1 ? "gagnent" : "gagne"} avec un QI de ${qi(top)} (« ${LEVELS[top]} »).</p>
  ${ranking.map((p, i) => `<div class="card col6"><div class="row between"><span class="answer">${i + 1}. ${esc(p.name)}</span><span class="b">QI ${qi(p.lvl)}</span></div>
    <span class="pill tag">${titleFor(p, p.lvl === top)}</span>
    <span class="small">${p.st.ok}/${p.st.n} bonnes réponses · meilleure série : ${p.st.best}</span>${themesOf(p)}</div>`).join("")}
  <div class="grow"></div>
  <button class="btn big" data-act="start">Revanche</button>
  <div class="row center g10"><button class="link light" data-act="palmares">Palmarès</button><button class="link light" data-act="home">Accueil</button></div>`, INK);
}

// ───────── Solo ─────────
actions.solo = () => {
  readNames(); saveSettings();
  const names = settings.names.filter(Boolean), recs = store.get("solo", {});
  render(`<div class="row between"><span class="label">Mode solo</span><button class="btn slim" data-act="home">Retour</button></div>
  <div class="col6"><h1 class="title">Survie en solo</h1><p class="lead">Pas d’événements : tu enchaînes les questions jusqu’à tomber. Ton score, c’est ton nombre de bonnes réponses.</p></div>
  <span class="label">Qui joue ?</span>
  <div class="col12">${names.map((n, i) => { const r = recs[keyOf(n)]; return `<button class="btn mise" data-act="solostart" data-arg="${i}"><span class="b">${esc(n)}</span><span class="small">${r ? `Record : ${r.best} bonnes réponses` : "Pas encore de record"}</span></button>`; }).join("")}</div>
  <p class="small">Durée et thèmes : ceux choisis à l’accueil.</p>`);
};
actions.solostart = (i) => {
  const name = settings.names.filter(Boolean)[+i], start = DUREES[settings.duree].start;
  G = { solo: true, mode: "solo", themes: settings.themes.slice(), players: [{ name, lvl: start, shown: start, shield: false, j5050: 1, jpass: 1, st: { th: {}, streak: 0, best: 0, hard: 0, easy: 0, turns: 0, ok: 0, n: 0 } }], cur: 0, turns: 0 };
  passScreen();
};
function soloOver(p) {
  const recs = store.get("solo", {}), k = keyOf(p.name), old = recs[k] ? recs[k].best : 0, score = p.st.ok, isRec = score > old;
  if (isRec) { recs[k] = { name: p.name, best: score }; store.set("solo", recs); }
  render(`<span class="label light">Fin de la survie</span><h1 class="title light">${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""}</h1>
  <p class="lead light">${isRec ? (old ? `Nouveau record ! L’ancien était de ${old}.` : "Premier record posé.") : `Record à battre : ${old}.`}</p>
  <div class="card col6"><span class="pill tag">${titleFor(p, isRec)}</span><span class="small">${score}/${p.st.n} bonnes réponses · meilleure série : ${p.st.best}</span>${themesOf(p)}</div>
  <div class="grow"></div><button class="btn big" data-act="solo">Rejouer</button><button class="link light" data-act="home">Accueil</button>`, INK);
}

// ───────── Mort subite ─────────
function suddenDeath() {
  const q = pickEvent(["qcm", "vf"], 2), order = G.players.map((_, i) => (G.cur + i) % G.players.length), res = {};
  haptic(2);
  render(`<span class="label">Tout le monde est à 1 cran du fond</span><h1 class="title xl pop">Mort subite</h1>
  <p class="lead">Même question pour tous, en secret. Qui se trompe tombe dans le Trou noir. Le bouclier ne protège plus.</p>
  <div class="grow"></div><button class="btn dark big" data-act="sdgo">C’est parti</button>`, CREAM);
  const step = (k) => {
    const p = G.players[order[k]];
    render(`<span class="label">Mort subite · en secret</span><h1 class="title">${esc(p.name)}</h1><p class="lead">Les autres, on ne regarde pas.</p><div class="grow"></div><button class="btn dark big" data-act="sdask">Je suis prêt·e</button>`, CREAM);
    actions.sdask = () => ask(q, { who: p.name, badge: "Mort subite", silent: true }, (ok) => { res[order[k]] = ok; record(p, q.t, ok, null); if (k + 1 < order.length) step(k + 1); else reveal(); });
  };
  const reveal = () => {
    const wrong = order.filter((i) => !res[i]), lines = [];
    if (wrong.length === 0) lines.push("Tout le monde a trouvé. On remet ça !");
    else if (wrong.length === order.length) lines.push("Tout le monde s’est trompé. Personne ne tombe, on remet ça !");
    else wrong.forEach((i) => { G.players[i].lvl = 0; lines.push(`${esc(G.players[i].name)} s’est trompé·e et bascule dans le vide.`); });
    order.filter((i) => res[i]).forEach((i) => { if (wrong.length && wrong.length < order.length) lines.push(`${esc(G.players[i].name)} a trouvé.`); });
    resultScreen("Mort subite", q, lines);
  };
  actions.sdgo = () => step(0);
}

// ───────── L’Imposteur ─────────
const MOTS = {
  "Noël": ["Sapin", "Bûche", "Guirlande", "Renne", "Cheminée", "Chaussette", "Marché de Noël", "Vin chaud", "Pain d’épices", "Traîneau", "Réveillon", "Calendrier de l’Avent"],
  "Voyage": ["Valise", "Aéroport", "Passeport", "Avion", "Hôtel", "Carte postale", "Souvenir", "Train de nuit", "Musée", "Château", "Plan de métro", "Douane"],
  "Maison": ["Canapé", "Frigo", "Lave-linge", "Aspirateur", "Oreiller", "Douche", "Balcon", "Télécommande", "Grille-pain", "Escalier"],
  "Animaux": ["Girafe", "Pingouin", "Kangourou", "Hérisson", "Dauphin", "Chameau", "Koala", "Perroquet", "Ours polaire", "Écureuil", "Flamant rose", "Pieuvre"],
  "À table": ["Raclette", "Croissant", "Sushi", "Pizza", "Crêpe", "Fondue", "Kebab", "Macaron", "Frites", "Pierogi", "Choucroute", "Glace"],
  "Métiers": ["Pompier", "Boulanger", "Dentiste", "Astronaute", "Facteur", "Pilote", "Coiffeur", "Magicien", "Jardinier", "Journaliste"],
  "Lieux": ["Plage", "Piscine", "Cinéma", "Bibliothèque", "Camping", "Boîte de nuit", "Stade", "Montagne", "Supermarché", "Zoo", "Fête foraine"],
  "Objets": ["Parapluie", "Lunettes de soleil", "Brosse à dents", "Trottinette", "Appareil photo", "Montre", "Bougie", "Clé", "Casque audio", "Miroir"],
  "Sport": ["Ski", "Surf", "Tennis", "Bowling", "Escalade", "Plongée", "Patin à glace", "Pétanque", "Karaté", "Équitation"],
};
let I = null;
function impSetup() {
  if (!settings.impNames) settings.impNames = settings.mode === "solo" && settings.names.length >= 3 ? settings.names.slice() : [...settings.names.slice(0, 2), ""];
  const n = settings.impNames.length;
  render(`<div class="row between"><span class="label">Autre jeu</span><button class="btn slim" data-act="home">Retour</button></div>
  <div class="col6"><h1 class="title">L’Imposteur</h1><p class="lead">Tout le monde reçoit le même mot, sauf l’imposteur. Chacun dit un mot à son tour, puis on vote pour le démasquer.</p></div>
  <div class="card col12"><span class="label">Joueurs (3 minimum)</span>${namesEditor(settings.impNames, "imp", false)}</div>
  <div class="card col12"><span class="label">Indice pour l’imposteur</span><div class="seg two">
    <button class="btn seg-b ${settings.impHint ? "on" : ""}" data-act="imphint" data-arg="1">Il voit la catégorie</button>
    <button class="btn seg-b ${!settings.impHint ? "on" : ""}" data-act="imphint" data-arg="0">Aucun indice</button></div></div>
  <div class="grow"></div>
  <button class="btn dark big" data-act="impstart" ${n < 3 ? "disabled" : ""}>${n < 3 ? "Ajoute un 3ᵉ joueur" : "Distribuer les mots"}</button>`, "#B7F0E4");
}
actions.imp = () => { readNames(); saveSettings(); impSetup(); };
actions.imphint = (v) => { readList("imp", settings.impNames); settings.impHint = v === "1"; saveSettings(); impSetup(); };
actions.impstart = () => {
  readList("imp", settings.impNames);
  settings.impNames = settings.impNames.map((n, i) => n || `Joueur ${i + 1}`);
  saveSettings();
  const names = settings.impNames, cat = rand(Object.keys(MOTS)), word = rand(MOTS[cat]);
  I = { names, cat, word, imp: Math.floor(Math.random() * names.length), first: Math.floor(Math.random() * names.length), k: 0 };
  impPass();
};
function impPass() {
  const name = I.names[I.k];
  render(`<span class="label">Distribution ${I.k + 1}/${I.names.length}</span><h1 class="title">Passe le téléphone à ${esc(name)}</h1>
  <p class="lead">Les autres, on ne regarde pas.</p><div class="grow"></div>
  <button class="btn dark big" data-act="impsee">Je suis ${esc(name)}, voir mon mot</button>`, "#B7F0E4");
}
actions.impsee = () => {
  const isImp = I.k === I.imp;
  haptic(1);
  render(`<span class="label">${esc(I.names[I.k])}, ton mot</span>
  <div class="card col10 secret pop">${isImp ? `<span class="label">Tu es</span><span class="word">l’imposteur</span>${settings.impHint ? `<span class="lead">Catégorie : ${I.cat}</span>` : `<span class="lead">Aucun indice. Écoute bien les autres.</span>`}` : `<span class="label">${I.cat}</span><span class="word">${esc(I.word)}</span>`}</div>
  <p class="small">${isImp ? "Fais comme si tu savais. Personne ne doit le deviner." : "Retiens-le. Attention à ne pas être trop clair : l’imposteur écoute."}</p>
  <div class="grow"></div><button class="btn dark big" data-act="impnext">J’ai vu, cacher</button>`, "#B7F0E4");
};
actions.impnext = () => { I.k++; if (I.k < I.names.length) impPass(); else impTalk(); };
function impTalk() {
  render(`<span class="label">À vous de jouer</span><h1 class="title">${esc(I.names[I.first])} commence</h1>
  <div class="card col10 rules"><p>Chacun dit <b>un seul mot</b> en lien avec le sien, à tour de rôle, dans le sens des aiguilles d’une montre.</p>
  <p>Faites deux tours, puis votez tous en même temps en pointant quelqu’un du doigt.</p>
  <p>Si l’imposteur est démasqué, il a une dernière chance : deviner le mot pour gagner quand même.</p></div>
  <div class="grow"></div><button class="btn dark big" data-act="impreveal">On a voté, révéler</button>`, "#B7F0E4");
}
actions.impreveal = () => {
  haptic(2);
  render(`<span class="label">Révélation</span><h1 class="title pop">${esc(I.names[I.imp])} était l’imposteur</h1>
  <div class="card col10"><span class="label">Le mot était</span><span class="word">${esc(I.word)}</span><span class="small">Catégorie : ${I.cat}</span></div>
  <div class="grow"></div><button class="btn dark big" data-act="impstart">Nouvelle manche</button><button class="link" data-act="home">Retour au quiz</button>`, "#B7F0E4");
};

actions.reload = () => { readNames(); saveSettings(); location.reload(); };
home();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claudeusercontent.com")) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!had || updateReady) return; updateReady = true; if (document.querySelector(".top")) { readNames(); home(); } });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((r) => document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {});
}
