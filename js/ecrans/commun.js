// Petits outils partagés par les écrans.

import { sensDuMot } from "../logique/bluff.js";

export function autresSens(entree) {
  const sens = sensDuMot(entree).autres;
  if (!sens?.length) return null;
  return el("div", { class: "autres-sens" },
    el("p", { class: "titre" }, sens.length === 1 ? "Autre sens" : "Autres sens"),
    el("ul", {}, sens.map(s => el("li", {}, s.definition,
      s.exemple ? el("p", { class: "exemple" }, "« " + s.exemple + " »") : null))));
}

export function el(tag, attrs = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "class") n.className = v;
    else if (k === "style") n.style.cssText = v;
    else if (v === true) n.setAttribute(k, "");
    else n.setAttribute(k, v);
  }
  for (const e of enfants.flat()) if (e != null && e !== false) n.append(e instanceof Node ? e : String(e));
  return n;
}

export const COULEURS = { encre: "#1B2340", ocean: "#0F3A3D" };

export function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COULEURS[theme] || COULEURS.encre);
}

export function entete(app, { retour = true } = {}) {
  return el("div", { class: "entete" },
    retour ? el("button", { class: "icone retour", "aria-label": "Retour à l'accueil", onclick: () => app.aller("accueil") }, "← Accueil")
           : el("span"),
    el("span"));
}

export function hash(s) {
  let h = 2166136261;
  for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function pluriel(n, mot) {
  return `${n} ${mot}${n > 1 ? "s" : ""}`;
}
