import React from "react";
import Svg, { Path, Circle, Rect } from "react-native-svg";
import { VastoIconName } from "./iconTypes";

const paths: Record<VastoIconName, string> = {
  "home": `<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>`,
  "shots": `<path d="m7 4 13 8-13 8z"/>`,
  "plus": `<path d="M12 5v14M5 12h14"/>`,
  "groups": `<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 15c3.3-.5 6 1.7 6 5"/>`,
  "profile": `<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>`,
  "search": `<circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.2 16.2 4.5 4.5"/>`,
  "heart": `<path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"/>`,
  "mail": `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>`,
  "message": `<path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9.5 9.5 0 0 1-4-.9L3 21l1.8-4.5A8.3 8.3 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/>`,
  "share": `<path d="M7 17 19 5M8 5h11v11"/>`,
  "arrow-up": `<path d="M12 19V5m-7 7 7-7 7 7"/>`,
  "arrow-left": `<path d="m15 18-6-6 6-6M9 12h12"/>`,
  "arrow-right": `<path d="M9 18l6-6-6-6m6 6H3"/>`,
  "close": `<path d="m18 6-12 12M6 6l12 12"/>`,
  "more": `<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>`,
  "play": `<path d="m7 4 13 8-13 8z"/>`,
  "pause": `<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>`,
  "send": `<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>`,
  "check": `<path d="m5 12 4 4L19 6"/>`,
  "check-circle": `<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  "settings": `<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.8Z"/>`,
  "bell": `<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>`,
  "camera": `<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="14" r="4"/>`,
  "image": `<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>`,
  "video": `<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>`,
  "mic": `<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8"/>`,
  "paperclip": `<path d="m8 12 7-7a4 4 0 0 1 6 6l-9 9a6 6 0 0 1-8-8l9-9"/>`,
  "smile": `<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 3 4 3 4-3 4-3M9 9h.01M15 9h.01"/>`,
  "bookmark": `<path d="M6 3h12v18l-6-4-6 4z"/>`,
  "edit": `<path d="m4 16-.8 4.8L8 20l11-11-4-4zM13.5 5.5l4 4"/>`,
  "trash": `<path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/>`,
  "eye": `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>`,
  "eye-off": `<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1 0 2-.2 2.8-.5"/>`,
  "lock": `<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>`,
  "unlock": `<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>`,
  "user-plus": `<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6m-3-3h6"/>`,
  "users": `<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>`,
  "globe": `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>`,
  "link": `<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>`,
  "copy": `<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>`,
  "filter": `<path d="M4 6h16M7 12h10m-7 6h4"/>`,
  "sort": `<path d="M8 6h12M8 12h8M8 18h4M4 4v16m-3-3 3 3 3-3"/>`,
  "calendar": `<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>`,
  "clock": `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  "location": `<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>`,
  "info": `<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/>`,
  "help": `<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.8c-1.1 1-1.8 1.3-1.8 3M12 17h.01"/>`,
  "warning": `<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5m0 3h.01"/>`,
  "logout": `<path d="M10 17l5-5-5-5m5 5H3M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>`,
  "refresh": `<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3"/>`,
  "chevron-down": `<path d="m6 9 6 6 6-6"/>`,
  "chevron-up": `<path d="m6 15 6-6 6 6"/>`,
  "chevron-left": `<path d="m15 18-6-6 6-6"/>`,
  "chevron-right": `<path d="m9 18 6-6-6-6"/>`
};

type Props = {
  name: VastoIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  fill?: string;
};

export function VastoIcon({
  name, size = 24, color = "currentColor", strokeWidth = 1.9, fill = "none",
}: Props) {
  // Paths are stored as SVG path markup. Render with native SVG elements below.
  const markup = paths[name];
  const pathMatches = [...markup.matchAll(/<path d="([^"]+)"\/>/g)];
  const circleMatches = [...markup.matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)"\/>/g)];
  const rectMatches = [...markup.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"(?: rx="([^"]+)")?\/>/g)];
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {pathMatches.map((m, i) => <Path key={`p${i}`} d={m[1]} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />)}
      {circleMatches.map((m, i) => <Circle key={`c${i}`} cx={Number(m[1])} cy={Number(m[2])} r={Number(m[3])} stroke={color} strokeWidth={strokeWidth} fill={fill} />)}
      {rectMatches.map((m, i) => <Rect key={`r${i}`} x={Number(m[1])} y={Number(m[2])} width={Number(m[3])} height={Number(m[4])} rx={Number(m[5] || 0)} stroke={color} strokeWidth={strokeWidth} fill={fill} />)}
    </Svg>
  );
}
