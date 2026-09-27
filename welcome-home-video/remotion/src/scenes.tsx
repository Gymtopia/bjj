import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { BODY, C, HEAD, TAGLINE, URL_TEXT } from "./brand";
import { Capture } from "./Capture";
import { Body, Headline, Ring, Underline } from "./ui";
import { f } from "./timing";

// Scene 6 claim. Change to "Text us anytime." if the text line is automated first.
export const TEXT_LINE_SUB = "Questions? Text us. A real person answers.";

export const PILE = [
  { text: "Which app books sessions?", x: 180, y: 170, r: -6 },
  { text: "Where are my scan results?", x: 1180, y: 140, r: 5 },
  { text: "What are the hours?", x: 260, y: 640, r: 4 },
  { text: "Who do I text?", x: 1320, y: 620, r: -4 },
  { text: "Which days am I coming in?", x: 700, y: 760, r: -2 },
  { text: "When is my assessment?", x: 760, y: 90, r: 3 },
];
const ICONS = [
  { x: 560, y: 330, color: C.red },
  { x: 1240, y: 420, color: C.yellow },
];
export const PILE_LAND = (i: number) => 8 + i * 13; // frame each note lands; SFX pings reuse this
export const PILE_FREEZE = f(3.8);

export const PileUp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shake = frame < PILE_FREEZE ? Math.sin(frame * 1.7) * 2 : 0;
  return (
    <AbsoluteFill>
      {PILE.map((n, i) => {
        const p = spring({ frame: frame - PILE_LAND(i) + 6, fps, config: { damping: 14, stiffness: 160 } });
        return (
          <div key={n.text} style={{ position: "absolute", left: n.x, top: n.y + (1 - p) * -500 + shake, transform: `rotate(${n.r}deg) scale(${0.6 + p * 0.4})`, opacity: p, background: i % 2 ? C.white : "#fff4cc", padding: "22px 30px", borderRadius: 14, fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.purpleDeep, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
            {n.text}
          </div>
        );
      })}
      {ICONS.map((ic, i) => {
        const p = spring({ frame: frame - (30 + i * 20), fps, config: { damping: 12 } });
        return <div key={i} style={{ position: "absolute", left: ic.x, top: ic.y, width: 120, height: 120, borderRadius: 28, background: ic.color, transform: `scale(${p}) rotate(${i ? 8 : -8}deg)`, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }} />;
      })}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `rgba(26,0,71,${interpolate(frame, [PILE_FREEZE, PILE_FREEZE + 6], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <Headline delay={PILE_FREEZE} size={120} style={{ textAlign: "center" }}>
          Day one.<br /><span style={{ color: C.yellow }}>Too much to remember.</span>
        </Headline>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const OnePage: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 24], [0.3, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
      <Headline delay={20} size={84}>One page has all of it.</Headline>
      <div style={{ marginTop: 40, transform: `scale(${scale})`, transformOrigin: "top center" }}>
        <div style={{ background: "#e9e6f2", borderRadius: "20px 20px 0 0", height: 44, width: 1300, display: "flex", alignItems: "center", gap: 10, paddingLeft: 20, boxSizing: "border-box" }}>
          {[C.red, C.yellow, "#8f86a8"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
          <div style={{ marginLeft: 20, fontFamily: BODY, fontSize: 22, color: "#444" }}>{URL_TEXT}</div>
        </div>
        <Capture file="welcome-home-hero.png" label="Live /welcome-home page, top of page (hero)" width={1300} height={700} style={{ borderRadius: "0 0 20px 20px" }} />
      </div>
      <div style={{ position: "absolute", bottom: 36, right: 60, fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: C.yellow, ...{ opacity: interpolate(frame, [40, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) } }}>{TAGLINE}</div>
    </AbsoluteFill>
  );
};

// Scenes 3 and 4: store listing in a phone frame + label on the right.
export const AppScene: React.FC<{ file: string; label: string; title: string; sub: string; ring: { x: number; y: number }; ringAt: number }> = ({ file, label, title, sub, ring, ringAt }) => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, f(9)], [1, 1.08]);
  return (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 140px", gap: 110 }}>
      <div style={{ position: "relative", transform: `scale(${push})`, border: "14px solid #111", borderRadius: 56, overflow: "hidden" }}>
        <Capture file={file} label={label} width={440} height={900} style={{ borderRadius: 42, boxShadow: "none" }} />
        <Ring delay={ringAt} x={ring.x} y={ring.y} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <Headline delay={8} size={96}>{title}</Headline>
        <Underline delay={20} width={380} />
        <Body delay={30} size={54}>{sub}</Body>
      </div>
    </AbsoluteFill>
  );
};

export const STEP_AT = [f(2.5), f(5.5), f(8.5)]; // relative to firstWeek start
const STEPS = [
  { t: "Body Mapping Assessment", s: "Results CST Matrix" },
  { t: "Your first sessions", s: "Meet your coach on the floor" },
  { t: "Pick your 2 to 4 days", s: "Set the week that fits your life" },
];

export const FirstWeek: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 110px", gap: 80 }}>
      <Capture file="welcome-home-first-week.png" label="/welcome-home: first-week path section" width={860} height={760} />
      <div style={{ display: "flex", flexDirection: "column", gap: 30, flex: 1 }}>
        <Headline delay={6} size={92}>Your first week</Headline>
        {STEPS.map((st, i) => {
          const on = spring({ frame: frame - STEP_AT[i], fps, config: { damping: 200 } });
          return (
            <div key={st.t} style={{ display: "flex", alignItems: "center", gap: 28, opacity: 0.35 + on * 0.65 }}>
              <div style={{ width: 92, height: 92, borderRadius: 46, flexShrink: 0, background: on > 0.5 ? C.yellow : "transparent", border: `5px solid ${C.yellow}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 46, color: on > 0.5 ? C.purpleDeep : C.yellow }}>{i + 1}</div>
              <div>
                <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: C.white }}>{st.t}</div>
                <div style={{ fontFamily: BODY, fontSize: 34, color: C.white, opacity: 0.8 }}>{st.s}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const BLIP_AT = f(3);
export const HoursText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bubble = spring({ frame: frame - BLIP_AT, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "0 110px", gap: 80 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 860 }}>
        <Headline delay={6} size={84} style={{ whiteSpace: "nowrap" }}>Hours. Text line.<br /><span style={{ color: C.yellow }}>Right here.</span></Headline>
        <Body delay={24} size={50}>{TEXT_LINE_SUB}</Body>
      </div>
      <div style={{ position: "relative" }}>
        <Capture file="welcome-home-hours-text.png" label="/welcome-home: hours + text line section" width={780} height={700} offsetY={interpolate(frame, [0, f(8)], [0, 120])} />
        <div style={{ position: "absolute", right: -30, bottom: -40, transform: `scale(${bubble})`, transformOrigin: "bottom right", background: C.red, color: C.white, fontFamily: BODY, fontWeight: 700, fontSize: 38, padding: "24px 34px", borderRadius: "30px 30px 6px 30px", boxShadow: "0 14px 34px rgba(0,0,0,0.4)" }}>
          Hi! Quick question about my first visit…
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Coach: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", opacity: 0.28 }}>
        <Capture file="welcome-home-full.png" label="/welcome-home: full-page capture (slow scroll)" width={1400} height={1080} offsetY={interpolate(frame, [0, f(7)], [0, 1400])} style={{ borderRadius: 0, boxShadow: "none" }} quiet />
      </div>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 40, alignItems: "center" }}>
        <Headline delay={6} size={104}>You have a coach now.</Headline>
        <Headline delay={f(2.6)} size={80} color={C.yellow}>Your job is to walk through the door.</Headline>
      </div>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: C.purple }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <Headline delay={4} size={96}>{URL_TEXT}</Headline>
      <Underline delay={14} width={1500} dur={24} />
    </div>
  </AbsoluteFill>
);
