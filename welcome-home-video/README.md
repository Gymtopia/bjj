# Welcome Home product video

The storyboard is in `STORYBOARD.md` (approved). The build is a Remotion project in `remotion/`.

## Finish the 16:9 cut

1. Drop the real captures into `remotion/public/captures/` using these exact names:
   | File | What | Suggested capture size |
   |---|---|---|
   | `welcome-home-hero.png` | /welcome-home, top of page | 1300×700 viewport, @2x |
   | `app-resultstc.png` | ResultsTC app store listing, phone | 440×900 viewport, @2x |
   | `app-evolt-active.png` | EVOLT Active app store listing, phone | 440×900 viewport, @2x |
   | `welcome-home-first-week.png` | First-week path section | 860×760, @2x |
   | `welcome-home-hours-text.png` | Hours + text-line section (taller is fine, it scrolls) | 780 wide, @2x |
   | `welcome-home-full.png` | Full-page screenshot | 1400 wide, @2x |
2. Drop the music into `remotion/public/music/` (any mp3/wav/m4a).
3. `cd remotion && npm i && npm run sfx && node scripts/manifest.mjs && npm run render:16x9`

Any capture that is missing renders as a labeled "CAPTURE PENDING" slot, so a draft can never pass for final footage.

## Tunables
- Scene timing: `src/timing.ts` (re-snap to the track's downbeats).
- Install-button ring position: the `ring` prop in `src/Main.tsx` (set once the real listing is in).
- Scene 6 claim: `TEXT_LINE_SUB` in `src/scenes.tsx`.
