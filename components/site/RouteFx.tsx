"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PageFx } from "./PageFx";

/**
 * Keys the motion root on the full path. The root template only remounts when the first URL segment
 * changes (/work → /work/demo would not), so without this the curtain, load motion and reveals would not replay.
 */
export function RouteFx({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <PageFx key={pathname}>{children}</PageFx>;
}
