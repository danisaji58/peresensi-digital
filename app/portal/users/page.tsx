"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "danis",
    email: "danisaji@gmail.com",
    role: "Administrator",
  });

  const [editing, setEditing] = useState(false);
  const [tmp, setTmp] = useState(profile);

  useEffect(() => {
    const saved = localStorage.getItem("portal_profile");
    if (saved) {
      setProfile(JSON.parse(saved));
      setTmp(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("portal_profile", JSON.stringify(profile));
  }, [profile]);

  const save = () => {
    setProfile(tmp);
    setEditing(false);
  };

  const resetProfile = () => {
    localStorage.removeItem("portal_profile");
    setProfile({
      name: "Admin",
      email: "admin@example.com",
      role: "Administrator",
    });
  };

  return (
    <div className="card p-6 max-w-lg">
      <h1 className="text-2xl font-semibold mb-4">Profil Saya</h1>

      <div className="space-y-2">
        <p>
          <span className="font-medium">Nama:</span> {profile.name}
        </p>
        <p>
          <span className="font-medium">Email:</span> {profile.email}
        </p>
        <p>
          <span className="font-medium">Role:</span> {profile.role}
        </p>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setEditing(true)}
          className="bg-accent text-white px-4 py-2 rounded-md hover:bg-accent/90 transition"
        >
          Ubah Profil
        </button>
        <button
          onClick={resetProfile}
          className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
        >
          Reset
        </button>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg w-80 shadow-lg">
            <h2 className="text-lg font-semibold mb-3">Edit Profil</h2>

            <input
              className="w-full p-2 border rounded-md mb-2"
              value={tmp.name}
              onChange={(e) => setTmp({ ...tmp, name: e.target.value })}
              placeholder="Nama"
            />

            <input
              className="w-full p-2 border rounded-md mb-2"
              value={tmp.email}
              onChange={(e) => setTmp({ ...tmp, email: e.target.value })}
              placeholder="Email"
            />

            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => setEditing(false)}
                className="px-3 py-1 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition"
              >
                Batal
              </button>
              <button
                onClick={save}
                className="px-3 py-1 bg-accent text-white rounded-md hover:bg-accent/90 transition"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
