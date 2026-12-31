// Mises à jour : chercher la nouvelle version au retour dans l'app, puis recharger pour l'afficher.
export const VERSION_APP = "v710";   // identique à VERSION dans sw.js

export async function suivreMisesAJour(sw, { page, surAccueil, recharger }) {
  const dejaInstallee = !!sw.controller;    // au tout premier lancement, rien à recharger
  let enAttente = false, enregistrement = null;
  const appliquer = () => { enAttente = false; recharger(); };
  sw.addEventListener("controllerchange", () => {
    if (!dejaInstallee) return;
    if (surAccueil() || page.visibilityState === "hidden") appliquer();
    else enAttente = true;                  // pas au milieu d'un exercice
  });
  page.addEventListener("visibilitychange", () => {
    if (page.visibilityState === "hidden") { if (enAttente) appliquer(); }
    else enregistrement?.update().catch(() => {});
  });
  enregistrement = await sw.register("sw.js", { updateViaCache: "none" });
}
