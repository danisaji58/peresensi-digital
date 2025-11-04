import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
