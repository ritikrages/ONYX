import type { ReactNode } from "react";

// Route-specific layout: hide the marketing experience layer.
export default function HomeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

