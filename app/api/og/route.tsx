import { ImageResponse } from "next/og";
import { RESULTS, isTrait } from "@/lib/results";
import {
  NOTO_THAI_700_B64,
  NOTO_LATIN_700_B64,
  b64ToArrayBuffer,
} from "@/lib/ogFonts";

// Edge runtime inlines fonts/wasm as base64, avoiding the filesystem path
// resolution that breaks @vercel/og's Node variant on non-ASCII paths.
export const runtime = "edge";

// Decode the bundled Thai + Latin subsets once. Both are needed so Thai result
// names and Latin labels all have glyphs — satori throws on any missing one.
const fontThai = b64ToArrayBuffer(NOTO_THAI_700_B64);
const fontLatin = b64ToArrayBuffer(NOTO_LATIN_700_B64);

/**
 * Per-result Open Graph image (1200x630) for Facebook / LINE previews.
 * Hit /api/og?result=accountant — falls back to a generic cover otherwise.
 */
export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const param = searchParams.get("result");
  const result = isTrait(param) ? RESULTS[param] : null;

  const color = result?.color ?? "#56a5dd";
  const heading = result ? result.name : "บ้านที่รอคุณอยู่";
  const sub = result ? result.tagline : "คุณเป็นเจ้าของร้านแบบไหน";
  const eyebrow = result ? "ผลลัพธ์ของคุณคือ" : "JELLODUCKS";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f7f9fb",
          backgroundImage: `radial-gradient(circle at 50% 18%, ${color}26, #f7f9fb 60%)`,
        }}
      >
        {/* duck */}
        <svg width="220" height="220" viewBox="0 0 200 200">
          <ellipse cx="100" cy="178" rx="56" ry="10" fill={color} opacity="0.18" />
          <path
            d="M44 118c0-31 25-56 56-56s56 25 56 56c0 27-22 46-56 46s-56-19-56-46z"
            fill={color}
          />
          <circle cx="100" cy="78" r="40" fill={color} />
          <circle cx="88" cy="74" r="6.5" fill="#1f2933" />
          <circle cx="112" cy="74" r="6.5" fill="#1f2933" />
          <path
            d="M90 90h20c5 0 9 4 9 9s-4 9-9 9H90c-5 0-9-4-9-9s4-9 9-9z"
            fill="#f4a623"
          />
        </svg>

        <div
          style={{
            fontSize: 30,
            color: "#94a3b8",
            marginTop: 24,
            letterSpacing: 4,
          }}
        >
          {eyebrow}
        </div>
        <div style={{ fontSize: 76, color, marginTop: 8 }}>{heading}</div>
        <div style={{ fontSize: 38, color: "#475569", marginTop: 14 }}>
          {sub}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Noto Sans Thai", data: fontThai, weight: 700, style: "normal" },
        { name: "Noto Sans Thai", data: fontLatin, weight: 700, style: "normal" },
      ],
    }
  );
}
