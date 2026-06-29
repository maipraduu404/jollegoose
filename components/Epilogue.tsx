"use client";

import { useEffect, useState } from "react";

interface EpilogueProps {
  onReveal: () => void;
}

/**
 * The beat between the final choice and the result: his reply arrives, then a
 * closing line lands, then the button to see the result fades in.
 */
export default function Epilogue({ onReveal }: EpilogueProps) {
  // step 0: sending → 1: reply bubble → 2: closing line → 3: button
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 900),
      setTimeout(() => setStep(2), 2600),
      setTimeout(() => setStep(3), 4400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-sm text-slate-400 animate-fade-in-up">
        คุณกดส่งข้อความออกไป...
      </p>

      {step >= 1 && (
        <div className="mt-6 animate-fade-in-up">
          <div className="inline-block max-w-[80%] rounded-2xl rounded-bl-md bg-brand px-5 py-3 text-left text-[15px] leading-relaxed text-white shadow-sm">
            ไปแน่นอน วันนี้อาจจะสายหน่อย
          </div>
          <p className="mt-2 text-xs text-slate-400">เขาตอบกลับมา</p>
        </div>
      )}

      {step >= 2 && (
        <div className="mt-12 animate-fade-in-up">
          <p className="font-serif text-2xl font-bold leading-relaxed text-slate-900">
            ร้านอาหารที่ดี
            <br />
            ไม่ได้แค่จำเมนูที่ลูกค้าชอบ
          </p>
          <p className="mt-4 font-serif text-2xl font-bold leading-relaxed text-brand">
            แต่จำได้ว่า เขาเป็นใคร
          </p>
        </div>
      )}

      {step >= 3 && (
        <button
          type="button"
          onClick={onReveal}
          className="mt-12 animate-fade-in-up rounded-2xl bg-brand px-10 py-4 font-semibold text-white shadow-md transition-transform hover:bg-brand-dark active:scale-[0.99]"
        >
          ดูว่าคุณเป็นเป็ดแบบไหน
        </button>
      )}
    </div>
  );
}
