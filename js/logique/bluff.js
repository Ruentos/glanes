// Le Bluff (une vraie définition, deux fausses) et le mot juste.

export function creerRng(graine) {          // mulberry32
  let a = graine >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function melanger(tableau, rng) {
  const t = [...tableau];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

export function indexerLexique(lexique) {
  const parMot = new Map(), parNature = new Map();
  for (const e of lexique) {
    parMot.set(e.mot, e);
    if (!parNature.has(e.nature)) parNature.set(e.nature, []);
    parNature.get(e.nature).push(e);
  }
  return { parMot, parNature, tous: lexique };
}

function presenter(mot, vraie, leurres, rng) {
  const options = melanger([vraie, ...leurres], rng);
  return { mot, options, bonne: options.indexOf(vraie) };
}

export function bluffRiche(riche, rng) {
  return presenter(riche.mot, riche.definition, riche.bluffs, rng);
}

const TIRAGES = 50;

export function bluffSimple(entree, index, rng) {
  const vraie = entree.definition;
  const choisis = [];
  const acceptable = e => e.mot !== entree.mot && e.definition !== vraie && !choisis.includes(e.definition);
  const longueurProche = e => e.definition.length >= 0.6 * vraie.length && e.definition.length <= 1.6 * vraie.length;
  const memeNature = index.parNature.get(entree.nature) || [];
  const niveaux = [[memeNature, longueurProche], [memeNature, () => true], [index.tous, () => true]];
  for (const [groupe, filtre] of niveaux) {
    if (choisis.length === 2) break;
    // tirages au hasard d'abord (rapide sur un grand lexique), puis balayage complet si le groupe est petit
    for (let i = 0; i < TIRAGES && choisis.length < 2 && groupe.length; i++) {
      const e = groupe[Math.floor(rng() * groupe.length)];
      if (acceptable(e) && filtre(e)) choisis.push(e.definition);
    }
    if (choisis.length < 2 && groupe.length <= TIRAGES * 4) {
      for (const e of melanger(groupe, rng)) {
        if (choisis.length === 2) break;
        if (acceptable(e) && filtre(e)) choisis.push(e.definition);
      }
    }
  }
  return presenter(entree.mot, vraie, choisis, rng);
}

// Quand la paraphrase reprend la définition entière, la lire en dehors de la phrase.
export function indiceSepare(riche) {
  const expression = riche.trous[0].phrase.match(/\{([^{}]+)\}/)?.[1];
  return expression?.toLowerCase() === riche.definition.slice(0, -1).toLowerCase();
}

export function motJuste(riche, n, rng) {
  const t = riche.trous[n % riche.trous.length];
  const m = t.phrase.match(/^(.*?)\{([^{}]+)\}(.*)$/s);
  const options = melanger(t.options, rng);
  return { avant: m[1], plat: m[2], apres: m[3], options, bonne: options.indexOf(t.reponse), explication: t.explication };
}

// Mot du mode libre : jamais un mot riche (il doit passer par le rituel), de préférence ni trop courant ni introuvable.
export function tirerMotLibre(lexique, exclus, rng) {
  const ok = e => !exclus.has(e.mot);
  for (let i = 0; i < 60; i++) {
    const e = lexique[Math.floor(rng() * lexique.length)];
    if (ok(e) && e.zipf >= 1.5 && e.zipf <= 3.5) return e;
  }
  const candidats = lexique.filter(e => ok(e) && e.zipf >= 1.5 && e.zipf <= 3.5);
  const pool = candidats.length ? candidats : lexique.filter(ok);
  return pool[Math.floor(rng() * pool.length)];
}
