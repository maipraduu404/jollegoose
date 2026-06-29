"use client";

import { useState } from "react";
import type { DuckResult } from "@/lib/types";
import DuckMascot from "./DuckMascot";

interface ResultViewProps {
  result: DuckResult;
  onReplay: () => void;
}

export default function ResultView({ result, onReplay }: ResultViewProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = (() => {
    if (typeof window === "undefined") return "";
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("result", result.key);
    return url.toString();
  })();

  const shareText = `ฉันเป็น ${result.name} ในเรื่อง “บ้านที่รอคุณอยู่” — ${result.tagline}`;

  async function handleShare() {
    // Prefer the native share sheet on mobile (LINE / Facebook / etc.)
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "บ้านที่รอคุณอยู่",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled or unsupported — fall through to copy
      }
    }
    await handleCopy();
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard blocked — show the raw link as a last resort
      window.prompt("คัดลอกลิงก์นี้เพื่อแชร์", shareUrl);
    }
  }

  return (
    <div className="flex flex-col items-center text-center animate-fade-in-up">
      <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
        ผลลัพธ์ของคุณคือ
      </p>

      <div
        className="mt-4 flex h-44 w-44 items-center justify-center rounded-full"
        style={{ backgroundColor: `${result.color}1a` }}
      >
        <DuckMascot color={result.color} size={150} />
      </div>

      <h1
        className="mt-6 text-3xl font-bold"
        style={{ color: result.color }}
      >
        {result.name}
      </h1>
      <p className="mt-2 font-serif text-lg italic text-slate-600">
        “{result.tagline}”
      </p>

      <p className="mt-6 font-serif text-[17px] leading-relaxed text-slate-700">
        {result.description}
      </p>

      <div
        className="mt-7 w-full rounded-2xl p-5 text-left"
        style={{ backgroundColor: `${result.color}12` }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: result.color }}
        >
          JelloDucks ช่วยคุณได้
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
          {result.hook}
        </p>
      </div>

      {/* CTAs */}
      <div className="mt-8 flex w-full flex-col gap-3">
        <a
          href="https://jelloducks.com"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl px-6 py-4 text-center font-semibold text-white shadow-md transition-transform active:scale-[0.99]"
          style={{ backgroundColor: result.color }}
        >
          ทดลองใช้ JelloDucks ฟรี
        </a>

        <button
          type="button"
          onClick={handleShare}
          className="rounded-2xl border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 shadow-sm transition-transform hover:border-brand active:scale-[0.99]"
        >
          {copied ? "คัดลอกลิงก์แล้ว ✓" : "แชร์ให้เพื่อน"}
        </button>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            {copied ? "คัดลอกแล้ว ✓" : "คัดลอกลิงก์"}
          </button>
          <button
            type="button"
            onClick={onReplay}
            className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            เล่นใหม่อีกครั้ง
          </button>
        </div>
      </div>

      <p className="mt-8 text-xs text-slate-400">บ้านที่รอคุณอยู่ · JelloDucks</p>
    </div>
  );
}
