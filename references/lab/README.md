# LAB: test records

> Model names in these records are the ones used at the time (Nano Banana Pro, Kling 2.5 / O3, Veo 3.1, gpt-image). The lessons still hold; the current models are in `references/models.json`.

Seven tests, one per technique source, all with original characters. The T6 Spartan is the user's own likeness. Each record has the brief, the pipeline, key code, the prompts, what worked, the bugs caught and the lessons. The reusable code those records quote has been folded into this skill's scripts and templates (table at the end); the raw per-test snippets stay in the lab project, not in the skill.

| # | Title | Technique | Mode | Score | Cost | Time | One-line lesson |
|---|---|---|---|---|---|---|---|
| [T1](t1-data-reel.md) | Data-driven reel | data→JSON→template, card flips, count-ups, event-placed SFX | Model only | 6.5 | $0 | ~14 min | Picture and sound read one event list; every number comes from a script |
| [T2](t2-talking-edit.md) | Talking-head auto-edit | transcribe, cut, remap words, word-synced glass cards, face verifier | + footage | 7 | ~$1.20 | ~17 min | Whisper for timings, Gemini for boxes; all-intra footage, await `seeked` |
| [T3](t3-written.md) | Written, not generated | pixel world + hit-stop, seeded line boil, pencil wipe, math audio, AI QA | Model only | 6.5 | ~$0 | ~12 min | Key randomness by (id, boil frame); AI QA is a first filter only |
| [T4](t4-paper.md) | Paper storybook | 5-block director prompt, paper cutout, scroll-roll, Gemini TTS, loudness lip sync | Model only + TTS | 7 | ~$0 | ~25 min | Time scenes from real TTS durations; lip sync from the dry VO |
| [T5](t5-manga-scroll.md) | Manga scroll studio | ref-locked keyframes, Kling first→last frame, scroll scrub, slice bands | + AI gen + web | 7.5 | ~$0.70+ | ~16 min | Keep keyframe poses close, or add a middle key; save every prompt |
| [T6](t6-sparta-manga.md) | Sparta in manga ink | Spartan ref keyframes, palette lock, Kling opener, GSAP slams, blade wipes | + AI gen | 8 | ~$1 | ~20 min | Style prefix + ID block + palette lock = on-brand art every time |
| [T7](t7-opuscar.md) | One Stroke (lemo-opuscar) | treatment, EV-driven mix, Whisper-checked TTS, −14 LUFS, fast capture | Model only | 6.5 | $0 | ~35 min | GPU + JPEG + 3 workers = 0.04 s/frame (40× faster) |

## Top 15 lessons, ranked by impact

1. **Render fast.** Use headless Chromium with GPU flags (`--use-angle=gl --enable-gpu --ignore-gpu-blocklist`), JPEG capture piped to ffmpeg and 3 workers. That's 0.04 s/frame against 1.7 s for PNG with software GL (T7). Add grain in ffmpeg, never in the page (T1, T7).
2. **Hybrid wins for brand work.** AI keyframes (with a style prefix, a character ID block and a reference image) plus code for type, wipes, speed lines, shake and flash gave the best result in the lab (T6, 8/10).
3. **Palette-lock every generated image** to the exact brand colours before use. It's cheaper than regenerating (T6).
4. **Use one timeline for everything.** Keep beats, VO starts, subtitle windows and SFX cues in one file and export `window.EV`. Build the whole mix from it, and sound lands on the exact frame (T1, T3, T6, T7).
5. **The page contract:** `render(t)`/`seek(t)` is deterministic, randomness is seeded and keyed by (element id, boil frame), springs are integrated from t=0, no state is carried between frames, and READY waits for fonts, images and video (all tests).
6. **Check fonts for real,** especially Hebrew: `document.fonts.load` + `check()` with sample glyphs, failing loudly on fallback (T6).
7. **Timing comes from real audio.** Use local faster-whisper for word timings and a Whisper check on every TTS line. Time scenes from the actual durations (T2, T4, T7).
8. **Footage and clips you seek must be all-intra** (`-g 1`), and `seek` must await `seeked` (T2, T5, T6).
9. **Checking frames by eye catches what scripts and AI miss.** Contact sheets plus 0.2 s strips of key actions caught bugs in every test. Gemini QA got about half its claims wrong (T3, T6), so use it only as a first filter.
10. **Direct before you build.** For anything over about 20 s, write a treatment (arc, benchmark learn/don't-take, shot list with reasons, cue map, sound table), or a five-block director prompt for short explainers (T4, T7).
11. **Vary transitions.** Never use the same wipe more than twice in a row. Keep a library: slice bands, diagonal slash, ink splatter, impact zoom, paper roll, pencil seam (T3, T4, T6).
12. **Lead graphics before the word.** Graphics land about 0.05 s before the word onset. Captions highlight on the word. Keep secondary text at 28 px or more at 1080p, or drop it (T2, T6).
13. **Keep AI video moves short.** For first/last-frame clips keep poses close, or add a middle keyframe or 7–8 s clips. Use Pro tiers or upscale for thin ink lines (T5).
14. **Stage and camera.** The subject should be at least a third of the frame at key moments. Use at least four camera moves, one world→screen camera function, and clamped pushes. Never leave a half-empty frame longer than about 1.5 s (T1, T3, T4, T7).
15. **Sound design.** Put a sound on every action. Duck music about 8 dB under the voice. Plan two real silences before the peak. Master with two-pass loudnorm to −14 LUFS. Use synthesized audio for prototypes and real music for delivery (T3, T4, T7).

## Where the lab code lives now
File names in the records (`t6-gen-kf.mjs`, `snippets/...`) refer to the lab project. In this skill the same techniques are:
| Lab snippet | Now in the skill |
|---|---|
| `shared-render-png.mjs` (slow PNG path) | `scripts/render.mjs` (GPU + JPEG + workers, size from the page) |
| `t1-*` event list, synth, card flips | `assets/templates/data-reel`, `scripts/audio/sfx.mjs`, `scripts/audio/mix.mjs` |
| `t2-veo-presenter.mjs`, `t2-cut.py`, `t2-verify.mjs`, `t2-index.html` | `scripts/footage/cut.mjs`, `scripts/footage/verify.mjs`, `assets/templates/talking-head` (Veo: `generative.md` §3) |
| `t3-*` pixel/boil/pencil wipe, math audio | `assets/templates/handmade-pixel`, `scripts/audio/sfx.mjs` |
| `t4-*` paper stage, mouth, director prompt | `assets/templates/paper-storybook`, `scripts/audio/mouth.mjs`, `techniques.md#storyboard` |
| `t5-index.html` scroll scrub | `techniques.md#scroll` (pattern) |
| `t6-gen-kf.mjs`, `t6-kling.mjs`, `t6-palette-lock.py`, `t6-index.html`, `t6-synth.mjs` | `scripts/gen/keyframes.mjs`, `scripts/gen/clip.mjs`, `scripts/palette-lock.mjs`, `assets/templates/manga-ink`, `scripts/audio/eleven.mjs` + `mix.mjs` |
| film/short TTS + ASR scripts (`tts.py`, `asrcheck.mjs`) | `scripts/voice/tts.mjs`, `scripts/voice/check.mjs` |
| `t7-*` lemo-opuscar pipeline | `techniques.md#styles` (use their library directly; MIT/CC BY) |
