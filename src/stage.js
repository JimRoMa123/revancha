import { h, wait } from "./dom.js";
import { content } from "./content.js";

const root = document.documentElement;
const stageEl = document.getElementById("stage");
const narratorEl = document.getElementById("narrator");
const hudEl = document.getElementById("hud");

let lastP = -1;

// p: 0 = atardecer, 1 = amanecer. "live" acorta la transición para seguir un gesto continuo.
export function setSky(p, { live = false } = {}) {
  const value = Math.min(1, Math.max(0, p)).toFixed(3);
  if (value === lastP) return;
  lastP = value;
  root.classList.toggle("sky-live", live);
  root.style.setProperty("--p", value);
}

export function say(text) {
  narratorEl.classList.remove("is-in");
  void narratorEl.offsetWidth;
  narratorEl.textContent = text ?? "";
  if (text) narratorEl.classList.add("is-in");
}

export function setHud(round) {
  if (!round) {
    hudEl.hidden = true;
    hudEl.replaceChildren();
    return;
  }
  const pips = h(
    "div",
    { class: "pips", "aria-hidden": "true" },
    [1, 2, 3].map((n) => h("span", { class: `pip${n < round ? " is-done" : ""}${n === round ? " is-current" : ""}` }))
  );
  hudEl.replaceChildren(
    h("span", {}, `${content.hud.round} ${round} ${content.hud.of}`),
    pips
  );
  hudEl.hidden = false;
}

export async function show(node) {
  const old = stageEl.firstElementChild;
  if (old) {
    old.classList.add("is-leaving");
    await wait(280);
    old.remove();
  }
  node.classList.add("screen");
  stageEl.append(node);
  window.scrollTo({ top: 0 });
  node.querySelector("[data-autofocus]")?.focus({ preventScroll: true });
}
