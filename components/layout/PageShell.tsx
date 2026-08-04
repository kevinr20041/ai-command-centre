import type { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import MobileNav from "@/components/layout/MobileNav";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-command-centre min-h-screen">
      <Sidebar />
      <div className="md:pl-64">
        <Topbar />
        <main className="px-4 pb-24 pt-6 md:px-8 md:pb-10">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
