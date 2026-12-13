// L'herbier : toutes les cartes, avec recherche et tri.
import { el, pluriel } from "./commun.js";
import { listerCartes, compter } from "../logique/herbier.js";

const NIVEAUX = { bronze: "Bronze", argent: "Argent", or: "Or" };
const TRIS = [["date", "Date"], ["niveau", "Niveau"], ["alpha", "A → Z"]];
const etatVue = { tri: "date", recherche: "" };

function dateCourte(jour) {
  const [a, m, j] = jour.split("-").map(Number);
  return new Date(a, m - 1, j).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

export function dessiner(app) {
  const n = compter(app.etat);
  const grille = el("div", { class: "grille" });
  const vide = el("div");

  function remplir() {
    const cartes = listerCartes(app.etat, etatVue);
    grille.replaceChildren(...cartes.map(c => el("button", { class: "fiche-carte", onclick: () => app.aller("fiche", { mot: c.mot }) },
      el("div", { class: "m" }, c.mot),
      el("div", { class: "d" }, el("span", { class: `pastille ${c.niveau}` }, NIVEAUX[c.niveau]), " · ", dateCourte(c.cueilli)))));
    vide.replaceChildren(n.total === 0
      ? el("p", { class: "vide" }, "Ton herbier est vide. Lance le rituel du jour pour cueillir tes premiers mots.")
      : cartes.length === 0 ? el("p", { class: "vide" }, "Aucun mot ne correspond.") : "");
  }

  const recherche = el("input", { class: "recherche", type: "search", placeholder: "Chercher un mot…", value: etatVue.recherche,
    "aria-label": "Chercher un mot", oninput: e => { etatVue.recherche = e.target.value; remplir(); } });
  const tris = TRIS.map(([cle, nom]) => el("button", { class: `tri${etatVue.tri === cle ? " actif" : ""}`, onclick: () => {
    etatVue.tri = cle; tris.forEach(t => t.classList.toggle("actif", t === tris[TRIS.findIndex(x => x[0] === cle)])); remplir();
  } }, nom));
  remplir();

  return el("div", {},
    el("div", { class: "entete" }, el("button", { class: "icone retour", onclick: () => app.aller("accueil") }, "← Accueil"),
      el("span", { class: "doux" }, pluriel(n.total, "mot"))),
    el("h1", { class: "accueil-titre", style: "margin-top:10px" }, "Herbier"),
    el("div", { class: "totaux" },
      el("span", { class: "pastille or" }, `${n.or} or`), el("span", { class: "pastille argent" }, `${n.argent} argent`),
      el("span", { class: "pastille bronze" }, `${n.bronze} bronze`)),
    n.total ? recherche : null, n.total ? el("div", { class: "tris" }, tris) : null,
    grille, vide);
}
