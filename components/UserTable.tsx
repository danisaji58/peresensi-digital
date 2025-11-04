"use client";
import { useState } from "react";

type User = { id: number; name: string; email: string; role: string };

export default function UserTable({
  users,
  onEdit,
  onDelete,
}: {
  users: User[];
  onEdit: (id: number, d: Partial<User>) => void;
  onDelete: (id: number) => void;
}) {
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", role: "Siswa" });

  const startEdit = (u: User) => {
    setEditing(u.id);
    setForm({ name: u.name, email: u.email, role: u.role });
  };

  const saveEdit = (id: number) => {
    if (!form.name || !form.email) {
      alert("Nama dan email wajib diisi!");
      return;
    }
    onEdit(id, form);
    setEditing(null);
  };

  return (
    <div className="card p-4 rounded-lg bg-white dark:bg-slate-800 shadow-sm">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-slate-100 dark:bg-slate-700 text-left">
          <tr>
            <th className="p-3 font-semibold">Nama</th>
            <th className="p-3 font-semibold">Email</th>
            <th className="p-3 font-semibold">Role</th>
            <th className="p-3 text-center font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
            >
              <td className="p-3">
                {editing === u.id ? (
                  <input
                    className="border p-2 rounded-md w-full bg-white dark:bg-slate-700 focus:ring-2 focus:ring-accent/50"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                ) : (
                  u.name
                )}
              </td>

              <td className="p-3">
                {editing === u.id ? (
                  <input
                    type="email"
                    className="border p-2 rounded-md w-full bg-white dark:bg-slate-700 focus:ring-2 focus:ring-accent/50"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                ) : (
                  u.email
                )}
              </td>

              <td className="p-3">
                {editing === u.id ? (
                  <select
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value })
                    }
                    className="border p-2 rounded-md bg-white dark:bg-slate-700 focus:ring-2 focus:ring-accent/50"
                  >
                    <option>Siswa</option>
                    <option>Karyawan</option>
                  </select>
                ) : (
                  u.role
                )}
              </td>

              <td className="p-3 text-center space-x-2">
                {editing === u.id ? (
                  <>
                    <button
                      onClick={() => saveEdit(u.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md transition-colors"
                    >
                      Simpan
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-md transition-colors"
                    >
                      Batal
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(u)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(u.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition-colors"
                    >
                      Hapus
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="text-center p-4 text-gray-500 dark:text-slate-400"
              >
                Belum ada data pengguna.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
