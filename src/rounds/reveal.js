import { h } from "../dom.js";
import { content } from "../content.js";
import { say, setHud, setSky, show } from "../stage.js";

const SOURCES = [
  { src: "assets/img/ilustracion.webp", type: "image/webp" },
];
const FALLBACK_SRC = "assets/img/ilustracion.jpg";

function buildImage(c) {
  const frame = h("div", { class: "figure__frame" });
  const img = h("img", { src: FALLBACK_SRC, alt: c.alt, decoding: "async" });
  img.addEventListener("error", () => {
    frame.replaceWith(h("div", { class: "placeholder", role: "img", "aria-label": c.missing }, c.missing));
  });
  frame.append(
    h("picture", {}, SOURCES.map((s) => h("source", { srcset: s.src, type: s.type })), img)
  );
  return frame;
}

export function runReveal() {
  const c = content.reveal;
  return new Promise(async (resolve) => {
    setHud(null);
    setSky(1);
    say(c.narrator);
    await show(
      h(
        "section",
        {},
        h("figure", { class: "figure" }, buildImage(c), h("figcaption", {}, c.caption)),
        h("button", { class: "btn", "data-autofocus": true, onclick: resolve }, c.button)
      )
    );
  });
}
