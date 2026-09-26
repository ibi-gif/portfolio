"use client";

import { BackToTop } from "@/components/animations/BackToTop";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { Preloader } from "@/components/animations/Preloader";
import { ScrollProgress } from "@/components/animations/ScrollProgress";

/** Global, viewport-fixed UI chrome shared across every page. */
export function Chrome() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <BackToTop />
    </>
  );
}
