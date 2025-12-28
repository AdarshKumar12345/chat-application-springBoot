"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await api.post("/api/auth/register", { username, password });
      router.push("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-80 space-y-4 rounded bg-white p-6 shadow">
        <h2 className="text-center text-xl font-semibold">Register</h2>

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
          onClick={register}
          className="w-full rounded bg-green-600 py-2 text-white"
        >
          Register
        </button>
      </div>
    </div>
  );
}
