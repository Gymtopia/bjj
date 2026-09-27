import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import manifest from "./manifest.json";
import { AppScene, BLIP_AT, Coach, EndCard, FirstWeek, HoursText, OnePage, PILE, PILE_FREEZE, PILE_LAND, PileUp, STEP_AT } from "./scenes";
import { Background, SceneFade } from "./ui";
import { MAIN_DURATION, SCENES, f } from "./timing";

const at = (k: keyof typeof SCENES) => f(SCENES[k][0]);
const len = (k: keyof typeof SCENES) => f(SCENES[k][1] - SCENES[k][0]);

const RING_AT = f(3);

// Every SFX hit, absolute frames. Music ducks around each one.
const SFX: { file: string; at: number; vol: number }[] = [
  ...PILE.map((_, i) => ({ file: "ping", at: PILE_LAND(i), vol: 0.5 + i * 0.06 })),
  { file: "stop", at: PILE_FREEZE, vol: 0.9 },
  { file: "whoosh", at: at("onePage") - 6, vol: 0.7 },
  { file: "click", at: at("onePage") + 22, vol: 0.8 },
  { file: "tap", at: at("resultsApp") + RING_AT, vol: 0.8 },
  { file: "chime", at: at("resultsApp") + RING_AT + 8, vol: 0.6 },
  { file: "tap", at: at("evoltApp") + RING_AT, vol: 0.8 },
  { file: "chime", at: at("evoltApp") + RING_AT + 8, vol: 0.6 },
  ...STEP_AT.map((s) => ({ file: "tick", at: at("firstWeek") + s, vol: 0.8 })),
  { file: "rise", at: at("firstWeek") + STEP_AT[2] - 12, vol: 0.6 },
  { file: "blip", at: at("hoursText") + BLIP_AT, vol: 0.8 },
  { file: "settle", at: at("endCard") + 4, vol: 1 },
];

const musicVolume = (frame: number) => {
  const base = 0.8;
  const duck = SFX.some((s) => frame >= s.at - 3 && frame <= s.at + 12) ? 0.5 : 1; // -6dB
  // Scene 7: drop the bed to a pad so the two lines land in near-silence.
  const pad = interpolate(frame, [at("coach") - 10, at("coach") + 10, at("endCard") - 5, at("endCard") + 5], [1, 0.35, 0.35, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tail = interpolate(frame, [MAIN_DURATION - 15, MAIN_DURATION], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return base * duck * pad * tail;
};

export const Main: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Sequence from={at("pileUp")} durationInFrames={len("pileUp")}><SceneFade duration={len("pileUp")}><PileUp /></SceneFade></Sequence>
    <Sequence from={at("onePage")} durationInFrames={len("onePage")}><SceneFade duration={len("onePage")}><OnePage /></SceneFade></Sequence>
    <Sequence from={at("resultsApp")} durationInFrames={len("resultsApp")}>
      <SceneFade duration={len("resultsApp")}>
        <AppScene file="app-resultstc.png" label="ResultsTC app store listing (phone capture)" title="ResultsTC app" sub="Book your sessions here." ring={{ x: 370, y: 205 }} ringAt={RING_AT} />
      </SceneFade>
    </Sequence>
    <Sequence from={at("evoltApp")} durationInFrames={len("evoltApp")}>
      <SceneFade duration={len("evoltApp")}>
        <AppScene file="app-evolt-active.png" label="EVOLT Active app store listing (phone capture)" title="EVOLT Active app" sub="Your Muscle Protection Scan results live here." ring={{ x: 370, y: 205 }} ringAt={RING_AT} />
      </SceneFade>
    </Sequence>
    <Sequence from={at("firstWeek")} durationInFrames={len("firstWeek")}><SceneFade duration={len("firstWeek")}><FirstWeek /></SceneFade></Sequence>
    <Sequence from={at("hoursText")} durationInFrames={len("hoursText")}><SceneFade duration={len("hoursText")}><HoursText /></SceneFade></Sequence>
    <Sequence from={at("coach")} durationInFrames={len("coach")}><SceneFade duration={len("coach")}><Coach /></SceneFade></Sequence>
    <Sequence from={at("endCard")} durationInFrames={len("endCard")}><EndCard /></Sequence>

    {manifest.music && <Audio src={staticFile(`music/${manifest.music}`)} volume={musicVolume} />}
    {SFX.map((s, i) => (
      <Sequence key={i} from={s.at} durationInFrames={f(2.5)}>
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
