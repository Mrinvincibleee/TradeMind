"use client";

import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <a href="/" className="font-bold text-lg text-blue-600">
          TradeMind
        </a>
        <div className="flex items-center gap-4 text-sm">
          {session ? (
            <>
              <a href="/dashboard" className="text-gray-600 hover:text-gray-900">
                Dashboard
              </a>
              <a href="/trades" className="text-gray-600 hover:text-gray-900">
                Trades
              </a>
              <a
                href="/trades/new"
                className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700"
              >
                + New Trade
              </a>
              <button
                onClick={() => signOut()}
                className="text-gray-500 hover:text-gray-700"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <a href="/login" className="text-gray-600 hover:text-gray-900">
                Sign In
              </a>
              <a
                href="/signup"
                className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700"
              >
                Get Started
              </a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
