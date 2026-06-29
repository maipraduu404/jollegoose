import type { Metadata } from "next";
import { RESULTS, isTrait } from "@/lib/results";
import Quiz from "@/components/Quiz";

interface PageProps {
  searchParams: { result?: string };
}

export function generateMetadata({ searchParams }: PageProps): Metadata {
  const param = searchParams.result;

  if (isTrait(param)) {
    const r = RESULTS[param];
    const title = `ฉันเป็น ${r.name} | บ้านที่รอคุณอยู่`;
    const description = `${r.tagline} — ${r.description.slice(0, 110)}…`;
    const ogImage = `/api/og?result=${r.key}`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: [{ url: ogImage, width: 1200, height: 630 }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage],
      },
    };
  }

  const title = "บ้านที่รอคุณอยู่ | JelloDucks";
  const description =
    "เรื่องสั้นแบบเลือกทางเดินเอง 5 ฉาก ที่จะบอกว่าคุณเป็นเจ้าของร้านแบบไหน";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: "/api/og", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/api/og"],
    },
  };
}

export default function Page({ searchParams }: PageProps) {
  const param = searchParams.result;
  const initialResult = isTrait(param) ? param : undefined;
  return <Quiz initialResult={initialResult} />;
}
