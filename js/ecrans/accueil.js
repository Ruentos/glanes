import { el, pluriel } from "./commun.js";
import { rituelDuJour, marquerJourVide } from "../logique/rituel.js";
import { compter } from "../logique/herbier.js";
import { serieAffichee } from "../logique/serie.js";
import { estVert } from "../logique/verte.js";

export function dessiner(app) {
  const jour = app.aujourdhui();
  const { etat, donnees } = app;
  const rituel = rituelDuJour(etat, donnees.riches, jour);
  if (rituel.etapes.length === 0) {               // jour sans rien à jouer : la série est préservée
    const e2 = marquerJourVide({ ...etat, rituel }, jour);
    if (e2.serie !== etat.serie || etat.rituel !== rituel) app.maj(e2, { redessiner: false });
  }
  const n = compter(etat);
  const serie = serieAffichee(app.etat.serie, jour);

  let tuileRituel;
  if (rituel.fini) {
    tuileRituel = el("div", { class: "tuile" }, el("span", { class: "emoji" }, "✓"),
      el("div", {}, el("div", { class: "t" }, "Rituel fait"), el("div", { class: "s" }, "Reviens demain pour de nouveaux mots.")));
  } else if (rituel.etapes.length === 0) {
    tuileRituel = el("div", { class: "tuile" }, el("span", { class: "emoji" }, "🌙"),
      el("div", {}, el("div", { class: "t" }, "Rien de neuf aujourd'hui"), el("div", { class: "s" }, "Tous tes mots sont à jour. Le mode libre t'attend.")));
  } else {
    const restantes = rituel.etapes.slice(rituel.index);
    const nbRappels = restantes.filter(e => e.type === "rappel").length;
    const nbNouveaux = new Set(restantes.filter(e => e.type !== "rappel").map(e => e.mot)).size;
    const detail = [nbNouveaux && `${pluriel(nbNouveaux, "mot")} ${nbNouveaux > 1 ? "nouveaux" : "nouveau"}`, nbRappels && pluriel(nbRappels, "rappel")]
      .filter(Boolean).join(" + ");
    tuileRituel = el("button", { class: "tuile principale", onclick: () => app.aller("rituel") },
      el("span", { class: "emoji" }, "☀️"),
      el("div", {}, el("div", { class: "t" }, rituel.index ? "Reprendre le rituel" : "Rituel du jour"),
        el("div", { class: "s" }, detail)));
  }

  const tuiles = [tuileRituel];
  if (rituel.fini && rituel.defi.mot && !rituel.defi.fait) {
    tuiles.push(el("button", { class: "tuile", onclick: () => app.aller("rituel") }, el("span", { class: "emoji" }, "✍️"),
      el("div", {}, el("div", { class: "t" }, "Défi d'écriture"), el("div", { class: "s" }, `Emploie « ${rituel.defi.mot} » dans une phrase`))));
  }
  if (rituel.fini && rituel.bonus.length) {
    tuiles.push(el("button", { class: "tuile", onclick: () => app.aller("bonus") }, el("span", { class: "emoji" }, "🎁"),
      el("div", {}, el("div", { class: "t" }, "Tour bonus"), el("div", { class: "s" }, "Quelques mots de plus, si tu as le temps"))));
  }
  tuiles.push(
    el("button", { class: "tuile", onclick: () => app.aller("libre") }, el("span", { class: "emoji" }, "🎭"),
      el("div", {}, el("div", { class: "t" }, "Mode libre"), el("div", { class: "s" }, `Bluff à volonté parmi ${donnees.nbLibres.toLocaleString("fr-FR")} mots`))),
    el("button", { class: "tuile", onclick: () => app.aller("herbier") }, el("span", { class: "emoji" }, "🌿"),
      el("div", {}, el("div", { class: "t" }, "Herbier"), el("div", { class: "s" }, n.total ? `${pluriel(n.total, "mot")} · ${n.or} en or` : "Encore vide"))),
  );
  const verts = donnees.riches.filter(estVert).length;
  if (verts && etat.reglages.afficherVerte) tuiles.push(el("button", { class: "tuile", onclick: () => app.aller("verte") }, el("span", { class: "emoji" }, "🤬"),
    el("div", {}, el("div", { class: "t" }, "Langue verte"), el("div", { class: "s" }, `Jeu et dictionnaire · ${pluriel(verts, "mot")} et expressions`))));

  return el("div", {},
    el("div", { class: "entete" },
      el("div", { class: "gauche" }, el("span", { class: "puce" }, `🔥 ${pluriel(serie, "jour")}`), el("span", {}, pluriel(n.total, "mot"))),
      el("button", { class: "icone", "aria-label": "Réglages", onclick: () => app.aller("reglages") }, "⚙︎")),
    el("h1", { class: "accueil-titre" }, "Glanes"),
    el("p", { class: "accueil-sous" }, "Cueille des mots, apprends à t'en servir."),
    el("div", { class: "tuiles" }, tuiles));
}
