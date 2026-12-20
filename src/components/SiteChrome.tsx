"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The Johnston Lane header and footer. Hollands Atelier (/hollands) is a separate brand and draws its own. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/hollands") ? null : <>{children}</>;
}
