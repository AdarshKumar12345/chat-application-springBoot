import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">💬 Chat App</h1>
      <p className="text-gray-600">Live chat with authentication</p>

      <div className="flex gap-4">
        <Link href="/login">
          <button className="rounded bg-blue-600 px-4 py-2 text-white">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="rounded bg-green-600 px-4 py-2 text-white">
            Register
          </button>
        </Link>
      </div>
    </div>
  );
}
