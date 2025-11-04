"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("portal_history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Riwayat Presensi</h1>

      <div className="space-y-3">
        {history.map((h) => (
          <div
            key={h.id}
            className="p-3 border rounded-md bg-white dark:bg-slate-800 flex justify-between"
          >
            <div>
              <div className="font-medium">{h.date}</div>
              <div className="text-sm text-gray-500">{h.status}</div>
            </div>
            <div className="text-green-600 font-semibold">Hadir</div>
          </div>
        ))}

        {history.length === 0 && (
          <div className="text-gray-500 text-sm italic">
            Belum ada data presensi.
          </div>
        )}
      </div>
    </div>
  );
}
