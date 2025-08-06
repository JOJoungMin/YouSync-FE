import { useState } from "react";
import LanderSequence from "@/widgets/graph/ui/LanderSequence";
import MainStartButton from "@/widgets/lending/ui/MainStartButton";

export default function Page() {
  const [showMain, setShowMain] = useState(false);

  return (
    <>
      {!showMain ? (
        <LanderSequence onEnd={() => setShowMain(true)} />
      ) : (
        <MainStartButton />
      )}
    </>
  );
}
