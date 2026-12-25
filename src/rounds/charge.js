import { h, pick, wait } from "../dom.js";
import { content } from "../content.js";
import { say, setHud, setSky, show } from "../stage.js";

const FILL_SECONDS = 2.6;
const DRAIN_FACTOR = 1.6;
const CIRCUMFERENCE = 339.29;
const SKY_START = 0.55;

const svg = (tag, attrs) => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};

export function runCharge() {
  const c = content.charge;
  let holding = false;
  let progress = 0;
  let last = 0;
  let raf = 0;
  let midwayShown = 0;
  let releases = 0;
  let finished = false;

  const fg = svg("circle", { class: "fg", cx: 60, cy: 60, r: 54 });
  const ring = svg("svg", { class: "charge__ring", viewBox: "0 0 120 120", "aria-hidden": "true" });
  ring.append(svg("circle", { class: "bg", cx: 60, cy: 60, r: 54 }), fg);

  const button = h(
    "button",
    { class: "charge__btn", type: "button", "data-autofocus": true },
    ring,
    h("span", { class: "charge__label" }, c.label)
  );

  return new Promise(async (resolve) => {
    const setHolding = (value) => {
      if (finished || holding === value) return;
      holding = value;
      button.classList.toggle("is-holding", value);
      if (!value && progress > 0.1 && progress < 1) say(pick(c.release, releases++));
    };

    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      progress += holding ? dt / FILL_SECONDS : (-dt / FILL_SECONDS) * DRAIN_FACTOR;
      progress = Math.min(1, Math.max(0, progress));
      fg.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
      setSky(SKY_START + (1 - SKY_START) * progress, { live: true });

      const thresholds = [0.33, 0.66];
      if (midwayShown < thresholds.length && progress >= thresholds[midwayShown]) {
        say(c.midway[midwayShown++]);
      }

      if (progress >= 1) return complete();
      raf = requestAnimationFrame(frame);
    };

    const complete = async () => {
      finished = true;
      button.classList.remove("is-holding");
      button.disabled = true;
      setSky(1);
      say(c.done);
      await wait(2600);
      resolve();
    };

    button.addEventListener("pointerdown", (e) => {
      button.setPointerCapture(e.pointerId);
      setHolding(true);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) {
      button.addEventListener(type, () => setHolding(false));
    }
    button.addEventListener("keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        setHolding(true);
      }
    });
    button.addEventListener("keyup", (e) => {
      if (e.key === " " || e.key === "Enter") setHolding(false);
    });
    button.addEventListener("contextmenu", (e) => e.preventDefault());

    setHud(3);
    say(c.start);
    await show(
      h(
        "section",
        {},
        h("h2", { class: "round__title" }, c.title),
        h("p", { class: "round__hint" }, c.hint),
        h("div", { class: "charge" }, button)
      )
    );
    setSky(SKY_START);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  });
}
