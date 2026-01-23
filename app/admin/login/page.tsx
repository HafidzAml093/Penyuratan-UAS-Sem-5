"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      alert("Gagal login");
    }
  };
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
            A
          </div>
          <h1 className="text-2xl font-semibold text-slate-800">Login Admin</h1>
          <p className="text-sm text-slate-500 mt-1">
            Masuk untuk mengelola pengajuan surat
          </p>
        </header>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin@example.com"
              className="w-full rounded-lg border text-slate-700 border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus-ring-2 focus:ring-indigo-500 "
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="pass"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Password
            </label>
            <input
              id="pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border text-slate-700 border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-white font-medium hover:bg-indigo-700 transition"
          >
            Masuk
          </button>
        </form>

        {/* Footer */}
        <footer className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Sistem Administrasi Surat
        </footer>
      </section>
    </main>
  );
}
