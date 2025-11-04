"use client";

import { useState, useEffect } from "react";
import { Bell, Search, Sun, Moon } from "lucide-react";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );
  const [notifs, setNotifs] = useState<string[]>([]);

  // Load notifikasi dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem("portal_notifs");
    if (saved) {
      setNotifs(JSON.parse(saved));
    } else {
      const init = [
        "Presensi hari ini 95%",
        "Rapat jam 10:00",
        "Backup data selesai",
      ];
      setNotifs(init);
      localStorage.setItem("portal_notifs", JSON.stringify(init));
    }
  }, []);

  // Mode gelap
  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 sticky top-0 z-30">
      {/* 🔍 Search */}
      <div className="relative flex items-center gap-2">
        <Search size={16} className="absolute left-3 text-gray-400" />
        <input
          className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 w-72 bg-white dark:bg-slate-700 text-sm focus:ring-2 focus:ring-accent outline-none transition-all"
          placeholder="Cari..."
        />
      </div>

      {/* 🔔 Notifikasi & Profil */}
      <div className="flex items-center gap-3">
        {/* Notifikasi */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative"
          >
            <Bell size={18} />
            {notifs.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 p-3 z-20">
              <h3 className="font-semibold mb-2 text-slate-700 dark:text-slate-200">
                Notifikasi
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scroll">
                {notifs.map((n, i) => (
                  <div
                    key={i}
                    className="text-sm text-gray-600 dark:text-slate-300 border-b last:border-0 pb-1 border-slate-100 dark:border-slate-700"
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tombol mode terang/gelap */}
        <button
          onClick={() => setDark((d) => !d)}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Profil */}
        <div className="flex items-center gap-2">
          <img
            src="https://ui-avatars.com/api/?name=Admin&background=random"
            className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600"
            alt="avatar"
          />
          <div className="text-sm leading-tight">
            <div className="font-medium">Admin</div>
            <div className="text-xs text-gray-500 dark:text-slate-400">
              Administrator
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
