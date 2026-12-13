// Mode libre : Bluff à volonté sur tout le lexique, avec un bouton pour cueillir les mots qui plaisent.
import { el } from "./commun.js";
import { creerRng, bluffSimple } from "../logique/bluff.js";
import { cueillir } from "../logique/herbier.js";

const session = { bons: 0, total: 0 };          // compteur de la session, non sauvegardé
let rng = creerRng(Date.now());

function tirerMot(lexique) {
  for (let i = 0; i < 40; i++) {
    const e = lexique[Math.floor(rng() * lexique.length)];
    if (e.zipf >= 1.5 && e.zipf <= 3.5) return e;
  }
  return lexique[Math.floor(rng() * lexique.length)];
}

export function dessiner(app) {
  const { lexique, index } = app.donnees;
  const entree = tirerMot(lexique);
  const b = bluffSimple(entree, index, rng);
  const zone = el("div");
  const boutons = b.options.map((texte, i) => el("button", { class: "option", onclick: () => choisir(i) }, texte));

  function choisir(i) {
    const reussi = i === b.bonne;
    session.total++; if (reussi) session.bons++;
    boutons.forEach((x, j) => { x.disabled = true; x.classList.add(j === b.bonne ? "juste" : j === i ? "faux" : "eteinte"); });
    compteur.textContent = `${session.bons} / ${session.total}`;
    const deja = entree.mot in app.etat.cartes;
    const cueille = el("button", { class: "bouton secondaire", disabled: deja, onclick: () => {
      app.maj(cueillir(app.etat, entree, app.aujourdhui()), { redessiner: false });
      cueille.textContent = "Cueilli ✓"; cueille.disabled = true;
    } }, deja ? "Dans l'herbier" : "Cueillir 🌿");
    zone.replaceChildren(
      el("div", { class: "panneau" },
        el("div", { class: `verdict ${reussi ? "ok" : "ko"}` }, reussi ? "Bien vu !" : "Raté !"),
        el("p", {}, el("span", { class: "titre" }, entree.mot), " : ", entree.definition)),
      el("div", { class: "actions rangee" }, cueille, el("button", { class: "bouton", onclick: () => app.redessiner() }, "Suivant")));
  }

  const compteur = el("span", { class: "doux" }, session.total ? `${session.bons} / ${session.total}` : "");
  return el("div", { style: "display:flex;flex-direction:column;flex:1" },
    el("div", { class: "entete" }, el("button", { class: "icone retour", onclick: () => app.aller("accueil") }, "← Accueil"), compteur),
    el("div", { class: "libelle" }, "Mode libre · une seule est vraie"),
    el("h1", { class: "mot" }, entree.mot),
    el("div", { class: "nature" }, entree.nature),
    el("div", { class: "options" }, boutons),
    zone,
    el("div", { class: "bas" }, el("p", { class: "doux centre", style: "margin:0" },
      "Les mots du mode libre ne comptent pas, sauf si tu les cueilles.")));
}
