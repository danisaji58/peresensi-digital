import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal",
  description: "Dashboard Presensi - Frontend",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className="
          min-h-screen
          bg-slate-50
          text-slate-900
          dark:bg-slate-900
          dark:text-slate-100
          transition-colors
          duration-300
        "
      >
        {children}
      </body>
    </html>
  );
}
