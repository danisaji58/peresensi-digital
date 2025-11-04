"use client";

import { useState, useEffect } from "react";
import CardStat from "@/components/CardStat";
import SummaryChart from "@/components/SummaryChart";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 120,
    today: 98,
    percent: 92,
  });

  const data = [
    { bulan: "Jul", hadir: 88 },
    { bulan: "Aug", hadir: 92 },
    { bulan: "Sep", hadir: 90 },
    { bulan: "Oct", hadir: 91 },
    { bulan: "Nov", hadir: 93 },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("portal_stats");
    if (saved) setStats(JSON.parse(saved));
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-500">Ringkasan Presensi</p>
        </div>
      </div>

      {/* Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CardStat title="Jumlah Pengguna" value={stats.users} subtitle="Terdaftar" />
        <CardStat title="Presensi Hari Ini" value={stats.today} subtitle="Hadir" />

        <div className="card p-6">
          <h3 className="text-sm text-gray-500">Kehadiran Bulan Ini</h3>
          <div className="mt-2 text-3xl font-bold">{stats.percent}%</div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 h-2 rounded-full">
              <div
                style={{ width: `${stats.percent}%` }}
                className="h-2 rounded-full bg-accent transition-all"
              />
            </div>
            <div className="text-sm text-gray-400 mt-2">
              Rata-rata kehadiran
            </div>
          </div>
        </div>
      </div>

      {/* Chart & Riwayat */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-accent mb-4">
            Rekap Bulanan
          </h3>
          <SummaryChart data={data} />
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-accent mb-4">
            Riwayat Terbaru
          </h3>
          <ul className="space-y-3">
            <li className="flex justify-between">
              <div>
                <div className="font-medium">Andi Pratama</div>
                <div className="text-sm text-gray-500">3 Nov 2025</div>
              </div>
              <div className="text-green-600 font-semibold">Hadir</div>
            </li>
            <li className="flex justify-between">
              <div>
                <div className="font-medium">Rina Marlina</div>
                <div className="text-sm text-gray-500">3 Nov 2025</div>
              </div>
              <div className="text-yellow-500 font-semibold">Izin</div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
