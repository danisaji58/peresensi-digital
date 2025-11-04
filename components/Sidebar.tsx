"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Clock,
  FileText,
  BarChart2,
  User,
  Settings,
} from "lucide-react";

const menuItems = [
  { href: "/portal", label: "Dashboard", icon: Home },
  { href: "/portal/users", label: "Pengguna", icon: Users },
  { href: "/portal/attendance", label: "Presensi", icon: Clock },
  { href: "/portal/history", label: "Riwayat", icon: FileText },
  { href: "/portal/analysis", label: "Analisis", icon: BarChart2 },
  { href: "/portal/profile", label: "Profil", icon: User },
 
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-5 border-b border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-bold text-accent">Absensi Digital</h2>
        <p className="text-sm text-gray-500 dark:text-slate-400">
          Dashboard Presensi
        </p>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-1 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 p-2 rounded-md transition-colors ${
                isActive
                  ? "bg-accent/10 text-accent font-semibold"
                  : "hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 text-xs text-center text-gray-400 dark:text-slate-500 border-t border-slate-200 dark:border-slate-700">
        © 2025 Admin Portal
      </div>
    </aside>
  );
}
