// ───────── L’Imposteur (règles d’Undercover) ─────────
const PAIRES = `Pizza/Quiche|Croissant/Brioche|Sushi/Nem|Crêpe/Gaufre|Raclette/Fondue|Frites/Chips|Ketchup/Mayonnaise|Thé/Café|Vin/Bière|Champagne/Cidre|Beurre/Margarine|Miel/Confiture|Fraise/Framboise|Citron/Orange|Pomme/Poire|Tomate/Poivron|Carotte/Navet|Sel/Sucre|Riz/Semoule|Hamburger/Kebab|Lasagnes/Ravioli|Glace/Yaourt|Chocolat/Caramel|Macaron/Cookie|Saumon/Thon|Huître/Moule|Camembert/Comté|Baguette/Biscotte|Soupe/Purée|Pastèque/Melon|Jambon/Saucisson|Moutarde/Vinaigre|Chewing-gum/Bonbon|Pierogi/Gnocchi|Popcorn/Cacahuète|Smoothie/Milkshake
Chien/Loup|Chat/Tigre|Cheval/Âne|Mouton/Chèvre|Dauphin/Requin|Baleine/Orque|Pingouin/Pélican|Aigle/Vautour|Abeille/Guêpe|Papillon/Libellule|Araignée/Scorpion|Grenouille/Crapaud|Crocodile/Lézard|Lapin/Hamster|Ours/Panda|Girafe/Zèbre|Singe/Gorille|Poule/Canard|Serpent/Ver de terre|Escargot/Limace|Vache/Bison|Souris/Écureuil|Moustique/Mouche|Hérisson/Porc-épic|Tortue/Hippopotame|Perroquet/Pigeon
Train/Métro|Avion/Hélicoptère|Bateau/Sous-marin|Vélo/Trottinette|Voiture/Camion|Moto/Scooter|Taxi/Bus|Valise/Sac à dos|Hôtel/Camping|Plage/Piscine|Mer/Lac|Montagne/Volcan|Forêt/Jungle|Désert/Savane|Pont/Tunnel|Château/Palais|Église/Mosquée|Musée/Bibliothèque|Cinéma/Théâtre|Restaurant/Cantine|Prison/Hôpital|École/Université|Boulangerie/Pâtisserie|Pharmacie/Supermarché|Zoo/Cirque|Carte postale/Selfie|Passeport/Permis de conduire|Aéroport/Gare|Ferme/Jardin|Ascenseur/Escalier|Paris/Londres|Italie/Espagne|Pologne/Allemagne|Tour Eiffel/Statue de la Liberté
Canapé/Fauteuil|Lit/Hamac|Oreiller/Couette|Douche/Baignoire|Frigo/Congélateur|Four/Micro-ondes|Fourchette/Cuillère|Assiette/Bol|Verre/Tasse|Balai/Aspirateur|Bougie/Ampoule|Miroir/Fenêtre|Porte/Portail|Clé/Cadenas|Savon/Shampoing|Brosse à dents/Peigne|Serviette/Peignoir|Lunettes/Loupe|Montre/Réveil|Bague/Collier|Parapluie/Imperméable|Écharpe/Bonnet|Gants/Moufles|Chaussettes/Collants|Baskets/Sandales|Jupe/Robe|Jean/Short|Pull/Manteau|Cravate/Nœud papillon|Ceinture/Bretelles|Stylo/Crayon|Livre/Magazine|Gomme/Ciseaux|Marteau/Tournevis|Téléphone/Tablette|Ordinateur/Télévision|Casque audio/Enceinte|Appareil photo/Jumelles|Calculatrice/Télécommande|Tapis/Rideau|Allumette/Briquet
Guitare/Violon|Piano/Accordéon|Tambour/Trompette|Football/Rugby|Tennis/Badminton|Ski/Snowboard|Natation/Plongée|Boxe/Judo|Bowling/Pétanque|Surf/Planche à voile|Escalade/Randonnée|Danse/Gymnastique|Basket/Volley|Patin à glace/Luge|Échecs/Dames|Poker/Loto|Puzzle/Lego|Karaoké/Concert|Harry Potter/Merlin|Batman/Superman|Sirène/Fée|Vampire/Zombie|Fantôme/Squelette|Pirate/Viking|Chevalier/Samouraï|Roi/Président|Princesse/Sorcière|Ange/Diable|Robot/Extraterrestre|Dragon/Dinosaure|Astérix/Lucky Luke|Instagram/TikTok|Netflix/YouTube
Médecin/Infirmier|Pompier/Policier|Boulanger/Boucher|Professeur/Moniteur|Coiffeur/Barbier|Avocat/Juge|Acteur/Mannequin|Chanteur/Musicien|Facteur/Livreur|Pilote/Astronaute|Clown/Magicien|Plombier/Électricien|Dentiste/Vétérinaire|Peintre/Sculpteur
Noël/Anniversaire|Père Noël/Saint Nicolas|Sapin/Cactus|Bonhomme de neige/Épouvantail|Guirlande/Banderole|Cadeau/Surprise|Neige/Pluie|Soleil/Lune|Étoile/Planète|Orage/Tornade|Été/Printemps|Rose/Tulipe|Arc-en-ciel/Feu d’artifice|Mariage/Baptême|Vacances/Week-end|Sieste/Grasse matinée|Baiser/Câlin|Rire/Sourire|Rêve/Cauchemar|Larme/Transpiration|Barbe/Moustache|Tatouage/Piercing|Rouge à lèvres/Vernis à ongles|Parfum/Déodorant|Sauna/Jacuzzi`.split(/[|\n]/).map((p) => p.split("/"));
const SPECIAUX = {
  deesse: { n: "Déesse de la Justice", min: 3, txt: "Connue de tous. En cas d’égalité, elle choisit qui sort, même éliminée." },
  meme: { n: "Mister Mime", min: 3, txt: "À chaque tour, un joueur au hasard décrit son mot en gestes, sans parler." },
  fantome: { n: "Fantômes", min: 3, txt: "Les éliminés continuent à débattre et à voter." },
  fou: { n: "Joyeux Fou", min: 3, txt: "Secret. S’il est le premier éliminé au vote, il gagne 4 points." },
  amour: { n: "Amoureux", min: 5, txt: "Deux joueurs liés en secret. Si l’un sort, l’autre sort aussi." },
  venge: { n: "Vengeresse", min: 5, txt: "Secrète. Quand elle sort, elle peut emporter quelqu’un avec elle." },
  duel: { n: "Duellistes", min: 5, txt: "Deux joueurs en duel secret. Le premier éliminé perd 2 points, l’autre en gagne 2." },
};
const ROLES = { civil: "Civil", imp: "Imposteur", white: "Mister White" }, PTS = { civil: 2, imp: 10, white: 6 };
const MINT = "#B7F0E4", MINI = 3;
let I = null;
const impMax = (n) => Math.max(1, Math.floor((n - 1) / 2));
const impReco = (n) => (n >= 7 ? { u: 2, w: 1 } : n >= 5 ? { u: 1, w: 1 } : { u: 1, w: 0 });
function impConf() {
  const c = settings.imp = Object.assign({ u: 1, w: 0, mode: "reco", sp: {} }, settings.imp), n = settings.impNames.length;
  if (c.mode === "reco" || (c.mode === "main" && c.u + c.w > impMax(n))) { c.mode = "reco"; Object.assign(c, impReco(n)); }
  return c;
}

function impSetup() {
  if (!settings.impNames) settings.impNames = settings.mode === "solo" && settings.names.length >= 3 ? settings.names.slice() : [...settings.names.slice(0, 2), ""];
  const n = settings.impNames.length, c = impConf(), max = impMax(n), saved = store.get("imp", null), hasScores = Object.keys(store.get("impScores", {})).length > 0;
  const step = (k, lab, sub) => `<div class="row between"><div class="col2"><span class="b">${lab}</span><span class="small">${sub}</span></div><div class="row g10 step">
    <button class="btn sq" data-act="impstep" data-arg="${k}:-1" ${c[k] === 0 || c.u + c.w === 1 ? "disabled" : ""} aria-label="Moins : ${lab}">−</button><span class="answer cnt">${c[k]}</span>
    <button class="btn sq" data-act="impstep" data-arg="${k}:1" ${c.u + c.w >= max ? "disabled" : ""} aria-label="Plus : ${lab}">+</button></div></div>`;
  render(`<div class="row between"><span class="label">Autre jeu</span><button class="btn slim" data-act="home">Retour</button></div>
  <div class="col6"><h1 class="title">L’Imposteur</h1><p class="lead">Les civils ont le même mot. Les imposteurs ont un mot proche, sans le savoir. Mister White n’a rien et doit bluffer.</p></div>
  <div class="card col12"><span class="label">Joueurs, dans l’ordre de la table</span>${namesEditor(settings.impNames, "imp", false)}</div>
  <div class="card col12"><span class="label">Infiltrés</span><div class="seg two">
    <button class="btn seg-b ${c.mode !== "hasard" ? "on" : ""}" data-act="impmode" data-arg="reco">Je choisis</button>
    <button class="btn seg-b ${c.mode === "hasard" ? "on" : ""}" data-act="impmode" data-arg="hasard">Surprise</button></div>
    ${c.mode === "hasard" ? `<span class="small">Entre 1 et ${max} infiltré${max > 1 ? "s" : ""}, tirés au hasard. Personne ne connaît le nombre avant la fin.</span>`
    : `${step("u", "Imposteurs", "Un mot proche")}${step("w", "Mister White", "Aucun mot")}<span class="small">${c.mode === "reco" ? `Réglage conseillé à ${n} joueurs` : `Réglage perso`} : ${n - c.u - c.w} civils, ${max} infiltré${max > 1 ? "s" : ""} au maximum.</span>`}</div>
  <div class="card col12"><span class="label">Rôles spéciaux (en option)</span>
    ${Object.entries(SPECIAUX).map(([k, s]) => { const no = n < s.min; return `<button class="btn opt ${c.sp[k] && !no ? "on" : ""}" data-act="impsp" data-arg="${k}" aria-pressed="${!!c.sp[k] && !no}" ${no ? "disabled" : ""}><span class="b">${s.n}${no ? ` · dès ${s.min} joueurs` : ""}</span><span class="small">${s.txt}</span></button>`; }).join("")}</div>
  <div class="row center g10 wrap"><button class="link" data-act="imprules">Les règles</button>${hasScores ? `<button class="link" data-act="impscores">Classement</button>` : ""}${saved ? `<button class="link" data-act="impstart">Nouvelle manche</button>` : ""}</div>
  <div class="dock mint">${saved ? `<button class="btn dark big" data-act="impresume">Reprendre la manche</button>` : `<button class="btn dark big" data-act="impstart" ${n < MINI ? "disabled" : ""}>${n < MINI ? "Il faut 3 joueurs" : "Distribuer les mots"}</button>`}</div>`, MINT);
}
const impKeep = (fn) => { const y = window.scrollY; readList("imp", settings.impNames); fn(settings.imp); saveSettings(); impSetup(); window.scrollTo(0, y); };
actions.imp = () => { if (document.querySelector("[data-name]")) readNames(); impSetup(); saveSettings(); };
actions.impback = () => impSetup();
actions.impmode = (m) => impKeep((c) => { c.mode = m; });
actions.impstep = (a) => impKeep((c) => { const [k, d] = a.split(":"); c[k] += +d; c.mode = "main"; });
actions.impsp = (k) => impKeep((c) => { c.sp[k] = !c.sp[k]; });
actions.imprules = () => { readList("imp", settings.impNames); saveSettings(); render(`<div class="row between"><span class="label">Les règles</span><button class="btn slim" data-act="impback">Retour</button></div>
  <div class="card col10 rules">
  <p><b>Les mots :</b> chacun regarde son mot en secret. Personne ne sait s’il est civil ou imposteur. Seul Mister White sait qui il est.</p>
  <p><b>Décrire :</b> à tour de rôle, chacun décrit son mot en un mot ou une courte phrase, sans mentir et sans le dire. Mister White improvise.</p>
  <p><b>Débattre, puis voter :</b> tous en même temps, pointez quelqu’un du doigt. Le plus visé sort et son rôle est révélé. Les éliminés ne votent plus.</p>
  <p><b>Égalité :</b> ceux à égalité donnent un indice de plus et on revote. Encore égalité : tirage au sort.</p>
  <p><b>Mister White éliminé</b> a une chance de deviner le mot des civils. S’il trouve, il gagne tout de suite.</p>
  <p><b>Les civils gagnent</b> quand tous les infiltrés sont sortis. <b>Les infiltrés gagnent</b> quand il ne reste qu’un civil.</p>
  <p><b>Points :</b> civil 2, Mister White 6, imposteur 10. Le classement continue de manche en manche.</p></div>
  <div class="card col10 rules"><span class="label">Rôles spéciaux</span>${Object.values(SPECIAUX).map((s) => `<p><b>${s.n} :</b> ${s.txt}</p>`).join("")}</div>`, MINT); };

// ── Déroulé : I.s est l’écran en cours, sauvegardé à chaque étape
const IMP = {};
function impGo(s) { I.s = s; store.set("imp", s === "fin" ? null : I); IMP[s](); }
actions.impresume = () => { I = store.get("imp", null); if (!I) return impSetup(); impGo(I.s === "voir" ? "passe" : I.s); };
const alive = () => I.p.map((_, i) => i).filter((i) => !I.p[i].out);
const nom = (i) => esc(I.p[i].name);
const noms = (l) => l.map(nom).join(" et ");
const count = (r) => alive().filter((i) => I.p[i].role === r).length;
const pickList = (act, list) => `<div class="grid2 names">${list.map((i) => `<button class="btn" data-act="${act}" data-arg="${i}">${nom(i)}</button>`).join("")}</div>`;

function impDeal(names, c) {
  const n = names.length, max = impMax(n); let u = c.u, w = c.w;
  if (c.mode === "hasard") { const t = 1 + Math.floor(Math.random() * max); w = Math.floor(Math.random() * (Math.min(t, 2) + 1)); u = t - w; }
  const used = store.get("impUsed", []); let free = PAIRES.map((_, i) => i).filter((i) => !used.includes(PAIRES[i][0]));
  if (!free.length) { store.set("impUsed", []); free = PAIRES.map((_, i) => i); }
  const pair = PAIRES[rand(free)]; store.set("impUsed", [...store.get("impUsed", []), pair[0]]);
  const [mot, faux] = shuffle(pair), roles = shuffle(names.map((_, i) => (i < u ? "imp" : i < u + w ? "white" : "civil")));
  const G2 = { p: names.map((name, i) => ({ name, role: roles[i], out: false, bonus: 0 })), mot, faux, secret: c.mode === "hasard", k: 0, tour: 0, q: [], sp: {}, x: {} };
  let deck = shuffle(names.map((_, i) => i)), at = 0; const next = () => deck[at++ % n];
  for (const k in SPECIAUX) if (c.sp[k] && n >= SPECIAUX[k].min) {
    G2.x[k] = true;
    if (k === "amour" || k === "duel") G2.sp[k] = [next(), next()]; else if (k !== "meme" && k !== "fantome") G2.sp[k] = next();
  }
  return G2;
}
actions.impstart = () => {
  readList("imp", settings.impNames);
  const vus = {};
  settings.impNames = settings.impNames.map((x, i) => { let v = x || `Joueur ${i + 1}`, b = v, k = 2; while (vus[keyOf(v)]) v = `${b} ${k++}`; vus[keyOf(v)] = 1; return v; });
  if (settings.impNames.length < MINI) return impSetup();
  const c = impConf(); saveSettings();
  I = impDeal(settings.impNames, c);
  impGo("passe");
};

IMP.passe = () => {
  const re = I.re !== undefined, i = re ? I.re : I.k;
  render(`<span class="label">${re ? "Revoir son mot" : `Distribution ${I.k + 1}/${I.p.length}`}</span><h1 class="title">Passe le téléphone à ${nom(i)}</h1>
  <p class="lead">Les autres, on ne regarde pas.</p><div class="grow"></div><button class="btn dark big" data-act="impsee">Je suis ${nom(i)}, voir mon mot</button>`, MINT);
};
actions.impsee = () => impGo("voir");
IMP.voir = () => {
  const i = I.re !== undefined ? I.re : I.k, p = I.p[i], w = p.role === "white", sp = I.sp, autre = (l) => nom(l[0] === i ? l[1] : l[0]);
  const extra = [sp.amour && sp.amour.includes(i) && `<b>Amoureux :</b> tu es lié·e à ${autre(sp.amour)}. Si l’un sort, l’autre aussi.`, sp.duel && sp.duel.includes(i) && `<b>Duel :</b> ton adversaire est ${autre(sp.duel)}. Fais-le sortir avant toi.`,
    sp.venge === i && `<b>Vengeresse :</b> si tu sors, tu peux emporter quelqu’un.`, sp.fou === i && `<b>Joyeux Fou :</b> sois le premier éliminé au vote pour gagner 4 points.`].filter(Boolean);
  render(`<span class="label">${nom(i)}, à toi seul·e</span>
  <div class="card col10 secret">${w ? `<span class="label">Tu es</span><span class="word">Mister White</span>` : `<span class="label">Ton mot</span><span class="word">${esc(p.role === "imp" ? I.faux : I.mot)}</span>`}</div>
  <p class="lead">${w ? "Tu n’as pas de mot. Écoute, improvise, et essaie de deviner celui des civils." : "Civil ou imposteur ? Tu ne le sais pas. Écoute bien si les autres parlent de la même chose."}</p>
  ${extra.length ? `<div class="card col10 rules">${extra.map((x) => `<p>${x}</p>`).join("")}</div>` : ""}
  <div class="grow"></div><button class="btn dark big" data-act="impnext">J’ai vu, cacher</button>`, MINT);
};
actions.impnext = () => {
  if (I.re !== undefined) { delete I.re; return impGo("parle"); }
  I.k++; if (I.k < I.p.length) impGo("passe"); else impTour();
};
function impTour() {
  I.tour++; const a = alive();
  // un joueur au hasard commence, jamais Mister White
  I.first = rand(a.filter((i) => I.p[i].role !== "white" && (a.length < 4 || i !== I.first)));
  if (I.x.meme) I.mime = rand(a);
  I.tie = null; impGo("parle");
}
const reste = () => (I.secret ? "Nombre d’infiltrés secret" : `${[count("imp") && `${count("imp")} imposteur${count("imp") > 1 ? "s" : ""}`, count("white") && `${count("white")} Mister White`].filter(Boolean).join(" · ")}`);
IMP.parle = () => {
  const n = I.p.length, order = I.p.map((_, k) => (I.first + k) % n).filter((i) => !I.p[i].out);
  render(`<div class="row between"><span class="label nw">Tour ${I.tour}</span><span class="pill">${reste()}</span></div>
  <h1 class="title">${nom(I.first)} commence</h1><p class="lead">Chacun décrit son mot en un mot ou une courte phrase, sans le dire. Débattez, puis votez en pointant du doigt.</p>
  <div class="card col10"><span class="label">Ordre de parole</span><ol class="olist">${order.map((i) => `<li>${nom(i)}${I.x.meme && I.mime === i ? ` <span class="small b">· Mister Mime : en gestes !</span>` : ""}</li>`).join("")}</ol></div>
  ${I.x.deesse ? `<p class="small"><b>Déesse de la Justice :</b> ${nom(I.sp.deesse)} tranche les égalités.</p>` : ""}
  ${I.tour > 1 ? `<p class="small">${I.x.fantome ? "Fantômes : les éliminés débattent et votent aussi." : "Les éliminés ne votent plus."}</p>` : ""}
  <div class="row center g10"><button class="link" data-act="improvoir">Revoir un mot</button><button class="link" data-act="impstop">Arrêter</button></div>
  <div class="grow"></div><div class="dock mint"><button class="btn dark big" data-act="impvote">On a voté</button></div>`, MINT);
};
actions.improvoir = () => render(`<div class="col6"><span class="label">Mot oublié</span><h1 class="title">Qui veut revoir son mot ?</h1></div>${pickList("impre", alive())}<div class="grow"></div><button class="btn" data-act="impparle">Retour</button>`, MINT);
actions.impre = (i) => { I.re = +i; impGo("passe"); };
actions.impparle = () => impGo("parle");
actions.impstop = () => render(`<h1 class="title">Arrêter la manche ?</h1><p class="lead">Personne ne marque de points. Le classement est gardé.</p><div class="grow"></div>
  <button class="btn dark big" data-act="impstopok">Oui, arrêter</button><button class="btn big" data-act="impparle">Non, continuer</button>`, MINT);
actions.impstopok = () => { store.set("imp", null); impSetup(); };
actions.impvote = () => impGo("vote");
IMP.vote = () => render(`<div class="col6"><span class="label">Vote</span><h1 class="title">Qui a le plus de votes ?</h1></div>${pickList("impsel", alive())}
  <button class="btn" data-act="imptie">Égalité</button><div class="grow"></div><button class="link" data-act="impparle">Retour au débat</button>`, MINT);
actions.impsel = (i) => { I.sel = +i; render(`<h1 class="title">${nom(I.sel)} est éliminé·e ?</h1><p class="lead">Son rôle sera révélé à tout le monde.</p><div class="grow"></div>
  <button class="btn dark big" data-act="impout">Oui, révéler</button><button class="btn big" data-act="impvback">Non, revenir</button>`, MINT); };
actions.impvback = () => impGo(I.s);
actions.impout = () => { I.q = [{ i: I.sel, why: "vote" }]; impNextOut(); };
// Égalité
actions.imptie = () => { I.tie = []; impGo("egal"); };
IMP.egal = () => {
  render(`<div class="col6"><span class="label">Égalité</span><h1 class="title">Qui est à égalité ?</h1></div><div class="grid2 names">${alive().map((i) => `<button class="btn ${I.tie.includes(i) ? "dark" : ""}" data-act="imptog" data-arg="${i}" aria-pressed="${I.tie.includes(i)}">${nom(i)}</button>`).join("")}</div>
  <div class="grow"></div><button class="btn dark big" data-act="imptieok" ${I.tie.length < 2 ? "disabled" : ""}>${I.tie.length < 2 ? "Choisis au moins 2 joueurs" : "Valider"}</button><button class="link" data-act="impvote">Retour</button>`, MINT);
};
actions.imptog = (i) => { i = +i; I.tie = I.tie.includes(i) ? I.tie.filter((x) => x !== i) : [...I.tie, i]; IMP.egal(); $app.classList.remove("enter"); };
actions.imptieok = () => impGo("revote");
IMP.revote = () => { const d = I.x.deesse;
  render(`<div class="col6"><span class="label">${d ? "Déesse de la Justice" : "Égalité"}</span><h1 class="title">${d ? `${nom(I.sp.deesse)} tranche` : "On revote"}</h1></div>
  <p class="lead">${d ? "À elle seule de choisir qui sort." : `${noms(I.tie)} donnent chacun un indice de plus. Puis on revote, seulement entre eux.`}</p>${pickList("impsel", I.tie)}
  <div class="grow"></div>${d ? "" : `<button class="btn" data-act="impsort">Encore égalité : tirage au sort</button>`}<button class="link" data-act="imptie">Retour</button>`, MINT); };
actions.impsort = () => { I.sel = rand(I.tie); I.sort = true; actions.impout(); };

// ── Éliminations (vote, chagrin d’amour, vengeance), une par une
function impNextOut() {
  while (I.q.length && I.p[I.q[0].i].out) I.q.shift();
  if (!I.q.length) return impCheck();
  const e = I.q.shift(), p = I.p[e.i], notes = [], sp = I.sp;
  p.out = true;
  if (e.why === "vote" && !I.voted) { I.voted = true; if (sp.fou === e.i) { p.bonus += 4; notes.push(`Joyeux Fou : premier éliminé, ${nom(e.i)} gagne 4 points.`); } }
  if (sp.duel && sp.duel.includes(e.i) && !I.duelFini) { I.duelFini = true; const o = sp.duel[0] === e.i ? sp.duel[1] : sp.duel[0]; p.bonus -= 2; I.p[o].bonus += 2; notes.push(`Duel : ${nom(e.i)} perd 2 points, ${nom(o)} en gagne 2.`); }
  if (sp.amour && sp.amour.includes(e.i)) { const o = sp.amour[0] === e.i ? sp.amour[1] : sp.amour[0]; if (!I.p[o].out) { I.q.push({ i: o, why: "amour" }); notes.push(`Amoureux : ${nom(o)} va suivre.`); } }
  I.e = { ...e, notes, sort: !!I.sort }; I.sort = false;
  haptic(2); impGo("sorti");
}
IMP.sorti = () => { const e = I.e, p = I.p[e.i], w = p.role === "white";
  render(`<span class="label">${{ vote: e.sort ? "Tirage au sort" : "Éliminé·e au vote", amour: "Mort·e de chagrin", venge: "Emporté·e par la Vengeresse" }[e.why]}</span>
  <h1 class="title">${nom(e.i)} était…</h1><div class="card secret col10 pop role-${p.role}"><span class="word">${ROLES[p.role]}</span></div>
  ${e.notes.map((x) => `<p class="lead">${x}</p>`).join("")}<div class="grow"></div>
  <button class="btn dark big" data-act="impapres">${w ? "Deviner le mot des civils" : "Continuer"}</button>`, MINT); };
actions.impapres = () => (I.p[I.e.i].role === "white" ? impGo("devine") : impApres());
function impApres() {
  const enJeu = count("imp") + count("white") > 0;
  if (I.sp.venge === I.e.i && enJeu && alive().length) return impGo("venge");
  impNextOut();
}
IMP.venge = () => render(`<div class="col6"><span class="label">Vengeresse</span><h1 class="title">${nom(I.e.i)}, qui emportes-tu ?</h1></div>${pickList("impvenge", alive())}<div class="grow"></div><button class="btn" data-act="impvenge" data-arg="-1">Personne</button>`, MINT);
actions.impvenge = (i) => { if (+i >= 0) I.q.unshift({ i: +i, why: "venge" }); impNextOut(); };

const lettres = (s) => s.toLowerCase().replace(/œ/g, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/^(les?|la|l|une?|des?|du|d) /, "").replace(/(\w{3,})[sx]\b/g, "$1").replace(/ /g, "");
function ecart(a, b) { let r = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let prev = r[0]; r[0] = i; for (let j = 1; j <= b.length; j++) { const t = r[j]; r[j] = Math.min(r[j] + 1, r[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } } return r[b.length]; }
function devine(x, mot, faux) { const a = lettres(x), m = lettres(mot); if (a === m) return true; if (!a || a === lettres(faux)) return false; return ecart(a, m) <= (m.length > 8 ? 2 : m.length > 5 ? 1 : 0); }
IMP.devine = () => {
  render(`<div class="col6"><span class="label">Mister White</span><h1 class="title">${nom(I.e.i)}, quel est le mot des civils ?</h1></div><p class="lead">Une seule réponse. Les autres, pas d’indice.</p>
  <form class="col12" data-form="mw" autocomplete="off"><input id="mw" class="txt" maxlength="40" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Ta réponse" aria-label="Mot des civils"><button class="btn dark big" type="submit">Valider</button></form>
  <button class="link" data-act="imprate">Je ne sais pas</button>`, MINT);
  document.querySelector("[data-form=mw]").onsubmit = (ev) => { ev.preventDefault(); const el = document.getElementById("mw"), v = el.value.trim(); if (!v) return el.focus(); el.blur(); I.rep = v; if (devine(v, I.mot, I.faux)) { haptic(1); impFin("mw"); } else impGo("rate"); };
};
actions.imprate = () => { I.rep = ""; impGo("rate"); };
IMP.rate = () => render(`<span class="label">Mister White</span><h1 class="title">${I.rep ? `« ${esc(I.rep)} » : raté.` : "Pas de réponse."}</h1><p class="lead">Ce n’était pas le mot des civils.</p><div class="grow"></div><button class="btn dark big" data-act="imprsuite">Continuer</button>`, MINT);
actions.imprsuite = () => impApres();

function impCheck() {
  const c = count("civil"), inf = count("imp") + count("white");
  if (!inf) return impFin(c ? "civil" : "aucun");
  if (c <= 1) return impFin("inf");
  impGo("survie");
}
IMP.survie = () => render(`<span class="label">La partie continue</span><h1 class="title">${I.secret ? "Il reste au moins un infiltré" : `Encore ${reste().replace("·", "et")}`}</h1><p class="lead">${alive().length} joueurs en jeu. Nouveau tour, avec les mêmes mots.</p><div class="grow"></div><button class="btn dark big" data-act="imptour">Tour ${I.tour + 1}</button>`, MINT);
actions.imptour = () => impTour();
function impFin(how) {
  const imp = count("imp") > 0;
  I.win = I.p.map((p, i) => (how === "civil" ? p.role === "civil" : how === "mw" ? i === I.e.i : how === "inf" ? (p.role === "imp" ? imp : p.role === "white" && !p.out) : false));
  I.gain = I.p.map((p, i) => (I.win[i] ? PTS[p.role] : 0) + p.bonus);
  const sc = store.get("impScores", {});
  I.p.forEach((p, i) => { const k = keyOf(p.name), r = sc[k] || { name: p.name, pts: 0, n: 0, wins: 0 }; r.name = p.name; r.pts += I.gain[i]; r.n++; if (I.win[i]) r.wins++; sc[k] = r; });
  store.set("impScores", sc); I.how = how; haptic(2); impGo("fin");
}
IMP.fin = () => {
  const w = I.p.map((_, i) => i).filter((i) => I.win[i]), h = I.how, r = [...new Set(w.map((i) => I.p[i].role))];
  const t = h === "civil" ? "Les civils gagnent" : h === "mw" ? `${nom(w[0])} a trouvé le mot` : h === "aucun" ? "Personne ne gagne" : r.length > 1 ? "Les infiltrés gagnent" : r[0] === "white" ? (w.length > 1 ? "Les Mister White gagnent" : "Mister White gagne") : w.length > 1 ? "Les imposteurs gagnent" : "L’imposteur gagne";
  render(`<span class="label">Fin de la manche</span><h1 class="title pop">${t}</h1>
  <div class="grid2"><div class="card col6"><span class="label">Civils</span><span class="answer">${esc(I.mot)}</span></div><div class="card col6"><span class="label">Imposteurs</span><span class="answer">${esc(I.faux)}</span></div></div>
  <div class="card col10"><span class="label">Les rôles</span>${I.p.map((p, i) => `<div class="row between"><span class="b ell">${nom(i)}</span><span class="row g10"><span class="small">${ROLES[p.role]}</span><span class="answer pt">${I.gain[i] > 0 ? "+" : I.gain[i] < 0 ? "−" : ""}${Math.abs(I.gain[i])}</span></span></div>`).join("")}</div>
  ${impTable()}
  <div class="row center g10"><button class="link" data-act="impback">Changer les réglages</button><button class="link" data-act="home">Accueil</button></div>
  <div class="dock mint"><button class="btn dark big" data-act="impstart">Nouvelle manche</button></div>`, MINT);
};
function impTable() {
  const rows = Object.values(store.get("impScores", {})).sort((a, b) => b.pts - a.pts || b.wins - a.wins);
  return `<div class="card col10"><span class="label">Classement</span>${rows.map((r) => `<div class="row between"><span class="ell"><b>${1 + rows.filter((x) => x.pts > r.pts).length}. ${esc(r.name)}</b> <span class="small">· ${r.wins}/${r.n} gagnée${r.wins > 1 ? "s" : ""}</span></span><span class="answer pt">${String(r.pts).replace("-", "−")}</span></div>`).join("")}</div>`;
}
actions.impscores = () => { readList("imp", settings.impNames); saveSettings(); render(`<div class="row between"><span class="label">L’Imposteur</span><button class="btn slim" data-act="impback">Retour</button></div>${impTable()}<div class="grow"></div><button class="link" data-act="impzero">Remettre à zéro</button>`, MINT); };
actions.impzero = () => render(`<h1 class="title">Effacer ce classement ?</h1><p class="lead">Celui du quiz n’est pas touché.</p><div class="grow"></div><button class="btn dark big" data-act="impzerook">Oui, effacer</button><button class="btn big" data-act="impscores">Non, garder</button>`, MINT);
actions.impzerook = () => { store.set("impScores", {}); impSetup(); };

