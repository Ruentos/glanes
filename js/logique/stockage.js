export const CLE = "glanes.v1";

export function etatInitial() {
  return {
    version: 1,
    cartes: {},
    serie: { compte: 0, dernierJour: null, jokerSemaine: null },
    rituel: null,
    reglages: { theme: "encre", afficherVerte: true, apprendreVerte: false },
  };
}

// Ne lève jamais : un état absent, corrompu ou d'une autre version donne un état neuf.
export function charger(store = globalThis.localStorage) {
  const neuf = etatInitial();
  try {
    const brut = store?.getItem(CLE);
    if (!brut) return neuf;
    const e = JSON.parse(brut);
    if (!e || typeof e !== "object" || e.version !== 1) return neuf;
    return {
      ...neuf,
      ...e,
      cartes: e.cartes && typeof e.cartes === "object" ? e.cartes : {},
      serie: { ...neuf.serie, ...(e.serie || {}) },
      reglages: { ...neuf.reglages, ...(e.reglages || {}) },
    };
  } catch {
    return neuf;
  }
}

export function sauver(etat, store = globalThis.localStorage) {
  try {
    store?.setItem(CLE, JSON.stringify(etat));
  } catch {
    // stockage plein ou indisponible : on continue sans sauvegarder
  }
}
