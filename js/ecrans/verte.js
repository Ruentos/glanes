// Langue verte : dictionnaire de mots et expressions, consultable librement.
import { options } from "./rituel.js";
import { melanger, bluffRiche, positions, placer } from "../logique/bluff.js";
import { el, pluriel, autresSens } from "./commun.js";
import { listerVerts, categories, estVert } from "../logique/verte.js";

const etatVue = { recherche: "", categorie: "" };

export function dessiner(app, { partie } = {}) {
  if (partie) return jouer(app, partie);
  const total = app.donnees.riches.filter(estVert).length;
  const compteur = el("span", { class: "doux", "aria-live": "polite" });
  const liste = el("div", { class: "grille" });
  const vide = el("div");

  function remplir() {
    const mots = listerVerts(app.donnees.riches, etatVue.recherche, etatVue.categorie);
    compteur.textContent = mots.length === total ? pluriel(total, "entrée") : mots.length + " / " + total;
    liste.replaceChildren(...mots.map(r => el("button", { class: "fiche-carte", onclick: () => app.aller("fiche", { mot: r.mot, depuis: "verte" }) },
      el("div", { class: "m" }, r.mot),
      el("div", { class: "d" }, r.definition))));
    vide.replaceChildren(mots.length ? "" : el("p", { class: "vide" }, total ? "Aucun mot ne correspond." : "Pas encore de mots ici."));
  }

  const recherche = el("input", { class: "recherche", type: "search", placeholder: "Chercher un mot…", value: etatVue.recherche,
    "aria-label": "Chercher un mot", oninput: e => { etatVue.recherche = e.target.value; remplir(); } });
  remplir();

  return el("div", {},
    el("div", { class: "entete" }, el("button", { class: "icone retour", onclick: () => app.aller("accueil") }, "← Accueil"),
      compteur),
    el("h1", { class: "accueil-titre", style: "margin-top:10px" }, "Langue verte"),
    el("p", { class: "accueil-sous" }, "Jurons, insultes, argot et expressions grivoises."),
    el("div", { class: "actions" }, el("button", { class: "bouton", onclick: () => lancer(app) }, "Jouer au Bluff · 5 mots")),
    el("h2", {}, "Dictionnaire"),
    recherche,
    el("select", { class: "recherche", "aria-label": "Catégorie",
      onchange: e => { etatVue.categorie = e.target.value; remplir(); } },
      el("option", { value: "" }, "Toutes les catégories"),
      Object.keys(categories).map(c => el("option", { selected: c === etatVue.categorie }, c))),
    liste, vide);
}

function lancer(app) {
  const mots = melanger(app.donnees.riches.filter(estVert), Math.random).slice(0, 5);
  app.aller("verte", { partie: { mots, places: positions(Math.random), i: 0, score: 0 } });
}

function jouer(app, partie) {
  const { mots, places, i, score } = partie;
  const retour = () => app.aller("verte");
  const compteur = el("span", { class: "doux", "aria-live": "polite" }, `Score · ${score} / ${i}`);
  const entete = el("div", { class: "entete" },
    el("button", { class: "icone retour", onclick: retour }, "← Langue verte"), compteur);
  if (i === mots.length) return el("div", {}, entete,
    el("h1", { class: "mot" }, "Manche terminée"),
    el("p", { class: "centre" }, `Bonnes réponses · ${score} / ${i}`),
    el("div", { class: "actions" },
      el("button", { class: "bouton", onclick: () => lancer(app) }, "Rejouer"),
      el("button", { class: "bouton secondaire", onclick: retour }, "Dictionnaire")));
  const r = mots[i];
  const b = placer(bluffRiche(r, Math.random), places[i]);
  const zone = el("div", { "aria-live": "polite" });
  const choix = options(b.options, b.bonne, ok => {
    const points = score + Number(ok);
    compteur.textContent = `Score · ${points} / ${i + 1}`;
    const suite = () => app.aller("verte", { partie: { ...partie, i: i + 1, score: points } });
    zone.replaceChildren(el("div", { class: "panneau" },
      el("div", { class: ok ? "verdict ok" : "verdict ko" }, ok ? "Bien vu !" : "Raté !"),
      el("p", {}, el("strong", {}, r.mot), " · ", b.options[b.bonne]),
      el("p", { class: "exemple" }, `« ${r.exemples[0]} »`),
      el("p", { class: "doux" }, r.etymologie), autresSens(r)),
      el("div", { class: "actions" }, el("button", { class: "bouton", onclick: suite },
        i + 1 === mots.length ? "Voir le bilan" : "Suivant")));
  });
  return el("div", {}, entete,
    el("div", { class: "libelle" }, `Bluff · Langue verte · ${i + 1} / ${mots.length}`),
    el("h1", { class: "mot" }, r.mot),
    el("div", { class: "nature" }, `${r.nature} · ${r.registre}`), choix, zone);
}
