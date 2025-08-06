"use client";

import { useState, Suspense } from "react";
import IntroPlayButton from "@/shared/ui/IntroPlayButton";
import LanderSequence from "@/widgets/graph/ui/LanderSequence"; // 영상/스크립트 재생
import MainStartButton from "@/widgets/lending/ui/MainStartButton"; // "재생" 버튼
import HomePage from "@/app/home/page";

export default function Page() {
  const [step, setStep] = useState<"intro" | "video" | "main">("intro");

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <HomePage />
      </Suspense>
    </>
  );
}
