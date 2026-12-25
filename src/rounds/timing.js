import { h, pick, wait } from "../dom.js";
import { content } from "../content.js";
import { say, setHud, setSky, show } from "../stage.js";

const SPEED = 0.8; // recorridos completos de la barra por segundo
const MAX_ZONE = 0.6;

const pingPong = (t) => {
  const x = (t * SPEED) % 2;
  return x < 1 ? x : 2 - x;
};

export function runTiming() {
  const c = content.timing;
  let zone = 0.2;
  let center = 0.25 + Math.random() * 0.5;
  let misses = 0;
  let finished = false;
  let raf = 0;
  const t0 = performance.now();

  const zoneEl = h("div", { class: "track__zone" });
  const cursorEl = h("div", { class: "track__cursor" });
  const track = h("div", { class: "track", "aria-hidden": "true" }, zoneEl, cursorEl);

  const placeZone = () => {
    zoneEl.style.left = `${(center - zone / 2) * 100}%`;
    zoneEl.style.width = `${zone * 100}%`;
  };
  const tick = (now) => {
    cursorEl.style.left = `${pingPong((now - t0) / 1000) * 100}%`;
    raf = requestAnimationFrame(tick);
  };
  const flash = (cls) => {
    track.classList.remove("is-hit", "is-miss");
    void track.offsetWidth;
    track.classList.add(cls);
  };

  return new Promise(async (resolve) => {
    const strike = async () => {
      if (finished) return;
      const pos = pingPong((performance.now() - t0) / 1000);
      if (Math.abs(pos - center) <= zone / 2) {
        finished = true;
        cancelAnimationFrame(raf);
        flash("is-hit");
        say(c.hit);
        await wait(1500);
        resolve();
      } else {
        flash("is-miss");
        say(pick(c.miss, misses++));
        zone = Math.min(MAX_ZONE, zone + 0.1);
        center = Math.min(1 - zone / 2, Math.max(zone / 2, center));
        placeZone();
      }
    };

    placeZone();
    setHud(1);
    say(c.start);
    await show(
      h(
        "section",
        {},
        h("h2", { class: "round__title" }, c.title),
        h("p", { class: "round__hint" }, c.hint),
        track,
        h("button", { class: "btn", "data-autofocus": true, onclick: strike }, c.button)
      )
    );
    setSky(0.15);
    raf = requestAnimationFrame(tick);
  });
}
