# บ้านที่รอคุณอยู่ — Interactive Story Quiz

เว็บแอป interactive story quiz สำหรับ **JelloDucks** เล่าเรื่องสั้น 5 ฉาก
ที่ผู้เล่นเลือกทางเดินเอง แล้วได้ผลลัพธ์เป็น "เป็ด" 1 ใน 6 บุคลิก
พร้อม CTA และฟีเจอร์แชร์

สร้างด้วย **Next.js 14 (App Router) · TypeScript · Tailwind CSS** — deploy ได้ทันทีบน Vercel

---

## ฟีเจอร์

- **Story + Quiz flow** — 5 ฉาก เนื้อเรื่อง fade in ทีละบรรทัด แล้วค่อยโชว์ตัวเลือก
  3 ข้อ เลือกแล้วเดินเรื่องต่อในหน้าเดียว (ไม่ reload)
- **6 ผลลัพธ์** — accountant / visionary / chill / kind / hustler / pro
  แต่ละตัวมีชื่อ, tagline, คำอธิบาย, hook จาก JelloDucks และมาสคอตเป็ด SVG inline
  ที่ tint สีตามผลลัพธ์
- **แชร์** — ปุ่มแชร์ใช้ Web Share API (LINE / Facebook) พร้อม fallback เป็น copy
  ลิงก์ `?result=<type>` · เปิด URL ที่มี `?result=` จะข้ามไปหน้าผลลัพธ์ทันที
- **OG image/title แยกตามผลลัพธ์** — สร้างภาพ preview แบบ dynamic ที่
  `/api/og?result=<type>` (ใช้ `next/og`) สำหรับแชร์บน Facebook / LINE
- **ดีไซน์** — mobile-first, serif สำหรับเนื้อเรื่อง, sans-serif สำหรับ UI,
  progress dots 5 จุด, สีแบรนด์ `#56a5dd`, ไม่มีเสียง/อนิเมชันหนัก,
  รองรับ `prefers-reduced-motion`
- **Analytics** — เก็บ event ทุกการเลือก (`scene_choice`) และผลลัพธ์ (`quiz_result`)
  ผ่าน Vercel Analytics + mirror ลง `console.log` ใช้งานได้เลยโดยไม่ต้องตั้งค่า

---

## โครงสร้างโปรเจกต์

```
.
├── app/
│   ├── layout.tsx          # root layout, ฟอนต์ Thai serif/sans, metadata, Analytics
│   ├── page.tsx            # หน้าหลัก + generateMetadata (OG ตาม ?result=)
│   ├── globals.css         # Tailwind + base styles
│   └── api/og/route.tsx    # dynamic OG image ต่อผลลัพธ์
├── components/
│   ├── Quiz.tsx            # state machine: intro → scenes → result
│   ├── SceneView.tsx       # เนื้อเรื่อง + ตัวเลือกของแต่ละฉาก
│   ├── StoryLines.tsx      # fade-in เนื้อเรื่องทีละบรรทัด
│   ├── ProgressDots.tsx    # progress dots 5 จุด
│   ├── ResultView.tsx      # หน้าผลลัพธ์ + ปุ่ม CTA/แชร์
│   └── DuckMascot.tsx      # มาสคอตเป็ด SVG (tint ได้)
├── lib/
│   ├── types.ts            # type definitions
│   ├── story.ts            # เนื้อเรื่อง 5 ฉาก + คะแนนของแต่ละตัวเลือก
│   ├── results.ts          # 6 ผลลัพธ์ + ตรรกะตัดสินผล
│   ├── ogFonts.ts          # ฟอนต์ Thai/Latin (base64) สำหรับ OG image
│   └── analytics.ts        # event logging
├── assets/                 # ไฟล์ฟอนต์ต้นฉบับ (.woff) สำหรับ regenerate ogFonts.ts
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

---

## รัน local

ต้องมี **Node.js 18.17+**

```bash
npm install
npm run dev
```

เปิด <http://localhost:3000>

ทดสอบหน้าผลลัพธ์ตรงๆ: <http://localhost:3000/?result=visionary>
ดู OG image: <http://localhost:3000/api/og?result=kind>

build production:

```bash
npm run build
npm run start
```

---

## Deploy บน Vercel

1. push โค้ดขึ้น GitHub / GitLab / Bitbucket
2. ไปที่ <https://vercel.com/new> แล้ว **Import** repo นี้
3. Vercel ตรวจเจอ Next.js อัตโนมัติ — กด **Deploy** ได้เลย ไม่ต้องตั้งค่าอะไร
4. (แนะนำ) ตั้ง env `NEXT_PUBLIC_SITE_URL` เป็นโดเมนจริง เช่น
   `https://your-app.vercel.app` เพื่อให้ OG image ใช้ absolute URL ถูกต้อง
5. เปิด **Analytics** ในแท็บ Analytics ของโปรเจกต์เพื่อเก็บ event (มี
   `@vercel/analytics` ติดตั้งไว้แล้ว)

หรือผ่าน CLI:

```bash
npm i -g vercel
vercel
```

---

## ปรับแต่ง

- **แก้เนื้อเรื่อง / คะแนน** → `lib/story.ts`
- **แก้ผลลัพธ์ / hook / สี** → `lib/results.ts`
- **แก้หน้าตามาสคอต** → `components/DuckMascot.tsx`
- **ตรรกะตัดสินผล** → `resolveResult()` ใน `lib/results.ts` (คะแนนสูงสุดชนะ,
  เสมอกันตัดสินตามลำดับใน `TRAIT_ORDER`)
