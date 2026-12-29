# Techniques catalogue

Every technique we found or proved for making video with Claude Opus 5.5 and code. Each entry: what it is, when to use it, how to run it, stack, a starter prompt, what to take, what to watch out for, and the lab tests that proved it (see lab.md).

## Goal → stack (start here)

### 9:16 short (benefit, promo, one idea) → manga-ink --aspect 9:16
Four Sparta benefit shorts scored 8/10 each at ≈ $1.5–2 and ≈ 15 min: 20–30 s, hook in 0–2 s, 4–6 scenes, one benefit, one code-drawn proof scene (chat/terminal/badge/feed/price components), 2 AI clips, end card 3–4 s. Full recipe: styles/manga-ink.md §11.

- **Plan:** SCRIPT.md with sourced claims, 5–7 short Hebrew lines
- **Voice:** voice/tts.mjs --voice Charon --fit 25, then voice/check.mjs
- **Art:** gen/keyframes.mjs (9:16, character sheet refs) --lock, gen/clip.mjs for 2 hero moments
- **Build:** new-film.mjs manga-ink --aspect 9:16, components for the proof scene
- **Check:** contact sheet, mix.mjs masking warning, check.mjs --mix, blackdetect
- **Techniques:** hybrid, flf, storyboard, voice, score, qa

### Explain a concept (Sparta lesson) → Narrated explainer
Coherent story, readable type, a voice that sounds human. Code gives exact diagrams; a named style gives instant polish.

- **Plan:** Director's storyboard prompt, or a treatment for longer pieces
- **Look:** A lemo-opuscar style (whiteboard, dataviz, halftone) or paper cutout
- **Voice:** ElevenLabs v4 Hebrew or Gemini TTS, checked with Whisper
- **Build:** seek(t) page, principles for any character
- **Check:** Contact sheet + 20 s sample before full render
- **Techniques:** storyboard, styles, voice, craft, qa

### Edit my recording (Webinar, lesson) → Auto-edited talking head
You record once; the model cuts, lays out and animates on the word, without covering your face.

- **Transcribe:** faster-whisper word timings
- **Cut:** ffmpeg silence detection, 150 ms padding
- **Build:** HyperFrames: glass cards, captions, b-roll
- **Proof:** Screen recordings and screenshots of real tools
- **Check:** Face-box check on every 10th frame
- **Techniques:** autoedit, hyperframes, broll, qa

### Brand piece (Manga, Sparta) → AI keyframes + code motion
Our strongest lab result. The model can't draw ink art alone; image models can't do exact type and timing. Together they can.

- **Art:** 4 keyframes with a character reference, palette-locked
- **Motion:** Kling for hero shots, code for type, wipes, speed lines
- **Type:** Karantina 700 slams at big sizes (Anton for Latin), Heebo labels and number runs, one idea per screen
- **Sound:** Real music + foley on events
- **Check:** Vary transitions; read at phone size
- **Techniques:** hybrid, flf, refskill, score

### Recurring social reel (Weekly, 9:16) → Data-driven template
Build the template once, feed new data every week. The Sparta Oracle weekly summary is a natural fit.

- **Data:** Script turns a sheet or feed into JSON
- **Template:** 9:16 seek(t) page with cards and count-ups
- **Sound:** SFX from the same event list
- **Render:** JPEG + workers so a re-render takes minutes
- **Techniques:** datareel, fastcap, score

### Landing page (Launch, course) → Scroll-scrubbed site
One set of assets becomes a site and a video. Scroll equals time.

- **Assets:** Keyframes + first/last-frame clips
- **Page:** Pinned hero, scrub, slice wipes, list rows
- **Video:** Fake the scroll and record it
- **Techniques:** scroll, flf, hybrid

### Interactive lesson (Learn by doing) → Sketch-to-sim explainer
People learn by changing variables. Shareable instantly as an artifact.

- **Open:** A hand-drawn sketch of the concept
- **Turn:** Play moves the camera into a 3D scene
- **Play:** 3–5 sliders with live plots
- **Techniques:** sim, three

### Short film (Story, style) → Directed code film
Judged on sound, rhythm, camera and directing, in that order. Plan the music grid first.

- **Direct:** Treatment, benchmark, shot list, cue map
- **Style:** A lemo-opuscar STYLE.md
- **Build:** Principles, handmade looks or 3D
- **Sound:** Original score and foley from the timeline
- **Master:** −14 LUFS, SRT, poster
- **Techniques:** treatment, styles, craft, score, qa

## Contents

- `seek` The seek(t) contract — Model only
- `fastcap` Fast frame capture — Model only
- `hyperframes` HyperFrames compositions — Model + footage
- `autoedit` Talking-head auto-edit — Model + footage
- `broll` Autonomous b-roll — Model + AI gen
- `triage` Big-footage triage — Model + footage
- `datareel` Data-driven reels — Model only
- `storyboard` Director's storyboard prompt — Model only
- `treatment` Treatment + cue map first — Model only
- `styles` Named style library — Model only
- `craft` Animation principles in code — Model only
- `handmade` Handmade looks: boil and stepping — Model only
- `hybrid` AI keyframes + code motion — Model + AI gen
- `flf` First/last-frame transitions — Model + AI gen
- `scroll` Scroll-scrubbed pages — Model + web
- `sim` Interactive explainers — Model + web
- `three` 3D in code — Model only
- `voice` Voice with a check — Model only
- `lipsync` Lip sync from audio — Model only
- `score` Score and SFX from the timeline — Model only
- `qa` Self-check loop — Model only
- `refskill` Reference to skill — Model only

---

## `seek` The seek(t) contract

*Model only · Render · Source: All five videos · lemo-opuscar TECHNIQUE §2 · Cost: Free · Speed: Base layer · Lab: t1, t3*

The page exposes a function that draws exactly the frame at time t. A headless browser steps through every frame, screenshots it, and ffmpeg joins the frames into video.

**When:** Always. Every code-made video here sits on this contract, even ones that end in AI art or real footage.

**How:**
1. Expose window.render(t) (or seek), window.DUR and window.READY once fonts and images load.
2. No Date.now() and no unseeded random numbers: use a seeded RNG such as mulberry32.
3. Never carry state from the previous frame; any frame must render alone.
4. Capture with Puppeteer or Playwright, then encode with ffmpeg.

**Stack:** GSAP paused timeline or pure math · Canvas / SVG / Three.js · Puppeteer · ffmpeg

**Starter prompt:**
```
Build this as a single HTML page that exposes window.render(t), window.DUR and window.READY. Rendering must be deterministic: seeded random only, no real time, no state carried between frames, so any frame can be rendered alone.
```

**Take:** Our tests/render.mjs already works with this contract · Keep the camera smooth every frame even when characters step at 12 fps

**Watch out:** Any real-time dependency breaks re-renders · Fonts must be loaded before READY or frames silently use a fallback font

---

## `fastcap` Fast frame capture

*Model only · Render · Source: lemo-opuscar TECHNIQUE §2 · https://github.com/lemomo-ai/lemo-opuscar · Cost: Free · Speed: 0.04 s/frame measured · Lab: t7*

Three changes that make rendering several times faster: JPEG screenshots instead of PNG, one browser per worker, and film grain added in ffmpeg instead of drawn in the page.

**When:** Every render. We measured it on the same page: 1.7 s per frame with our old PNG capture, 0.04 s with GPU + JPEG + 3 workers. That is 40 to 65 times faster.

**How:**
1. Switch page.screenshot to type:'jpeg', quality ~90.
2. Split the frame range across 3 workers, each with its own browser.
3. Remove the grain canvas and add grain with ffmpeg at mux time.
4. Render stills at 1–2 s intervals for review before the full pass.

**Stack:** lemo-opuscar core/render/video.mjs · Playwright headless shell · ffmpeg

**Starter prompt:**
```
Render with JPEG capture across 3 workers (one browser each). Don't draw film grain in the page; add it in ffmpeg at mux time.
```

**Take:** Upgrade our render.mjs to JPEG + workers · Grain in ffmpeg, not in the page

**Watch out:** Grain baked into frames makes files huge and slow to encode · Pages sharing one browser barely run in parallel

---

## `hyperframes` HyperFrames compositions

*Model + footage · Render · Source: Nate Herk · heygen-com/hyperframes · https://github.com/heygen-com/hyperframes · Cost: Free · Speed: Fast to iterate · Lab: t2*

HeyGen's open-source HTML video framework. Clips, tracks and timing live in data attributes, animation runs on GSAP, and a CLI renders the MP4. Built for mixing real footage with motion graphics.

**When:** Editing talking-head footage, promos and reels where video, captions and graphics share one timeline.

**How:**
1. Scaffold a composition with our hyperframes skill.
2. Place footage and overlays as clips with data-start / data-duration.
3. Drive motion with one paused GSAP timeline.
4. Validate, preview and render with the CLI.

**Stack:** HyperFrames · GSAP · ffmpeg · our hyperframes, hyperframes-core, hyperframes-animation skills

**Starter prompt:**
```
Edit this with HyperFrames. Apple-style, super clean motion graphics. Transcribe first so every animation lands at the exact right time.
```

**Take:** We already have the full skill set installed · Its clip/track model suits long edits better than one hand-written page

**Watch out:** Heavier than a single page for short pure-animation pieces

---

## `autoedit` Talking-head auto-edit

*Model + footage · Footage · Source: Nate Herk · 5-step framework · Cost: Free locally · Speed: Minutes per clip · Lab: t2*

The model edits your recording: transcribes to word timings, cuts dead air and fillers, maps each keyword or gesture to a graphic, builds it, then checks frames so nothing covers your face.

**When:** YouTube videos, course lessons, webinar clips, Sparta lessons. Anything where you talk to camera.

**How:**
1. Transcribe with word timestamps (faster-whisper locally, or ElevenLabs Scribe).
2. Detect silence with ffmpeg; cut with 100–200 ms padding and short audio fades.
3. Remap every word time to the cut timeline.
4. Plan beats: keyword → graphic → side of frame → backing card.
5. Build overlays; verify overlay boxes against the face box on every Nth frame.

**Stack:** faster-whisper · ffmpeg silencedetect · HyperFrames or seek(t) page · Gemini for the face box

**Starter prompt:**
```
Transcribe this recording first. Cut pauses and filler with 150 ms padding. When I say a product name, bring its card in on the side I point to, on a frosted glass panel. Never cover my face: check the frames afterwards and fix anything that overlaps.
```

**Take:** Local Whisper beat Gemini on word timing in our test · Three layouts: whiteboard takeover, oval PiP course style, fast 9:16 reel

**Watch out:** A single face box fails if you move; track per frame · Small labels on cards become unreadable at 1080p

---

## `broll` Autonomous b-roll

*Model + AI gen · Footage · Source: Nate Herk · Cost: $ per clip · Speed: Minutes*

The agent collects or makes the visuals the voiceover mentions: screen recordings, screenshots, generated images and short generated clips, then brings them in on cue.

**When:** Explainers and promos where you describe tools or results and want proof on screen.

**How:**
1. Tag lines in the transcript that need visual proof.
2. Screen-record real tools with Playwright; screenshot sites.
3. Generate a still first, then animate it into a short clip.
4. Frame everything on backing cards so it reads over footage.

**Stack:** Playwright · Nano Banana 3 / GPT Image 2.5 · Kling 4.5 or Seedance 2.6 via `scripts/video.mjs` (fal, Pika or Higgsfield)

**Starter prompt:**
```
Wherever I mention a tool or a result, go and get proof: record the real screen, grab a screenshot, or generate an image and a short clip. Bring each in on the side opposite my face.
```

**Take:** Generate stills, then animate: cleaner than text-to-video

**Watch out:** Generated clips can show physics glitches · Real product screens beat generated ones for accuracy

---

## `triage` Big-footage triage

*Model + footage · Footage · Source: Nate Herk (a large folder of Zoom event recordings) · Cost: Free to low · Speed: Hours of footage, minutes of work*

Point the model at hours of recordings. It transcribes everything, finds the strongest moments and assembles a sizzle reel.

**When:** Webinar and workshop highlights, community events, a Sparta recap from a month of sessions.

**How:**
1. Batch transcribe every file with timestamps.
2. Score moments: energy, laughter, clear one-liners, named takeaways.
3. Pull the top 20–40 candidates as short clips.
4. Assemble to a music grid; add titles and names.

**Stack:** faster-whisper · Gemini for moment scoring · ffmpeg · edit-director skill

**Starter prompt:**
```
Here are this month's session recordings. Transcribe all of them, find the 20 strongest 5–10 second moments, and cut a 60-second sizzle reel on a 120 BPM grid with speaker names.
```

**Take:** Our edit-director skill has a log mode built for this

**Watch out:** Consent and privacy for people on camera

---

## `datareel` Data-driven reels

*Model only · Motion · Source: Adrian · Cost: Free · Speed: Re-render per update · Lab: t1*

A spreadsheet, JSON or PowerPoint drives the scenes. One template becomes many videos: rankings, prices, countdowns, weekly stats.

**When:** Recurring content: weekly AI news top 5, course stats, product price lists, leaderboards.

**How:**
1. Write a script that turns the source into JSON.
2. Build the template around that JSON.
3. Count-ups ease out toward the value; cards flip with perspective.
4. SFX cues come from the same event list as the picture.

**Stack:** Node data script · seek(t) page · synthesized or ElevenLabs SFX

**Starter prompt:**
```
Using this spreadsheet as the data, build a 9:16 countdown reel template: each row flips in as a card, its number counts up, and every flip has a whoosh on the exact frame. Make it re-render for new data with one command.
```

**Take:** Ties and edge cases need designed handling · Perfect for a weekly Sparta Oracle recap

**Watch out:** Empty space when there are few rows · Give cards more than one entrance move

---

## `storyboard` Director's storyboard prompt

*Model only · Direction · Source: Andy Lo · Cost: Free · Speed: One prompt · Lab: t4*

A five-block prompt: Style (every shot), Main character, Transitions (global rule plus per scene), Scenes (timestamps, action, exact VO line), Sound & tech (voice, music, SFX, fps, aspect, length).

**When:** Any narrated explainer or story. It's the fastest way to get a coherent first cut.

**How:**
1. Write STYLE as one paragraph of materials, textures and palette.
2. Describe the character precisely; state that the mouth syncs to VO.
3. Write one transition per scene change; ban hard cuts if the style wants that.
4. List scenes with time ranges and exact VO lines.
5. Specify voice, instruments, SFX per action, fps and aspect.

**Stack:** Claude (chat or Code) · TTS · seek(t) page

**Starter prompt:**
```
STYLE (every shot): …
MAIN CHARACTER: …
TRANSITIONS: one continuous camera, no hard cuts. Scene 1→2: …
SCENES:
- SCENE 1 (0:00–0:08) Title. Action: … VO: "…"
- SCENE 2 (0:08–0:16) …
SOUND & TECH: voice …, music …, SFX …, 16:9, 24 fps, 0:30 total.
```

**Take:** Pairs well with lemo-opuscar's TREATMENT.md for longer films

**Watch out:** Plan for TTS running longer than planned: time scenes from real audio

---

## `treatment` Treatment + cue map first

*Model only · Direction · Source: lemo-opuscar DIRECTOR.md · https://github.com/lemomo-ai/lemo-opuscar/blob/main/DIRECTOR.md · Cost: Free · Speed: Slower, better · Lab: t7*

Before drawing, write a treatment: logline and arc, a benchmark (what to learn, what not to take), shot list with a reason per shot, beat sheet, cue map on a music grid, and a sound table.

**When:** Films over about 20 seconds, anything with a story, anything that must feel directed rather than generated.

**How:**
1. One subject, one goal, one turn; hook in the first 3 s.
2. Pick 1–2 benchmark works; list what to learn and what not to copy.
3. Shot list: framing, angle, move, duration, why.
4. Cue map: tempo, bars, and the beat each cut and action lands on.
5. Sound table: ambience, foley, music state per section.

**Stack:** TREATMENT.md · timeline.js as single source of truth

**Starter prompt:**
```
Before building anything, write TREATMENT.md: logline, arc, benchmark (learn / don't take), shot list with the reason for each shot, a second-by-second beat sheet, a cue map on a music grid, and a sound table. Then build to it.
```

**Take:** Their judging order: sound, rhythm, camera, directing · At least four camera moves and one signature shot

**Watch out:** Takes more tokens and time: 30–60 min per film by their estimate

---

## `styles` Named style library

*Model only · Direction · Source: lemo-opuscar · 39 styles · https://lemomo-ai.github.io/lemo-opuscar/ · Cost: Free (tokens) · Speed: 30–60 min per film · Lab: t7*

39 styles, each with a STYLE.md: what it is, which stories fit, visual, motion and camera language, sound, subtitles, pitfalls they hit, and how the demo was built.

**When:** When you want a look fast and consistent: ink wash, woodcut, 80s cel anime, halftone dossier, Swiss motion, pixel RPG, glass product and more.

**How:**
1. Install the skill (see The shelf) or clone the repo.
2. Ask: "make a 45-second film in the <style> style about <topic>".
3. It asks once about facts, your voice or music, and storyboard review.
4. Study the demo source for engines (brush strokes, ink redraw, CRT).

**Stack:** lemo-opuscar plugin · Kokoro TTS · sample libraries · Playwright

**Starter prompt:**
```
Make a 30-second film in the halftone-dossier style about how Sparta members turn AI news into weekly action. Show me a storyboard first.
```

**Take:** Their STYLE.md template is a model for our own house styles (a Sparta manga STYLE.md) · The demos are reference engines: brush, ink, CRT, 3D DOF

**Watch out:** Demos are CC BY 4.0: credit when reused · Tuned for Opus 5.5, per the author

---

## `craft` Animation principles in code

*Model only · Motion · Source: Ahmed Code · our anim2d engine · Cost: Free · Speed: Craft time · Lab: t3, t4*

Volume-preserving squash and stretch, anticipation, overlap and follow-through, arcs, hit-stop freezes, eased pose-to-pose motion. Written as math, so characters feel alive.

**When:** Any character animation. Without it, code motion looks stiff and floaty.

**How:**
1. Key poses, blended with easing; never switch poses in an if.
2. Anticipation before every big move; overshoot and settle after.
3. Springs on antennas, tails and scarves, recomputed from t=0 so frames stay independent.
4. Freeze 2–4 frames on impact.

**Stack:** anim2d-craft skill · GSAP eases · seeded springs

**Starter prompt:**
```
Animate with real principles: anticipation before each jump, volume-preserving squash on landing, overlap on the antenna, and a 3-frame hit-stop on the impact. Blend all poses with easing.
```

**Take:** Draw an action test sheet (reach, raise, run, kneel) before shots · One world-to-screen function for anything that follows the subject

**Watch out:** Our tests: characters slid instead of walking, a common tell

---

## `handmade` Handmade looks: boil and stepping

*Model only · Motion · Source: Ahmed Code · Andy Lo · Cost: Free · Speed: Fast · Lab: t3, t4*

Line boil (strokes re-jittered 8–12 times a second from a seeded RNG), stepped frame rates, paper grain, torn edges, soft drop shadows. Makes code feel hand-crafted.

**When:** Kids' content, storybook explainers, pixel-art worlds, stop-motion looks.

**How:**
1. Step character poses at 12 fps; keep the camera smooth.
2. Re-seed stroke jitter per step, not per frame.
3. Procedural paper: noise fibres, torn edges, a white cut outline.
4. 12 fps for stop-motion, 24 for film, 30 for UI.

**Stack:** Canvas 2D · seeded noise

**Starter prompt:**
```
Give everything a handmade stop-motion feel: shapes boil slightly 12 times a second from a seeded random generator, poses step on twos, paper textures with torn white edges and soft shadows. Keep the camera smooth.
```

**Take:** Cheap way to hide code-geometry sterility

**Watch out:** A stepped camera reads as lag

---

## `hybrid` AI keyframes + code motion

*Model + AI gen · Motion · Source: Louis Borrego · our Sparta test · Cost: ~$1 · Speed: 20–30 min · Lab: t6*

Image models draw what code can't (manga ink, painterly characters). Code does everything that must be exact: type, wipes, speed lines, camera push, shake, timing.

**When:** Brand pieces with a strong illustrated look. It was the best result in our lab (Sparta manga).

**How:**
1. Generate keyframes with a character reference for identity.
2. Force every image onto the palette with a small script.
3. Leave negative space in each frame for type.
4. Code the motion layer: slams, slice wipes, halftone, flashes, shake.

**Stack:** Nano Banana 3 / GPT Image 2.5 · seek(t) page · GSAP

**Starter prompt:**
```
Generate 4 keyframes of this character in black-and-white manga ink on flat crimson, 16:9, with empty space on the left for type. Then build the film in code: push-ins, type slams, slice wipes, speed lines, and a one-frame flash on the slash.
```

**Take:** Palette lock after generation keeps the brand exact · Stills with a camera push go a long way

**Watch out:** Stills feel less alive than true motion: animate the hero shots too · Don't repeat one transition five times

---

## `flf` First/last-frame transitions

*Model + AI gen · Motion · Source: Louis Borrego (Kling via Higgsfield MCP) · Cost: $0.35–0.70 · Speed: Minutes · Lab: t5, t6*

Give a video model the first and last frame; it invents the motion between them. Chain keyframe pairs for continuous character action.

**When:** Hero moves code can't animate: a character leaping, morphing, falling into the next scene.

**How:**
1. Make keyframes the same aspect and style first.
2. Generate a 5–8 s clip per pair.
3. Re-encode all-intra (-g 1) so it seeks cleanly.
4. Add a middle keyframe if the pose jumps.

**Stack:** Kling 4.5 (`scripts/video.mjs`: fal, Pika or Higgsfield) · ffmpeg

**Starter prompt:**
```
Use Kling with this first and last frame to make a 5-second transition: she springs from the crouch into a mid-air slash. Keep the ink style and flat red background.
```

**Take:** Worked well on style; about $0.35–0.70 per clip

**Watch out:** 720p output softens ink lines: pay for Pro or upscale · 5 s clips snap between distant poses

---

## `scroll` Scroll-scrubbed pages

*Model + web · Web · Source: Louis Borrego · Cost: Free + clip · Speed: Fast · Lab: t5*

Scroll position maps to video time. A pinned section plays a transition frame by frame as you scroll, with type revealing and slice wipes between sections.

**When:** Landing pages, portfolio or course pages, launch sites. Record a scripted scroll to reuse as a video.

**How:**
1. Pin a section; currentTime = progress × duration.
2. Encode with a keyframe on every frame.
3. Reveal type with masks; wipe sections with bands.
4. For video: fake the scroll over time and capture frames.

**Stack:** HTML/CSS/JS or GSAP ScrollTrigger · all-intra MP4 · landing-page-builder skill

**Starter prompt:**
```
Build a scroll page: a pinned hero where scrolling scrubs this clip frame by frame, huge condensed type revealing line by line, a horizontal slice wipe into a cream section with a numbered list that fills red on hover.
```

**Take:** One asset set gives a site and a video

**Watch out:** Normal encodes stutter when scrubbed

---

## `sim` Interactive explainers

*Model + web · Web · Source: Andy Lo (sketch-to-3D catapult) · Cost: Free · Speed: 10–15 min*

A lesson that starts as a hand-drawn sketch and turns into a live Three.js simulation with sliders, so viewers learn by changing the variables.

**When:** Teaching concepts: physics, how an LLM samples tokens, how a prompt changes an output. Great as a Sparta lesson companion.

**How:**
1. Draw the concept as a 2D sketch first.
2. On Play, move the camera into a 3D scene.
3. Expose 3–5 variables as sliders with live plots.
4. Record a guided run for the video version.

**Stack:** Three.js · Canvas · Claude artifacts

**Starter prompt:**
```
Create an interactive demo that starts as a hand-drawn paper sketch of <concept> and becomes a 3D simulation when the user presses Play, with sliders for the key variables so they can experiment.
```

**Take:** Artifacts make these shareable instantly

**Watch out:** 10–15 min of generation for complex sims · Artifacts can't call external APIs; generate audio outside

---

## `three` 3D in code

*Model only · Motion · Source: Ahmed Code · lemo-opuscar 3D styles · Cost: Free · Speed: Slower renders*

Three.js scenes rendered frame by frame: seeded fBm voxel terrain, physical depth of field, ambient occlusion, bloom, rendered at 2× and downsampled.

**When:** Product shots, toy or brick worlds, isometric islands, 3D explainers without Blender.

**How:**
1. Seed every noise function.
2. Soft area lights plus a low-intensity HDRI.
3. Post: DOF, GTAO, bloom, grade (their core/three/post.js).
4. Render at 2× and downsample.

**Stack:** three.js · lemo-opuscar core/three/post.js · Poly Haven HDRIs (CC0)

**Starter prompt:**
```
Build the scene in three.js with soft area lights and a dim HDRI, physical depth of field and ambient occlusion, rendered at 2× and downsampled. All noise seeded.
```

**Take:** HDRI at low intensity reads more real than bright ambient light

**Watch out:** Software GL is slow; GPU headless helps · Orthographic cameras break depth-of-field unless handled

---

## `voice` Voice with a check

*Model only · Audio · Source: Andy Lo · lemo-opuscar · Cost: Free to low · Speed: Minutes · Lab: t4*

One TTS file per line, each transcribed back with Whisper and compared with the script until it passes. The same pass gives word timings for captions and lip sync.

**When:** Any narrated piece. Hebrew: ElevenLabs v4 or Gemini TTS; English locally: Kokoro.

**How:**
1. lines.json → one WAV per line.
2. Transcribe each WAV; re-generate lines that don't match.
3. Keep word timestamps for subtitles.
4. Compress the voice, then set it about 10 dB above the music.

**Stack:** ElevenLabs v4 · Gemini TTS · Kokoro (local) · faster-whisper

**Starter prompt:**
```
Generate the narration one line per file. Transcribe every file back and re-generate any line that doesn't match the script. Use the word timings to place subtitles.
```

**Take:** Their asr_check.py is ready to reuse · Spell numbers out for TTS, write digits in subtitles

**Watch out:** Browser speech voices sound robotic · TTS lines ran longer than planned in our test

---

## `lipsync` Lip sync from audio

*Model only · Audio · Source: Andy Lo · Cost: Free · Speed: Fast · Lab: t4*

The mouth opens with the voice's loudness, computed once per frame. Upgrade: mouth shapes per sound from word or phoneme timings.

**When:** Code-drawn narrators and puppets.

**How:**
1. Compute loudness per frame into mouth.json.
2. Map loudness to mouth-open with a small threshold and smoothing.
3. Upgrade to 5–8 mouth shapes from phoneme timings.

**Stack:** Node or Python loudness analysis · our anim2d rigs

**Starter prompt:**
```
Drive the character's mouth from the narration: compute loudness per frame, smooth it, and map it to mouth-open. Close the mouth fully in pauses.
```

**Take:** Our Sparta promos already use mouth.json

**Watch out:** Loudness-only sync looks puppet-like up close

---

## `score` Score and SFX from the timeline

*Model only · Audio · Source: lemo-opuscar · Ahmed Code · Cost: Free · Speed: Medium · Lab: t1, t3, t7*

Music and sound effects written as events from the same timeline as the picture: real instruments from free sample libraries, plucked strings by physical modelling, synthesis for chiptune and drones, foley at every event.

**When:** When every hit must land on its frame, or when you need an original score without licences.

**How:**
1. timeline.js: sections, BPM, beats, hit points.
2. Score as events (time, instrument, pitch, length, velocity).
3. Foley from window.EV: click, whoosh, thump, paper.
4. A cue-check script compares each visual hit with its music cue. Aim for 0 ms.
5. Mix: duck under voice, balance low end, loudnorm to −14 LUFS.

**Stack:** lemo-opuscar sampler.py, pluck.py, sfx.py, mux.sh · VSCO 2 CE / VCSL (CC0) · ElevenLabs music as an alternative

**Starter prompt:**
```
Write an original score from the cue map using the style's own instruments (not generic piano and strings). Put a foley sound on every visible action from the event list, duck music under the voice, and master to −14 LUFS.
```

**Take:** At least two real silences before the peak · Use sound as a transition twice (J-cut / L-cut)

**Watch out:** Pure synthesis sounds retro and thin for finished work · Synthetic scores get bass-heavy: measure per band

---

## `qa` Self-check loop

*Model only · Review · Source: Nate · Ahmed · lemo-opuscar §8 · Cost: Free · Speed: Minutes · Lab: t2, t3*

Render contact sheets and key-action strips, look for overlaps, clipping, typos, faces covered and blank frames, patch and re-render. Then check the final file: loudness, black frames, speech-to-text on the mix.

**When:** Every piece, before every full render. It's the biggest quality lever.

**How:**
1. Contact sheet every 1–2 s; strips at 0.2 s for key actions.
2. Programmatic checks: overlay vs face box, text overflow, safe areas.
3. Optional AI vision pass as a first filter.
4. ffmpeg ebur128 and blackdetect on the final file.
5. Watch once at full speed with sound.

**Stack:** sheet.py · Gemini (MP4 watch) · ffmpeg

**Starter prompt:**
```
Before the full render, make a contact sheet (one frame every 1.5 s) and 0.2 s strips of each key action. List every overlap, clipped element, typo or unreadable text, fix them, and show me the sheet.
```

**Take:** Our rule: send a sheet and a 20 s sample before any full render

**Watch out:** AI vision QA got about half its claims wrong in test 3: always confirm

---

## `refskill` Reference to skill

*Model only · Direction · Source: Nate Herk · Cost: Free · Speed: One session · Lab: t5, t6*

Show the model a video you admire, have it explain why it works (pacing, frame types, energy), save that as a reusable skill, then test it on a different brand.

**When:** Building a house style: a Sparta manga skill, a Guyaga explainer skill.

**How:**
1. Analyse the reference with Gemini (we have ai-video-analyzer).
2. Extract rules: palette, type, motion curves, shot lengths, transitions.
3. Write them into a SKILL.md or STYLE.md.
4. Test on a new topic and refine.

**Stack:** ai-video-analyzer · skill-creator

**Starter prompt:**
```
Analyse this video: why is its design, pacing and energy so good? Turn that into a skill, then test it by making a 15-second reel about <topic> that feels unmistakably on-brand.
```

**Take:** Exactly what this hub started from: Louis's style became our Sparta test

**Watch out:** Copy grammar, not characters, logos or shots

