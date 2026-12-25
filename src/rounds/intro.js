import { h } from "../dom.js";
import { content } from "../content.js";
import { say, setHud, setSky, show } from "../stage.js";

export function runIntro() {
  return new Promise(async (resolve) => {
    const { meta, intro } = content;
    setHud(null);
    setSky(0);
    say(intro.narrator);
    await show(
      h(
        "section",
        {},
        h("p", { class: "eyebrow" }, meta.eyebrow),
        h("h1", { class: "title" }, meta.title, h("br"), h("em", {}, meta.titleEm)),
        h("p", { class: "fine" }, intro.note),
        h("button", { class: "btn", "data-autofocus": true, onclick: resolve }, intro.button)
      )
    );
  });
}
