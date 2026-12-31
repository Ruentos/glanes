// Réglages : thème, remise à zéro, sources.
import { el, appliquerTheme } from "./commun.js";
import { etatInitial } from "../logique/stockage.js";
import { VERSION_APP } from "../maj.js";

import { sansLangueVerte } from "../logique/rituel.js";

function interrupteur(app, cle, texte) {
  return el("label", { class: "interrupteur" }, texte,
    el("input", { type: "checkbox", role: "switch", checked: app.etat.reglages[cle],
      onchange: e => {
        const actif = e.target.checked;
        const etat = cle === "apprendreVerte" && !actif && app.etat.rituel?.jour === app.aujourdhui()
          ? sansLangueVerte(app.etat, app.donnees.riches) : app.etat;
        app.maj({ ...etat, reglages: { ...etat.reglages, [cle]: actif } }, { redessiner: false });
      },
    }));
}

const THEMES = [
  { cle: "encre", nom: "Encre & Or", fond: "#1B2340", texte: "#F3EEE3", couleurs: ["#1B2340", "#E3B85C", "#F3EEE3"] },
  { cle: "ocean", nom: "Océan & Corail", fond: "#0F3A3D", texte: "#EAF6F3", couleurs: ["#0F3A3D", "#66D9C6", "#FF7E66"] },
];

export function dessiner(app) {
  const actuel = app.etat.reglages.theme;
  return el("div", {},
    el("div", { class: "entete" }, el("button", { class: "icone retour", onclick: () => app.aller("accueil") }, "← Accueil"), el("span")),
    el("h1", { class: "accueil-titre", style: "margin-top:10px" }, "Réglages"),
    el("div", { class: "section" }, el("h2", {}, "Couleurs"),
      el("div", { class: "themes" }, THEMES.map(t => el("button", {
        class: `theme${t.cle === actuel ? " actif" : ""}`, style: `background:${t.fond};color:${t.texte}`,
        "aria-pressed": String(t.cle === actuel),
        onclick: () => { appliquerTheme(t.cle); app.maj({ ...app.etat, reglages: { ...app.etat.reglages, theme: t.cle } }); },
      }, el("div", { style: "font-weight:700" }, t.nom), el("div", { class: "sw" }, t.couleurs.map(c => el("span", { style: `background:${c}` }))))))),
    el("div", { class: "section" }, el("h2", {}, "Langue verte"),
      interrupteur(app, "afficherVerte", "Afficher le dictionnaire sur l’accueil"),
      interrupteur(app, "apprendreVerte", "Inclure la langue verte dans le rituel"),
      el("p", { class: "doux" }, "Ce réglage concerne aussi l’argot et les insultes familières. L’ajout prend effet au prochain rituel. Si tu désactives cette option, les rappels et les bonus concernés s’arrêtent aussitôt. Tes mots restent dans l’herbier.")),
    el("div", { class: "section" }, el("h2", {}, "Progression"),
      el("p", { class: "doux" }, "Efface ton herbier, ta série et le rituel en cours. Les couleurs sont conservées."),
      el("button", { class: "bouton secondaire", onclick: () => {
        if (!confirm("Effacer toute ta progression ? Cette action est définitive.")) return;
        app.maj({ ...etatInitial(), reglages: app.etat.reglages }, { redessiner: false });
        app.aller("accueil");
      } }, "Réinitialiser ma progression")),
    el("div", { class: "section" }, el("h2", {}, "À propos"),
      el("p", { class: "doux" }, `Version ${VERSION_APP}`),
      el("p", { class: "doux" }, "Définitions issues du Wiktionnaire, licence CC BY-SA 4.0, extraites par kaikki.org. Fréquences : wordfreq."),
      el("p", { class: "doux" }, "Les lots 132 à 254 adaptent aussi des étymologies et exemples du Wiktionnaire. ", el("a", { href: "data/sources-10k.txt" }, "Sources et licence"), " · ", el("a", { href: "data/sources-20k.txt" }, "Sources des nouveaux lots"))));
}
