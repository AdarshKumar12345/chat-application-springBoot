"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/api/auth/login", {  username, password });
      localStorage.setItem("token", res.data.token);
      router.push("/chat");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-80 space-y-4 rounded bg-white p-6 shadow">
        <h2 className="text-center text-xl font-semibold">Login</h2>

        <input
          className="w-full rounded border p-2"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full rounded border p-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full rounded bg-blue-600 py-2 text-white"
        >
          Login
        </button>
      </div>
    </div>
  );
}
