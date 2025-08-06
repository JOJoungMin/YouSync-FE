"use client";

import React, { Suspense } from "react";
import ResultContainer from "@/widgets/result-display/ui/ResultContainer";

export default function Page() {

  return (
    <Suspense fallback={<div>Loading result...</div>}>
      <ResultContainer />
    </Suspense>
  );
}