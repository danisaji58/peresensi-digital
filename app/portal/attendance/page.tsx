"use client";

import { useState, useEffect } from "react";

export default function AttendancePage() {
  const [status, setStatus] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("portal_history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const doPresence = () => {
    const now = new Date();
    const entry = {
      id: Date.now(),
      date: now.toLocaleString(),
      status: "Hadir",
    };

    const next = [entry, ...history];
    setHistory(next);
    localStorage.setItem("portal_history", JSON.stringify(next));
    setStatus("Presensi tercatat: " + entry.date);
  };

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Presensi</h1>

      <div className="card p-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Presensi Hari Ini</h3>
          <p className="text-sm text-gray-500">Tekan tombol untuk mencatat</p>
        </div>
        <button
          onClick={doPresence}
          className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition"
        >
          Presensi
        </button>
      </div>

      {status && (
        <div className="card p-4 text-green-700 mt-4">{status}</div>
      )}

      <div className="mt-6 space-y-3">
        {history.map((h) => (
          <div
            key={h.id}
            className="p-3 border rounded-md flex justify-between bg-white dark:bg-slate-800"
          >
            <div>
              <div className="font-medium">{h.date}</div>
              <div className="text-sm text-gray-500">{h.status}</div>
            </div>
            <div className="text-green-600 font-semibold">Hadir</div>
          </div>
        ))}
      </div>
    </div>
  );
}
