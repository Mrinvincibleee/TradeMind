export default function Home() {
  return (
    <div className="flex flex-col items-center text-center py-20">
      <h1 className="text-4xl font-bold mb-4">Track Your Trades. Improve Your Edge.</h1>
      <p className="text-lg text-gray-600 max-w-xl mb-8">
        TradeMind helps you log every trade, spot patterns, and build consistency.
        Stop guessing — start knowing.
      </p>
      <div className="flex gap-4">
        <a
          href="/signup"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700"
        >
          Get Started Free
        </a>
        <a
          href="/login"
          className="border border-gray-300 px-6 py-3 rounded-lg text-lg font-medium text-gray-700 hover:bg-gray-100"
        >
          Sign In
        </a>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-3xl">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold mb-2">Log Trades</h3>
          <p className="text-sm text-gray-600">
            Record entry, exit, direction, and notes in seconds.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold mb-2">Review History</h3>
          <p className="text-sm text-gray-600">
            Sort and filter your trade history to find what works.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-semibold mb-2">Stay Consistent</h3>
          <p className="text-sm text-gray-600">
            Build the habit of journaling every trade you take.
          </p>
        </div>
      </div>
    </div>
  );
}
