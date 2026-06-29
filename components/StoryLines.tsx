"use client";

import { useEffect, useState } from "react";

interface StoryLinesProps {
  lines: string[];
  /** Called once every line has appeared, so the parent can reveal choices */
  onComplete?: () => void;
  /** Delay between lines, ms */
  lineDelay?: number;
}

/**
 * Reveals story lines one at a time with a slow fade-in. Resets whenever the
 * set of lines changes (i.e. when a new scene loads).
 */
export default function StoryLines({
  lines,
  onComplete,
  lineDelay = 1100,
}: StoryLinesProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const key = lines.join("|");

  useEffect(() => {
    setVisibleCount(0);
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const reveal = () => {
      i += 1;
      setVisibleCount(i);
      if (i < lines.length) {
        timers.push(setTimeout(reveal, lineDelay));
      } else {
        timers.push(setTimeout(() => onComplete?.(), 650));
      }
    };

    // first line shows almost immediately
    timers.push(setTimeout(reveal, 250));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <div className="space-y-4">
      {lines.map((line, i) => (
        <p
          key={i}
          className={`font-serif text-lg leading-relaxed text-slate-700 ${
            i < visibleCount ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {line}
        </p>
      ))}
    </div>
  );
}
