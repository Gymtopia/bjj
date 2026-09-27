import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { BODY, C, HEAD } from "./brand";

export const Background: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 30% 20%, #3d0aa0 0%, ${C.purple} 45%, ${C.purpleDeep} 100%)` }} />
);

// Fades a whole scene in and out so cuts never feel abrupt to this audience.
export const SceneFade: React.FC<{ duration: number; children: React.ReactNode }> = ({ duration, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", inset: 0, opacity }}>{children}</div>;
};

export const useRise = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return { opacity: p, transform: `translateY(${(1 - p) * 40}px)` };
};

export const Headline: React.FC<{ children: React.ReactNode; delay?: number; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, delay = 0, size = 88, color = C.white, style }) => (
  <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: size, lineHeight: 1.08, color, letterSpacing: -1, ...useRise(delay), ...style }}>{children}</div>
);

export const Body: React.FC<{ children: React.ReactNode; delay?: number; size?: number; style?: React.CSSProperties }> = ({ children, delay = 0, size = 46, style }) => (
  <div style={{ fontFamily: BODY, fontWeight: 400, fontSize: size, lineHeight: 1.3, color: "rgba(255,255,255,0.92)", ...useRise(delay), ...style }}>{children}</div>
);

// Yellow bar that draws left to right under a word or line.
export const Underline: React.FC<{ delay: number; width: number; dur?: number }> = ({ delay, width, dur = 18 }) => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [delay, delay + dur], [0, width], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return <div style={{ height: 10, width: w, background: C.yellow, borderRadius: 5 }} />;
};

// Red-orange ring that pulses onto a point of interest (e.g. an install button).
export const Ring: React.FC<{ delay: number; x: number; y: number; size?: number }> = ({ delay, x, y, size = 150 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 120 } });
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: "50%", border: `8px solid ${C.red}`, transform: `scale(${p})`, opacity: Math.min(1, p * 1.5), boxShadow: `0 0 30px ${C.red}88` }} />
  );
};
