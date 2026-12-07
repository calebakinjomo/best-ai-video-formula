# Best AI Video Formula for Animation — LOCK-3

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/calebakinjomo/best-ai-video-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/calebakinjomo/best-ai-video-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that locks one character,
one sound and one look across every scene — applied scene by scene to
*Milo the Orange Cat and the Rain Lantern*.

**The LOCK-3 stack:** Kling 3.0 (video) + ElevenLabs v4 (voices) + Suno v6 (music),
with Midjourney stills, Topaz Video Proteus upscale and CapCut assembly.

- **Character lock:** a verbatim character sheet + fixed seed 424242 +
  reference images carried into every scene as Kling Elements.
- **Sound lock:** one pinned ElevenLabs v4 voice ID per character, one frozen
  Suno v6 style prompt, fixed mix levels (voice −6 dB, music −18 dB, SFX −24 dB).
- **Quality lock:** one style string, 9:16, 24 fps, slow dolly, Creativity 0.3,
  Topaz Proteus upscale to 1080p, one grade across all scenes.
- **Carry-over:** last frame of scene N = first frame of scene N+1; same seed,
  refs, style, voice IDs and Suno prompt every scene.

## Run it

```sh
node main.ts   # writes the formula to /output/entry.txt (997 chars, ≤ 1000)
```

`main.ts` is fully self-contained: it writes a static string, makes no network
calls and reads no secrets or environment variables.

## Files

- `main.ts` — entrypoint; writes the formula to `/output/entry.txt`.
- `character-sheet.md` — the Milo character sheet and reference-image plan.
- `prompt-template.md` — the reusable per-scene prompt template.
- `.makefun/owner.json` — wallet claim for this make.fun entry.

Built for make.fun's
[Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/c/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/kit)
bounty.
