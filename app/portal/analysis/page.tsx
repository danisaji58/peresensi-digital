"use client";

import SummaryChart from "@/components/SummaryChart";

export default function AnalysisPage() {
  const data = [
    { bulan: "Jan", hadir: 92 },
    { bulan: "Feb", hadir: 88 },
    { bulan: "Mar", hadir: 95 },
    { bulan: "Apr", hadir: 90 },
  ];

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Analisis Kehadiran</h1>
      <div className="card p-4">
        <SummaryChart data={data} />
      </div>
    </div>
  );
}
