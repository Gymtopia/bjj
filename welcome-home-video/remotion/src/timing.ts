// Scene boundaries in seconds, per the approved storyboard.
// Re-snap these to the track's downbeats once the music file lands.
export const FPS = 30;
export const SCENES = {
  pileUp: [0, 5],
  onePage: [5, 10],
  resultsApp: [10, 19],
  evoltApp: [19, 28],
  firstWeek: [28, 40],
  hoursText: [40, 48],
  coach: [48, 55],
  endCard: [55, 60],
} as const;
export const MAIN_DURATION = 60 * FPS;
export const f = (s: number) => Math.round(s * FPS);
