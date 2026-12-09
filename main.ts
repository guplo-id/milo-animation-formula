// Scene-Locked: The Milo Animation Formula
// Entry program for the make.fun bounty of the same name. It writes one
// formula text to entry.txt in the output directory: a scene-locked
// production formula for AI animation of "Milo the Orange Cat & the Rain
// Lantern" that holds the cat's design, the sound design and the look
// steady across four scenes. The gate for this bounty accepts 1..1000
// characters, so the formula is deliberately compact: a verbatim character
// lock, a style suffix, the scene list, a sound lock and a workflow with
// concrete settings. The program is deterministic and refuses to write a
// text that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADER = "SCENE-LOCKED FORMULA: Milo the Orange Cat & the Rain Lantern.";
const LOCK =
  "LOCK (paste verbatim atop every prompt, never reword): \"Milo: orange tabby, amber eyes, white chest, nicked left ear, red collar + brass bell, chunky, head 1/3 body, watercolor fur.\" Seed 714; LoRA milo_v3 @0.85; same reference still opens each shot. Negative: other cat, no collar.";
const SUFFIX = "SUFFIX: blue-grey rainy night, amber lantern glow, wet reflections, 24fps.";
const SCENES = [
  "1 Wide track: Milo shakes off rain under an awning, pads down an alley to a warm glow.",
  "2 Close-up: paper lantern lit and humming, mirrored in wet stone; paw reaches.",
  "3 Medium: carries it in his mouth, glow underlighting his face.",
  "4 Dawn rooftop: rain easing, lantern beside sleeping Milo.",
];
const SOUND =
  "SOUND LOCK: rain-on-stone loop (-18dB) throughout; lantern hum 120Hz, scenes 2-4; solo piano in C, 72 BPM, one motif; no speech; one soft mew, scene 3.";
const WORKFLOW =
  "WORKFLOW: LoRA keyframes; img2video 5s/scene, motion 0.55; cut in order; one LUT (amber highlights, blue-grey shadows); 1080p.";

const FORMULA = [HEADER, LOCK, SUFFIX, `SCENES: ${SCENES.join(" ")}`, SOUND, WORKFLOW].join("\n");

function main(): void {
  if (FORMULA.length < 1 || FORMULA.length > 1000) {
    throw new Error(`formula is ${FORMULA.length} chars, outside the 1..1000 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, FORMULA, { encoding: "utf-8" });
  console.log(`wrote ${FORMULA.length} chars to ${path}`);
}

main();
