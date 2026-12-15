// Langue verte : dictionnaire de mots et expressions, consultable librement.
import { el, pluriel } from "./commun.js";
import { listerVerts, categories, estVert } from "../logique/verte.js";

const etatVue = { recherche: "", categorie: "" };

export function dessiner(app) {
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
    recherche,
    el("select", { class: "recherche", "aria-label": "Catégorie",
      onchange: e => { etatVue.categorie = e.target.value; remplir(); } },
      el("option", { value: "" }, "Toutes les catégories"),
      Object.keys(categories).map(c => el("option", { selected: c === etatVue.categorie }, c))),
    liste, vide);
}
