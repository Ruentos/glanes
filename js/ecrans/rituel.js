// Écrans du rituel : Bluff, mot juste, rappel, fin, défi d'écriture, tour bonus.
import { el, hash, pluriel, autresSens } from "./commun.js";
import { rituelDuJour, repondre, validerDefi, repondreBonus, marquerJourVide } from "../logique/rituel.js";
import { placer, positions, creerRng, bluffRiche, bluffSimple, motJuste, indiceSepare, sensDuMot } from "../logique/bluff.js";
import { contientMot } from "../logique/texte.js";
import { serieAffichee } from "../logique/serie.js";

const NIVEAUX = { bronze: "Bronze", argent: "Argent", or: "Or" };

export function dessiner(app, params = {}) {
  if (params.bonus) return dessinerBonus(app);
  const jour = app.aujourdhui();
  const r = rituelDuJour(app.etat, app.donnees.riches, jour);
  if (app.etat.rituel !== r) app.maj({ ...app.etat, rituel: r }, { redessiner: false }); // pour reprendre plus tard

  if (r.etapes.length === 0) {
    app.maj(marquerJourVide(app.etat, jour), { redessiner: false });
    return rienDeNeuf(app);
  }
  if (r.fini) return fin(app, r, jour);
  const etape = r.etapes[r.index];
  const places = positions(creerRng(hash(jour + "|rituel")));
  const progression = { index: r.index, total: r.etapes.length, place: places[r.index] };
  if (etape.type === "motjuste") return carteMotJuste(app, etape.mot, jour, progression);
  return carteBluff(app, {
    mot: etape.mot, jour, progression,
    libelle: etape.type === "rappel" ? "Rappel · tu te souviens ?" : "Le Bluff · une seule est vraie",
    repondre: reussi => repondre(app.etat, app.aujourdhui(), reussi),
    suivant: "Suivant",
  });
}

// ---------- briques communes ----------

function haut(app, titre) {
  return el("div", { class: "entete" },
    el("button", { class: "icone retour", onclick: () => app.aller("accueil") }, "← Accueil"),
    el("span", { class: "doux" }, titre));
}

function bas({ index, total }) {
  return el("div", { class: "bas" },
    el("div", { class: "barre" }, el("i", { style: `width:${Math.round((index / total) * 100)}%` })),
    el("div", { class: "pied" }, el("span", {}, `Carte ${index + 1} / ${total}`), el("span", {}, "Rituel du jour")));
}

function verdict(reussi) {
  return el("div", { class: `verdict ${reussi ? "ok" : "ko"}` }, reussi ? "Bien vu !" : "Raté, mais tu le sais maintenant.");
}

// Affiche des options ; au toucher, marque la bonne et la mauvaise, puis appelle surChoix(reussi).
export function options(liste, bonne, surChoix) {
  const boutons = liste.map((texte, i) => el("button", { class: "option", onclick: () => choisir(i) }, texte));
  function choisir(i) {
    boutons.forEach((b, j) => {
      b.disabled = true;
      if (j === bonne) b.classList.add("juste");
      else if (j === i) b.classList.add("faux");
      else b.classList.add("eteinte");
    });
    surChoix(i === bonne);
  }
  return el("div", { class: "options" }, boutons);
}

// ---------- carte Bluff (mot nouveau, rappel, bonus) ----------

function carteBluff(app, { mot, jour, progression, libelle, repondre: calculer, suivant, extra }) {
  const { richesParMot, index } = app.donnees;
  const riche = richesParMot.get(mot);
  const entree = riche ? null : index.parMot.get(mot);
  const rng = creerRng(hash(`${jour}|${mot}|${libelle}`));
  const zone = el("div");

  if (!riche && !entree) {        // mot disparu du lexique : on le compte comme vu
    return el("div", {}, haut(app, libelle), el("p", { class: "vide" }, `Le mot « ${mot} » n'est plus dans le lexique.`),
      el("button", { class: "bouton", onclick: () => { app.maj(calculer(true)); } }, suivant));
  }
  const b = placer(riche ? bluffRiche(riche, rng) : bluffSimple(entree, index, rng), progression?.place);
  const nature = riche ? `${riche.nature} · ${riche.registre}` : entree.nature;

  const opts = options(b.options, b.bonne, reussi => {
    const nouvel = calculer(reussi);
    if (nouvel === app.etat) { app.aller("accueil"); return; }   // le jour a changé entre-temps
    app.maj(nouvel, { redessiner: false });
    const panneau = el("div", { class: "panneau" }, verdict(reussi),
      el("p", {}, el("span", { class: "titre" }, mot), " : ", b.options[b.bonne]));
    if (riche) {
      const exemple = indiceSepare(riche) && sensDuMot(riche).nombre === 1 ? 1 : 0;
      panneau.append(el("p", { class: "doux" }, riche.etymologie), el("p", { class: "exemple" }, `« ${riche.exemples[exemple]} »`));
    }
    const complement = autresSens(riche || entree);
    if (complement) panneau.append(complement);
    zone.replaceChildren(panneau, el("div", { class: "actions" },
      el("button", { class: "bouton", onclick: () => app.redessiner() }, suivant), extra || null));
  });

  return el("div", { style: "display:flex;flex-direction:column;flex:1" },
    haut(app, progression ? "" : libelle),
    el("div", { class: "libelle" }, libelle),
    el("h1", { class: "mot" }, mot),
    el("div", { class: "nature" }, nature),
    opts, zone,
    progression ? bas(progression) : null);
}

// ---------- carte mot juste ----------

function carteMotJuste(app, mot, jour, progression) {
  const riche = app.donnees.richesParMot.get(mot);
  if (!riche) return el("div", {}, el("button", { class: "bouton", onclick: () => app.maj(repondre(app.etat, jour, true)) }, "Suivant"));
  const m = placer(motJuste(riche, 0, creerRng(hash(`${jour}|${mot}|motjuste`))), progression.place);
  const avecIndice = indiceSepare(riche);
  const zone = el("div");
  const opts = options(m.options, m.bonne, reussi => {
    const nouvel = repondre(app.etat, app.aujourdhui(), reussi);
    if (nouvel === app.etat) { app.aller("accueil"); return; }
    app.maj(nouvel, { redessiner: false });
    zone.replaceChildren(
      el("div", { class: "panneau" }, verdict(reussi), el("p", {}, avecIndice ? m.avant + m.options[m.bonne] + m.apres : m.explication),
        autresSens(riche),
        el("p", { class: "titre" }, avecIndice ? "À comparer" : "Les voisins"),
        el("ul", {}, riche.voisins.map(v => el("li", {}, el("strong", {}, v.mot), " : ", v.nuance)))),
      el("div", { class: "actions" }, el("button", { class: "bouton", onclick: () => app.redessiner() }, "Suivant")));
  });
  return el("div", { style: "display:flex;flex-direction:column;flex:1" },
    haut(app, ""),
    el("div", { class: "libelle" }, "Le mot juste"),
    el("p", { class: "phrase" }, m.avant, el("span", { class: "plat" }, avecIndice ? "____" : m.plat), m.apres),
    el("p", { class: "doux", style: "margin:0 0 12px" }, avecIndice ? "Indice · " + sensDuMot(riche).principal : "Quel mot remplace le mieux l'expression surlignée ?"),
    opts, zone, bas(progression));
}

// ---------- fin du rituel et défi ----------

function rienDeNeuf(app) {
  return el("div", { class: "centre" }, haut(app, ""),
    el("div", { class: "grand" }, "🌙"),
    el("h2", {}, "Rien de neuf aujourd'hui"),
    el("p", { class: "doux" }, "Tous tes mots sont à jour. Reviens demain, ou joue au mode libre."),
    el("div", { class: "actions" },
      el("button", { class: "bouton", onclick: () => app.aller("libre") }, "Mode libre"),
      el("button", { class: "bouton secondaire", onclick: () => app.aller("accueil") }, "Accueil")));
}

function fin(app, r, jour) {
  const mots = [...new Set(r.etapes.map(e => e.mot))];
  const serie = serieAffichee(app.etat.serie, jour);
  const blocs = [
    haut(app, ""),
    el("div", { class: "centre" },
      el("div", { class: "grand" }, "🎉"),
      el("h2", {}, "Rituel terminé"),
      el("p", {}, `Bonnes réponses · ${r.etapes.filter(e => e.reussi).length} / ${r.etapes.length}`),
      el("p", { class: "doux" }, `🔥 ${pluriel(serie, "jour")} d'affilée`)),
    el("ul", { class: "resume" }, mots.map(m => {
      const c = app.etat.cartes[m];
      return el("li", {}, el("span", { class: "m" }, m), c ? el("span", { class: `pastille ${c.niveau}` }, NIVEAUX[c.niveau]) : null);
    })),
    el("p", { class: "doux" }, "Bronze dès la découverte, argent après un rappel ou un Mot juste réussi, or après un défi d’écriture validé."),
  ];
  if (r.defi.mot && !r.defi.fait) blocs.push(defi(app, r.defi.mot, jour));
  else if (r.defi.mot) blocs.push(el("p", { class: "doux centre" }, "✍️ Défi d'écriture relevé."));
  blocs.push(el("div", { class: "actions" },
    r.bonus.length ? el("button", { class: "bouton secondaire", onclick: () => app.aller("bonus") }, "🎁 Tour bonus") : null,
    el("button", { class: r.defi.mot && !r.defi.fait ? "lien" : "bouton", onclick: () => app.aller("accueil") },
      r.defi.mot && !r.defi.fait ? "Plus tard" : "Retour à l'accueil")));
  return el("div", {}, blocs);
}

function defi(app, mot, jour) {
  const riche = app.donnees.richesParMot.get(mot);
  if (!riche) return null;
  const texte = el("textarea", { placeholder: `Écris une phrase avec « ${mot} »…`, "aria-label": "Ta phrase" });
  const avert = el("div");
  const zone = el("div");
  let averti = false;
  const valider = el("button", { class: "bouton", disabled: true, onclick: () => {
    if (!averti && !contientMot(texte.value, mot)) {
      averti = true;
      avert.replaceChildren(el("p", { class: "avert" }, `Je ne retrouve pas « ${mot} » dans ta phrase. Tu es sûr ?`));
      valider.textContent = "Valider quand même";
      return;
    }
    texte.readOnly = true;
    valider.remove();
    avert.replaceChildren();
    zone.replaceChildren(
      el("div", { class: "panneau" }, el("p", { class: "titre" }, "Compare avec ces exemples :"),
        el("ul", {}, riche.defi.exemples.map(x => el("li", { class: "exemple" }, x)))),
      el("p", { class: "doux" }, "Ta phrase emploie-t-elle le mot correctement ?"),
      el("div", { class: "actions rangee" },
        el("button", { class: "bouton", onclick: () => app.maj(validerDefi(app.etat, app.aujourdhui(), true)) }, "Juste ✓"),
        el("button", { class: "bouton secondaire", onclick: () => app.maj(validerDefi(app.etat, app.aujourdhui(), false)) }, "À revoir")));
  } }, "Valider ma phrase");
  texte.addEventListener("input", () => { valider.disabled = !texte.value.trim(); });

  return el("div", { class: "panneau", style: "margin-top:20px" },
    el("div", { class: "libelle", style: "margin-top:0" }, "Défi d'écriture · facultatif"),
    el("p", { class: "doux" }, "Le seul moyen de dorer une carte : employer le mot toi-même."),
    el("h2", { class: "mot", style: "font-size:30px;margin:6px 0" }, mot),
    el("p", {}, riche.defi.consigne),
    texte, avert,
    el("div", { class: "actions" }, valider), zone);
}

// ---------- tour bonus ----------

function dessinerBonus(app) {
  const jour = app.aujourdhui();
  const bonus = app.etat.rituel?.jour === jour ? app.etat.rituel.bonus : [];
  if (!bonus.length) {
    return el("div", { class: "centre" }, haut(app, ""), el("div", { class: "grand" }, "✨"),
      el("h2", {}, "Tout est à jour"), el("p", { class: "doux" }, "Plus aucun mot à revoir aujourd'hui."),
      el("div", { class: "actions" }, el("button", { class: "bouton", onclick: () => app.aller("accueil") }, "Retour à l'accueil")));
  }
  const mot = bonus[0];
  return carteBluff(app, {
    mot, jour, progression: null, libelle: "Tour bonus",
    repondre: reussi => repondreBonus(app.etat, mot, reussi, app.aujourdhui()),
    suivant: bonus.length > 1 ? "Encore une ?" : "Terminer",
    extra: el("button", { class: "lien", onclick: () => app.aller("accueil") }, "J'arrête là"),
  });
}
