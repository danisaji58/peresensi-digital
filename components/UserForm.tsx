"use client";

import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import { useState } from "react";

type User = {
  name: string;
  email: string;
  role: string;
};

export default function UserForm({ onAdd }: { onAdd: (u: User) => void }) {
  const [form, setForm] = useState<User>({ name: "", email: "", role: "Siswa" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("Isi semua field terlebih dahulu!");
      return;
    }
    onAdd(form);
    setForm({ name: "", email: "", role: "Siswa" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-4 flex gap-3 flex-wrap bg-white dark:bg-slate-800 rounded-lg shadow-sm"
    >
      <input
        type="text"
        className="border p-2 rounded-md flex-1 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-accent/50"
        value={form.name}
        placeholder="Nama"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="email"
        className="border p-2 rounded-md flex-1 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-accent/50"
        value={form.email}
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <select
        className="border p-2 rounded-md bg-white dark:bg-slate-700"
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="Siswa">Siswa</option>
        <option value="Karyawan">Karyawan</option>
      </select>
      <button
        type="submit"
        className="bg-accent text-white px-4 py-2 rounded-md hover:bg-accent/80 transition-colors"
      >
        Tambah
      </button>
    </form>
  );
}
