import { ImageResponse } from "next/og";
import { OG_COLORS } from "@/lib/og";

// Home-screen icon for iPhone/iPad, matching app/icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: OG_COLORS.ink,
        }}
      >
        <svg width="69" height="110" viewBox="725 300 550 880">
          <path fill="#FFFFFF" d="M725 860h150v320h-150zM925 660h150v520h-150zM1125 460h150v720h-150z" />
          <circle cx="1200" cy="360" r="60" fill="#C6FF00" />
        </svg>
      </div>
    ),
    size
  );
}
