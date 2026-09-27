import { Img, staticFile } from "remotion";
import manifest from "./manifest.json";
import { BODY, C, HEAD } from "./brand";

// Real screen capture if it exists in public/captures, otherwise a clearly
// labeled placeholder so nobody mistakes a draft for final footage.
export const Capture: React.FC<{
  file: string;
  label: string;
  width: number;
  height: number;
  offsetY?: number;
  style?: React.CSSProperties;
  // Background use: show only a small corner tag instead of a full placeholder.
  quiet?: boolean;
}> = ({ file, label, width, height, offsetY = 0, style, quiet }) => {
  const frame: React.CSSProperties = {
    width, height, overflow: "hidden", borderRadius: 20, position: "relative",
    boxShadow: "0 30px 80px rgba(0,0,0,0.45)", ...style,
  };
  if ((manifest.captures as string[]).includes(file)) {
    return (
      <div style={frame}>
        <Img src={staticFile(`captures/${file}`)} style={{ width: "100%", transform: `translateY(${-offsetY}px)` }} />
      </div>
    );
  }
  if (quiet) {
    return (
      <div style={{ ...frame, boxShadow: "none", background: "transparent" }}>
        <div style={{ position: "absolute", left: 24, bottom: 24, fontFamily: BODY, fontSize: 22, color: C.yellow, border: `2px dashed ${C.yellow}`, padding: "6px 14px", borderRadius: 8 }}>CAPTURE PENDING: {file}</div>
      </div>
    );
  }
  return (
    <div style={{ ...frame, background: C.purpleDeep, border: `4px dashed ${C.yellow}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, boxSizing: "border-box" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: Math.min(40, width / 14), color: C.yellow, letterSpacing: 2 }}>CAPTURE PENDING</div>
      <div style={{ fontFamily: BODY, fontSize: 30, color: C.white, opacity: 0.85, textAlign: "center", padding: "0 40px" }}>{label}</div>
      <div style={{ fontFamily: BODY, fontSize: 22, color: C.white, opacity: 0.5 }}>public/captures/{file}</div>
    </div>
  );
};
