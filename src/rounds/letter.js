import { h, reducedMotion, wait } from "../dom.js";
import { content } from "../content.js";
import { say, setHud, setSky, show } from "../stage.js";

const WORD_MS = 55;

function wordsOf(text) {
  return text.split(/\s+/).filter(Boolean).map((word, i) => h("span", { class: "w", style: `--i:${i}` }, `${word} `));
}

export function runLetter() {
  const c = content.letter;
  let skipped = false;

  const body = h("div", { class: "letter__body" });
  const sign = h("p", { class: "letter__sign" }, c.signature);
  const footer = h("div", { class: "letter__actions" });
  const section = h("section", { class: "letter" });

  const appendMarker = (hint) =>
    body.append(h("p", { class: "marker" }, h("strong", {}, c.markerLabel), hint));

  return new Promise(async (resolve) => {
    const skip = h(
      "button",
      {
        class: "btn btn--ghost",
        onclick: () => {
          skipped = true;
          section.classList.add("is-instant");
          skip.remove();
        },
      },
      c.skip
    );

    const replay = h("button", { class: "btn", onclick: resolve }, c.replay);
    footer.append(replay, h("p", { class: "fine" }, c.footnote));
    footer.hidden = true;
    sign.hidden = true;

    setHud(null);
    setSky(1);
    say("");
    section.append(
      h("p", { class: "letter__salutation" }, c.salutation),
      body,
      sign,
      footer,
      skip
    );
    await show(section);

    for (const paragraph of c.paragraphs) {
      if (!paragraph.text?.trim()) {
        appendMarker(paragraph.hint);
        continue;
      }
      const words = wordsOf(paragraph.text);
      body.append(h("p", { class: "letter__p" }, words));
      if (!skipped && !reducedMotion) {
        body.lastElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
        await wait(words.length * WORD_MS + 500);
      }
    }

    sign.hidden = false;
    footer.hidden = false;
    skip.remove();
    replay.focus({ preventScroll: true });
  });
}
