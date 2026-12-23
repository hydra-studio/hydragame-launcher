# Mu2 Launcher, stage 1 (visual only): design

Date: 2026-12-23. Status: awaiting approval.

## Intent

Mu2 (developed by Hydra Studio) has no launcher yet. Stage 1 delivers the launcher's **look and animations only**: a polished, frameless desktop window that a player would recognise as the front door of the game. No real patching, login, server check or settings work yet; every dynamic value (progress, server status, news) is simulated or read from local sample data. The design is inspired by the Ragnarok Brasil launcher (observed running on 2026-12-23), adapted to Mu2's identity.

## Goals

- Pixel-considered 1000x600 frameless window with the same information architecture as the reference.
- The same animation vocabulary as the reference: auto-rotating class showcase with elemental-style accent change, floating fanned cards, rising golden particles, animated status dot, progress bar and slide indicator.
- Showcase slides per **class**, not per element. Seven slides, one per launch class (up to 3rd class): Dark Wizard, Dark Knight, Elf, Magic Gladiator, Dark Lord, Summoner, Rage Fighter.
- Each slide shows six cards: three mastery sets (levels 400 to 800) each with its weapon pair. Names and bonuses come from the client's `MasterySets.json`, not invented.
- Structured so stage 2 (real patching, server status, login handoff, settings) plugs in without rewriting the UI.

## Non-goals

- No downloading, hash verification, launching the game, account login or real settings dialog. The Configurar, Verificar and Pasta buttons are visual (hover/press states only); JOGAR is a simulated state machine.
- No mascot (decided).
- No installer, auto-update of the launcher itself or code signing.
- No localisation framework; texts are pt-BR constants (a string table is kept so stage 2 can add languages).

## Anti-goals

- Copying the reference's art, logo, wording or assets. Only layout and motion ideas are borrowed.
- Placeholder art. If a class has no finished art, the slide is not shipped (see art pipeline).
- Calling the game "Hydra": the game is **Mu2**; "Hydra Studio" appears only as a studio credit in the footer.

## Constraints

- Electron desktop app, Windows first.
- A UI framework is required (not hand-written HTML/CSS).
- Repo: `hydra-studio/hydragame-launcher` (empty today). Commits and pushes only when the user asks.
- Texts to the user in pt-BR, code, comments and commit messages in English.
- Art must be original: renders of the Mu2 client's own models, framed and lit in code. Internet images may be used as composition reference only.

## Approaches considered

1. **Renders from the Unity client (art) + framework UI (chosen).** Class characters wearing the mastery sets and individual item renders come from the client's models; card frames, glow, tint, parallax and particles are built in the UI. Trade-off: needs Unity open once to bake the images, and the models of every set must be imported; in return the art is original and consistent, and cheap to restyle without re-rendering.
2. **Internet images.** Fast, but inconsistent style and resolution, and unclear usage rights for a commercial product. Rejected.
3. **User-supplied illustrations.** Highest ceiling for hero art, but blocks the work on content that does not exist yet. Kept as an optional upgrade: a slide's hero image is one swappable file.

## Technology (my calls)

- **Electron + electron-vite**, **React 18 + TypeScript**, **Tailwind CSS**, **Framer Motion** (`motion`) for transitions, card float and slide choreography. Particles use a small canvas component. Chosen because the UI is a few animated, state-driven components; React gives clean slide/tab state, Framer Motion covers the choreography, Tailwind keeps the golden-dark theme in tokens.
- **Frameless window** (`frame: false`), custom minimize and close buttons, draggable header region.
- **Fonts, bundled locally (no network):** Cinzel (titles, logo, slide titles; OFL) and Inter (body and numbers; OFL). My call, open to change.
- **Data:** `slides.json` (class, accent colour, tags, signature skills, six card references), `news.json`, `rules.txt`-style list and a fake update log. A `LauncherState` store holds simulated progress and server status; stage 2 replaces its source with IPC calls.
- Layout reference (px): left column ~410 wide (logo, status pill, three tab pills, tab content, three footer buttons), right showcase (class label and tags top, hero art centre, cards fanned behind, title and skills bottom, 7 slide ticks), bottom bar ~85 high (status text, progress bar with percentage, version and copyright, big JOGAR button).

## Art pipeline

1. From the client's `MasterySets.json`, choose for each of the 7 classes the three mastery sets and weapon pairs for levels 400 to 800.
2. In Unity (via the client project), render each class character wearing its set (transparent PNG, one per class) and each armour set and weapon pair as an item render (transparent PNG).
3. Post-process and compose cards in the UI: frame, rarity glow, name plate, slight tilt. Backgrounds are generated gradients plus a soft vignette in the class accent colour.
4. Output lives in `src/renderer/assets/classes/<class>/` with a manifest. A script (`tools/`) can regenerate the manifest; the Unity render step is documented, not automated, in stage 1.

## Left to the builder

- Exact accent colour per class, easing curves and timings (reference rotates a slide about every 10 s).
- How many pieces make up each card (full set icon vs. chest-piece icon) once the renders exist.
- Sample news and update-log wording (must read like real Mu2 content, taken from existing patch notes where possible).
- Window shadow, minimize behaviour and tray; none is required in stage 1.

## Calls I made, for you to check

- React + TypeScript + Tailwind + Framer Motion as the framework stack.
- Cinzel and Inter as fonts.
- Seven slides ordered by class (listed above), six cards each, three sets plus weapons.
- Studio credit "Hydra Studio" only in the footer.
- No mascot; the empty space on the progress bar edge stays clean.
