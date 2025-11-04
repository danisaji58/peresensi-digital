"use client";
import React, { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
export default function Page() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); if (form.email && form.password) { router.push("/portal"); } else { alert("Isi email dan password"); } };
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md card p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-accent">Absensi Digital</h1>
          <p className="text-sm text-gray-500">Masuk untuk mengelola presensi</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600">Email</label>
            <input type="email" className="w-full mt-2 p-3 border rounded-md bg-white dark:bg-slate-700" placeholder="admin@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Password</label>
            <input type="password" className="w-full mt-2 p-3 border rounded-md bg-white dark:bg-slate-700" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button type="submit" className="w-full bg-accent text-white py-3 rounded-md flex items-center justify-center gap-2"><LogIn size={16} /> Masuk</button>
        </form>
      </div>
    </div>
  );
}
