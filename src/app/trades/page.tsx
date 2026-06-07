"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Trade {
  id: string;
  date: string;
  instrument: string;
  direction: string;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  notes: string | null;
}

export default function TradeHistoryPage() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [sort, setSort] = useState("date");
  const [order, setOrder] = useState("desc");
  const [filterInstrument, setFilterInstrument] = useState("");
  const [filterDirection, setFilterDirection] = useState("");

  async function fetchTrades() {
    const params = new URLSearchParams({ sort, order });
    if (filterInstrument) params.set("instrument", filterInstrument);
    if (filterDirection) params.set("direction", filterDirection);

    const res = await fetch(`/api/trades?${params}`);
    if (res.ok) setTrades(await res.json());
  }

  useEffect(() => {
    fetchTrades();
  }, [sort, order, filterInstrument, filterDirection]);

  async function deleteTrade(id: string) {
    if (!confirm("Delete this trade?")) return;
    const res = await fetch(`/api/trades/${id}`, { method: "DELETE" });
    if (res.ok) fetchTrades();
  }

  function toggleOrder(field: string) {
    if (sort === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSort(field);
      setOrder("desc");
    }
  }

  const pl = (t: Trade) => {
    const diff =
      t.direction === "LONG"
        ? t.exitPrice - t.entryPrice
        : t.entryPrice - t.exitPrice;
    return diff * t.quantity;
  };

  const instruments = [...new Set(trades.map((t) => t.instrument))];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Trade History</h1>
        <Link
          href="/trades/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          + New Trade
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-100 flex flex-wrap gap-3">
          <select
            value={filterInstrument}
            onChange={(e) => setFilterInstrument(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="">All Instruments</option>
            {instruments.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <select
            value={filterDirection}
            onChange={(e) => setFilterDirection(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="">All Directions</option>
            <option value="LONG">Long</option>
            <option value="SHORT">Short</option>
          </select>
        </div>

        {trades.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No trades found.</p>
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
                  <th
                    className="text-left p-3 cursor-pointer hover:text-gray-700"
                    onClick={() => toggleOrder("date")}
                  >
                    Date {sort === "date" ? (order === "asc" ? "↑" : "↓") : ""}
                  </th>
                  <th
                    className="text-left p-3 cursor-pointer hover:text-gray-700"
                    onClick={() => toggleOrder("instrument")}
                  >
                    Instrument{" "}
                    {sort === "instrument" ? (order === "asc" ? "↑" : "↓") : ""}
                  </th>
                  <th className="text-left p-3">Direction</th>
                  <th
                    className="text-right p-3 cursor-pointer hover:text-gray-700"
                    onClick={() => toggleOrder("entryPrice")}
                  >
                    Entry{" "}
                    {sort === "entryPrice"
                      ? order === "asc"
                        ? "↑"
                        : "↓"
                      : ""}
                  </th>
                  <th
                    className="text-right p-3 cursor-pointer hover:text-gray-700"
                    onClick={() => toggleOrder("exitPrice")}
                  >
                    Exit{" "}
                    {sort === "exitPrice"
                      ? order === "asc"
                        ? "↑"
                        : "↓"
                      : ""}
                  </th>
                  <th className="text-right p-3">Qty</th>
                  <th className="text-right p-3">P&amp;L</th>
                  <th className="text-right p-3"></th>
                </tr>
              </thead>
              <tbody>
                {trades.map((t) => (
                  <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="p-3">
                      {new Date(t.date).toLocaleDateString()}
                    </td>
                    <td className="p-3 font-medium">{t.instrument}</td>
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
                    <td className="p-3 text-right">${t.entryPrice.toFixed(2)}</td>
                    <td className="p-3 text-right">${t.exitPrice.toFixed(2)}</td>
                    <td className="p-3 text-right">{t.quantity}</td>
                    <td
                      className={`p-3 text-right font-medium ${
                        pl(t) >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {pl(t) >= 0 ? "+" : ""}${pl(t).toFixed(2)}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => deleteTrade(t.id)}
                        className="text-red-500 hover:text-red-700 text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
