# Per-Scene Prompt Template

```
[Pixar 3D, warm light, 9:16, 24fps]
+ [SHEET: Milo, orange tabby, big green eyes, blue knitted scarf]
+ [ACTION: <one sentence, one motion only>]
+ [CAMERA: slow dolly, eye-level]
+ NEG: no extra limbs, no text, no morphing
```

Settings (frozen for the whole film): seed 424242, Creativity 0.3,
Kling image-to-video, 5 s per scene, reference images as Kling Elements.

## Worked scenes (Milo and the Rain Lantern)

1. **Rain, lantern unlit** — Milo walks alone through gentle rain, lantern
   unlit. Sound: rain only.
2. **Lantern lights** — the lantern glows warm gold, rain turns to sparkles.
   Sound: piano enters.
3. **Shared light** — Milo shares the light with his friends under one big
   umbrella. Sound: full score.

## Sound (frozen)

- ElevenLabs v4, one voice ID per character (Milo: warm kitten voice),
  stability 0.75, similarity boost 0.85. Pin the model version (v4 ≠ v3 sound).
- Music: Suno v6, one style prompt — "gentle piano, 72 BPM, warm" — all scenes.
- SFX: rain loop. Mix: voice −6 dB, music −18 dB, SFX −24 dB.

## Finish

Topaz Video Proteus upscale to 1080p (denoise before upscale, interpolate
after), one LUT/grade on all scenes in CapCut.
