import { h, wait } from "../dom.js";
import { content } from "../content.js";
import { say, setHud, setSky, show } from "../stage.js";

export function runTaunt() {
  const c = content.taunt;
  const picks = new Array(c.slots.length).fill(null);

  const bubble = h("blockquote", { class: "bubble is-empty" }, c.placeholder);
  const target = h(
    "div",
    { class: "target", "aria-hidden": "true" },
    h("div", { class: "target__sun" }),
    h("span", {}, c.target)
  );
  const launch = h("button", { class: "btn", disabled: true }, c.launch);

  const refresh = () => {
    const ready = picks.every(Boolean);
    bubble.textContent = picks.filter(Boolean).join(" ") || c.placeholder;
    bubble.classList.toggle("is-empty", !picks.some(Boolean));
    launch.disabled = !ready;
  };

  const slots = c.slots.map((slot, index) => {
    const chips = slot.options.map((option) =>
      h("button", { class: "chip", type: "button", "aria-pressed": "false" }, option)
    );
    chips.forEach((chip, i) =>
      chip.addEventListener("click", () => {
        picks[index] = slot.options[i];
        chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
        refresh();
      })
    );
    return h("fieldset", { class: "slot" }, h("legend", {}, slot.label), h("div", { class: "chips" }, chips));
  });

  return new Promise(async (resolve) => {
    launch.addEventListener("click", async () => {
      launch.disabled = true;
      slots.forEach((s) => s.setAttribute("disabled", ""));
      bubble.classList.add("is-launched");
      target.classList.add("is-hit");
      await wait(1100);
      say(c.reaction);
      await wait(2200);
      resolve();
    });

    setHud(2);
    say(c.start);
    await show(
      h(
        "section",
        {},
        h("h2", { class: "round__title" }, c.title),
        h("p", { class: "round__hint" }, c.hint),
        h("div", { class: "slots" }, slots),
        h("div", { class: "duel", "aria-live": "polite" }, bubble, target),
        launch
      )
    );
    setSky(0.4);
  });
}
