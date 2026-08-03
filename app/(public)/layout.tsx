import type { ReactNode } from "react";

import { PublicSiteShell } from "@/components/layout/public-site-shell";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return <PublicSiteShell>{children}</PublicSiteShell>;
}
