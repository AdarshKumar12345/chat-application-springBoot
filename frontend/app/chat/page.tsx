"use client";

import { useEffect, useState } from "react";
import socket from "@/lib/socket";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    socket.on("message", (msg: string) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const send = () => {
    if (!message.trim()) return;
    socket.emit("message", message);
    setMessage("");
  };

  return (
    <div className="flex min-h-screen flex-col items-center p-6">
      <h2 className="mb-4 text-2xl">Live Chat</h2>

      <div className="mb-4 h-80 w-full max-w-md overflow-y-scroll border p-2">
        {messages.map((m, i) => (
          <p key={i}>{m}</p>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="w-64 rounded border p-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          onClick={send}
          className="rounded bg-blue-600 px-4 text-white"
        >
          Send
        </button>
      </div>
    </div>
  );
}
