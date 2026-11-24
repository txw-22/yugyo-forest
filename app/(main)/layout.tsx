import type { ReactNode } from "react";
import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";

export default function MainLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pb-[calc(80px+env(safe-area-inset-bottom))] md:pb-0">
        {children}
      </div>

      <MobileNav />
    </div>
  );
}