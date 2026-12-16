// Fiche d'un mot de l'herbier.
import { el, pluriel, autresSens } from "./commun.js";
import { indiceSepare, sensDuMot } from "../logique/bluff.js";
import { ecartJours } from "../logique/dates.js";

const NIVEAUX = { bronze: "Bronze", argent: "Argent", or: "Or" };

export function dessiner(app, { mot, depuis } = {}) {
  const carte = app.etat.cartes[mot];
  const riche = app.donnees.richesParMot.get(mot);
  const entree = app.donnees.index.parMot.get(mot);
  const verte = depuis === "verte";
  const retour = el("div", { class: "entete" }, el("button", { class: "icone retour", onclick: () => app.aller(verte ? "verte" : "herbier") },
    verte ? "← Langue verte" : "← Herbier"), el("span"));
  if (!carte && !(verte && riche)) return el("div", {}, retour, el("p", { class: "vide" }, "Ce mot n'est pas dans ton herbier."));
  if (!carte) return el("div", {}, retour, ...corpsRiche(riche, null));

  const dans = ecartJours(app.aujourdhui(), carte.du);
  const prochaine = dans <= 0 ? "à revoir aujourd'hui" : dans === 1 ? "demain" : `dans ${pluriel(dans, "jour")}`;
  const statut = el("p", { class: "doux" }, el("span", { class: `pastille ${carte.niveau}` }, NIVEAUX[carte.niveau]),
    ` · prochaine révision ${prochaine}`, carte.type === "simple" ? " · Mot cueilli · jusqu'à l'argent" : "");

  if (!riche) {
    return el("div", {}, retour, el("h1", { class: "mot", style: "margin-top:16px" }, mot),
      el("div", { class: "nature" }, entree?.nature || ""), statut,
      el("div", { class: "panneau" }, el("p", {}, entree?.definition || "Définition indisponible.")));
  }
  return el("div", {}, retour, ...corpsRiche(riche, statut));
}

function corpsRiche(riche, statut) {
  const sens = sensDuMot(riche);
  const exemples = riche.exemples.filter((_, i) => i === 0 || i >= sens.nombre);
  return [
    el("h1", { class: "mot", style: "margin-top:16px" }, riche.mot),
    el("div", { class: "nature" }, `${riche.nature} · ${riche.registre}`), statut,
    el("div", { class: "panneau" }, el("p", {}, sens.principal), el("p", { class: "doux" }, riche.etymologie)),
    el("div", { class: "panneau" }, el("p", { class: "titre" }, exemples.length === 1 ? "Exemple" : "Exemples"),
      el("ul", {}, exemples.map(x => el("li", { class: "exemple" }, x)))),
    sens.autres.length ? el("div", { class: "panneau" }, autresSens(riche)) : null,
    el("div", { class: "panneau" }, el("p", { class: "titre" }, indiceSepare(riche) ? "À comparer" : "Les voisins"),
      el("ul", {}, riche.voisins.map(v => el("li", {}, el("strong", {}, v.mot), " : ", v.nuance)))),
    riche.piege ? el("div", { class: "panneau" }, el("p", { class: "titre" }, "⚠️ Piège"), el("p", {}, riche.piege)) : null];
}
