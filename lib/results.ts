import type { DuckResult, Scores, Trait } from "./types";

export const TRAIT_ORDER: Trait[] = [
  "accountant",
  "visionary",
  "chill",
  "kind",
  "hustler",
  "pro",
];

export const RESULTS: Record<Trait, DuckResult> = {
  accountant: {
    key: "accountant",
    name: "เป็ดนักบัญชี",
    tagline: "ทุกบาททุกสตางค์ มีที่มาที่ไป",
    description:
      "คุณคิดเป็นระบบ มองเห็นรายละเอียดที่คนอื่นมองข้าม และตัดสินใจบนความจริงเสมอ",
    hook: "JelloDucks ช่วยคุณเห็นทุกตัวเลขของร้านในที่เดียว ตั้งแต่ยอดขายยันต้นทุน โดยไม่ต้องเปิดสมุดสามเล่มพร้อมกัน",
    color: "#56a5dd",
  },
  visionary: {
    key: "visionary",
    name: "เป็ดนักฝัน",
    tagline: "เห็นภาพที่ยังไม่มีใครเห็น",
    description:
      "คุณมองไกลกว่าคนรอบตัว กล้าคิดในสิ่งที่ยังไม่มี และทำให้คนอื่นอยากเดินตามความฝันของคุณ",
    hook: "JelloDucks เปลี่ยนไอเดียในหัวให้เป็นเมนู โปรโมชัน และหน้าร้านออนไลน์ได้ในไม่กี่คลิก ฝันให้สุด แล้วปล่อยให้เครื่องมือตามให้ทัน",
    color: "#7f77dd",
  },
  chill: {
    key: "chill",
    name: "เป็ดสายชิว",
    tagline: "ค่อยเป็นค่อยไป แต่ไปถึงแน่",
    description:
      "คุณใจเย็น รู้จังหวะของตัวเอง ไม่เร่งไม่ฝืน และทำให้คนรอบข้างรู้สึกสบายใจเมื่ออยู่ด้วย",
    hook: "JelloDucks จัดการงานจุกจิกหลังร้านให้อัตโนมัติ คุณจะได้ใช้เวลากับสิ่งที่สำคัญจริงๆ แทนที่จะจมอยู่กับงานเอกสาร",
    color: "#1d9e75",
  },
  kind: {
    key: "kind",
    name: "เป็ดใจบุญ",
    tagline: "อบอุ่นกับทุกคนที่เข้ามา",
    description:
      "คุณจดจำคนเก่ง ใส่ใจรายละเอียดเล็กๆ และพร้อมดูแลทุกคนไม่ว่าจะทุกข์หรือสุข",
    hook: "JelloDucks ช่วยคุณจดจำลูกค้าประจำ สะสมแต้ม และส่งข้อความถึงเขาในวันสำคัญ ความอบอุ่นของคุณจะไม่หล่นหายแม้ลูกค้าจะเยอะขึ้น",
    color: "#d4537e",
  },
  hustler: {
    key: "hustler",
    name: "เป็ดสู้ชีวิต",
    tagline: "ลงมือก่อน เดี๋ยวมันก็เสร็จเอง",
    description:
      "คุณลงมือก่อนใคร ไม่กลัวงานหนัก และทำให้ทุกอย่างเดินหน้าได้ด้วยแรงของตัวเอง",
    hook: "JelloDucks รับงานซ้ำๆ ไปทำแทน — ออเดอร์ สต็อก สรุปยอด ทุกอย่างเร็วขึ้น คุณจะได้เอาแรงไปลงกับการทำให้ร้านโต ไม่ใช่แค่ให้ร้านรอด",
    color: "#ba7517",
  },
  pro: {
    key: "pro",
    name: "เป็ดสายโปร",
    tagline: "ทุกอย่างเป็นระบบ ควบคุมได้",
    description:
      "คุณวางแผนเป็น จัดลำดับเก่ง และทำให้เรื่องยุ่งยากกลายเป็นเรื่องที่อยู่ในมือ",
    hook: "JelloDucks ให้คุณคุมทุกระบบของร้านจากที่เดียว — ออเดอร์ พนักงาน สต็อก รายงาน ครบในแดชบอร์ดเดียวที่ออกแบบมาให้คนทำงานจริง",
    color: "#639922",
  },
};

/**
 * Pick the winning trait. Highest total wins; ties broken by TRAIT_ORDER
 * (the order traits appear in the brief), so results are deterministic.
 */
export function resolveResult(scores: Scores): Trait {
  let best: Trait = TRAIT_ORDER[0];
  for (const trait of TRAIT_ORDER) {
    if (scores[trait] > scores[best]) {
      best = trait;
    }
  }
  return best;
}

export function emptyScores(): Scores {
  return {
    accountant: 0,
    visionary: 0,
    chill: 0,
    kind: 0,
    hustler: 0,
    pro: 0,
  };
}

export function isTrait(value: string | null | undefined): value is Trait {
  return !!value && value in RESULTS;
}
