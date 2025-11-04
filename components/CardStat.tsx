"use client";

import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";

interface CardStatProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode; // opsional, kalau nanti mau tambahkan icon
}

export default function CardStat({ title, value, subtitle, icon }: CardStatProps) {
  return (
    <div className="card p-6 border-l-4 border-accent/60 transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm text-gray-500 dark:text-slate-300">{title}</h3>
          <div className="mt-2 text-3xl font-bold">{value}</div>
          {subtitle && (
            <div className="text-sm text-gray-400 mt-1">{subtitle}</div>
          )}
        </div>
        {icon && <div className="text-accent text-2xl">{icon}</div>}
      </div>
    </div>
  );
}
