import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const trades = await prisma.trade.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: 5,
  });

  const totalTrades = await prisma.trade.count({
    where: { userId: session.user.id },
  });

  const pnl = trades.reduce((sum, t) => {
    const diff =
      t.direction === "LONG"
        ? t.exitPrice - t.entryPrice
        : t.entryPrice - t.exitPrice;
    return sum + diff * t.quantity;
  }, 0);

  const winTrades = trades.filter((t) => {
    const diff =
      t.direction === "LONG"
        ? t.exitPrice - t.entryPrice
        : t.entryPrice - t.exitPrice;
    return diff > 0;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">Total Trades</p>
          <p className="text-2xl font-bold">{totalTrades}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">P&amp;L (last 5)</p>
          <p className={`text-2xl font-bold ${pnl >= 0 ? "text-green-600" : "text-red-600"}`}>
            {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-500">Win Rate (last 5)</p>
          <p className="text-2xl font-bold">
            {trades.length > 0
              ? `${Math.round((winTrades.length / trades.length) * 100)}%`
              : "—"}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-semibold">Recent Trades</h2>
          <Link href="/trades" className="text-sm text-blue-600 hover:underline">
            View all
          </Link>
        </div>
        {trades.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No trades yet.</p>
            <Link
              href="/trades/new"
              className="text-blue-600 hover:underline text-sm"
            >
              Log your first trade
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-gray-500">
                  <th className="text-left p-3">Date</th>
                  <th className="text-left p-3">Instrument</th>
                  <th className="text-left p-3">Direction</th>
                  <th className="text-right p-3">P&amp;L</th>
                </tr>
              </thead>
              <tbody>
                {trades.map((t) => {
                  const diff =
                    t.direction === "LONG"
                      ? t.exitPrice - t.entryPrice
                      : t.entryPrice - t.exitPrice;
                  const pl = diff * t.quantity;
                  return (
                    <tr key={t.id} className="border-b border-gray-50">
                      <td className="p-3">
                        {new Date(t.date).toLocaleDateString()}
                      </td>
                      <td className="p-3">{t.instrument}</td>
                      <td className="p-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                            t.direction === "LONG"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {t.direction}
                        </span>
                      </td>
                      <td
                        className={`p-3 text-right font-medium ${
                          pl >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {pl >= 0 ? "+" : ""}${pl.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
