export function normaliser(s) {
  return String(s).toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Le mot (ou une forme fléchie proche) figure-t-il dans la phrase ?
export function contientMot(phrase, mot) {
  const m = normaliser(mot).trim();
  if (/[ ’']/.test(m)) {
    const mots = s => " " + normaliser(s).replace(/[^a-z-]+/g, " ").trim() + " ";
    return mots(phrase).includes(mots(m));
  }
  const jetons = normaliser(phrase).split(/[^a-z-]+/).filter(Boolean)
    .flatMap(j => (m.includes("-") ? [j] : [j, ...j.split("-")]));
  if (m.length <= 4) return jetons.includes(m);
  const racine = m.slice(0, Math.max(4, m.length - 2));
  return jetons.some(j => j.startsWith(racine));
}
