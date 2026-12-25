import { runIntro } from "./rounds/intro.js";
import { runTiming } from "./rounds/timing.js";
import { runTaunt } from "./rounds/taunt.js";
import { runCharge } from "./rounds/charge.js";
import { runReveal } from "./rounds/reveal.js";
import { runLetter } from "./rounds/letter.js";

function seedStars(count = 48) {
  const host = document.getElementById("stars");
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.cssText = [
      `left:${(Math.random() * 100).toFixed(1)}%`,
      `top:${(Math.random() * 100).toFixed(1)}%`,
      `--s:${(1 + Math.random() * 2).toFixed(1)}px`,
      `--d:${(3 + Math.random() * 4).toFixed(1)}s`,
      `--delay:${(-Math.random() * 6).toFixed(1)}s`,
    ].join(";");
    frag.append(star);
  }
  host.append(frag);
}

async function play() {
  await runIntro();
  await runTiming();
  await runTaunt();
  await runCharge();
  await runReveal();
  await runLetter();
}

async function main() {
  seedStars();
  while (true) await play();
}

main();
