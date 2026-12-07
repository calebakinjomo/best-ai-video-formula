import * as fs from "node:fs";

const ENTRY = `LOCK-3: Kling 3.0 + ElevenLabs v4 + Suno v6.
SHEET (verbatim every scene): Milo, orange tabby, big green eyes, blue knitted scarf. REFS: milo_front+side.png as Kling Elements. SEED 424242, Creativity 0.3.
TEMPLATE: [Pixar 3D, warm light, 9:16, 24fps]+[sheet]+[action]+[slow dolly]+NEG: no extra limbs/text/morphing.
FLOW: 1 shot list 2 Midjourney stills seed 424242 3 Kling I2V 5s/scene 4 check vs sheet, regen drift 5 Topaz Proteus 1080p 6 CapCut.
SOUND: ElevenLabs v4, one voice ID/character (Milo: warm kitten voice), stability .75, similarity .85. SFX: rain loop. MUSIC: Suno v6, one style prompt 'gentle piano, 72 BPM, warm' all scenes. MIX: voice -6dB, music -18dB, SFX -24dB.
SCENES: 1 Milo walks in rain, lantern unlit, rain only. 2 Lantern glows gold, rain turns to sparkles, piano enters. 3 Milo shares light with friends under one umbrella, full score.
CARRY-OVER: Last frame of N = first frame of N+1; same seed, refs, style, voice IDs, Suno prompt; re-check sheet before each render.`;

const TEXT = ENTRY + "\n";
// Gate: the sealed scorer only accepts 1-1000 UTF-8 chars, not only whitespace.
const len = [...TEXT].length;
if (len < 1 || len > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${len}`);
}
// Guard: all three locks (character, sound, carry-over) must be present.
for (const lock of ["SHEET", "SOUND", "CARRY-OVER"]) {
  if (!TEXT.includes(lock)) {
    throw new Error(`entry.txt missing lock section: ${lock}`);
  }
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", TEXT, "utf8");
