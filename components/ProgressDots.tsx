interface ProgressDotsProps {
  total: number;
  current: number; // 0-based index of the active scene
}

export default function ProgressDots({ total, current }: ProgressDotsProps) {
  return (
    <div
      className="flex items-center justify-center gap-2.5"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
      aria-label={`ฉากที่ ${current + 1} จาก ${total}`}
    >
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-2 rounded-full transition-all duration-500 ${
            i === current
              ? "w-6 bg-brand"
              : i < current
                ? "w-2 bg-brand/60"
                : "w-2 bg-slate-300"
          }`}
        />
      ))}
    </div>
  );
}
