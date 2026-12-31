// Glanes : état global, routeur, sauvegarde.
import { charger, sauver } from "./logique/stockage.js";
import { jourDe } from "./logique/dates.js";
import { chargerDonnees } from "./donnees.js";
import { suivreMisesAJour } from "./maj.js";
import { el, appliquerTheme } from "./ecrans/commun.js";

const ECRANS = {
  accueil: () => import("./ecrans/accueil.js"),
  rituel: () => import("./ecrans/rituel.js"),
  bonus: () => import("./ecrans/rituel.js"),
  libre: () => import("./ecrans/libre.js"),
  herbier: () => import("./ecrans/herbier.js"),
  verte: () => import("./ecrans/verte.js"),
  fiche: () => import("./ecrans/fiche.js"),
  reglages: () => import("./ecrans/reglages.js"),
};

const racine = document.getElementById("ecran");

const app = {
  etat: charger(),
  donnees: null,
  ecran: "accueil",
  params: {},

  aujourdhui() {
    const q = new URLSearchParams(location.search).get("jour");
    return /^\d{4}-\d{2}-\d{2}$/.test(q || "") ? q : jourDe(new Date());
  },

  // Sauvegarde le nouvel état ; redessine l'écran sauf si l'écran gère lui-même l'affichage.
  maj(nouvelEtat, { redessiner = true } = {}) {
    app.etat = nouvelEtat;
    sauver(nouvelEtat);
    if (redessiner) app.redessiner();
  },

  aller(ecran, params = {}) {
    app.ecran = ecran;
    app.params = ecran === "bonus" ? { ...params, bonus: true } : params;
    app.redessiner();
    window.scrollTo(0, 0);
  },

  async redessiner() {
    const ecran = app.ecran;
    app.jourAffiche = app.aujourdhui();
    let noeud;
    try {
      const module = await ECRANS[ecran]();
      noeud = module.dessiner(app, app.params);
    } catch (e) {
      console.error(e);
      noeud = el("div", { class: "vide" }, el("p", {}, "Oups, cet écran n'a pas pu s'afficher."),
        el("button", { class: "bouton", onclick: () => app.aller("accueil") }, "Retour à l'accueil"));
    }
    if (ecran !== app.ecran) return;            // l'utilisateur est déjà ailleurs
    racine.replaceChildren(noeud);
  },
};
window.glanes = app;                             // pratique pour déboguer dans la console

async function demarrer() {
  appliquerTheme(app.etat.reglages.theme);
  try {
    app.donnees = await chargerDonnees();
  } catch (e) {
    console.error(e);
    racine.replaceChildren(el("div", { class: "vide" },
      el("p", {}, "Impossible de charger les mots. Vérifie ta connexion pour le premier lancement."),
      el("button", { class: "bouton", onclick: () => location.reload() }, "Réessayer")));
    return;
  }
  app.redessiner();
}

// Si le jour a changé pendant que l'app dormait (par exemple après minuit), on repart de l'accueil.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible" || !app.donnees) return;
  if (app.jourAffiche !== app.aujourdhui()) app.aller("accueil");
  else if (app.ecran === "accueil") app.redessiner();
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  suivreMisesAJour(navigator.serviceWorker, {
    page: document, surAccueil: () => app.ecran === "accueil", recharger: () => location.reload(),
  }).catch(e => console.warn("service worker", e));
}

demarrer();
