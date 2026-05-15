"use client";
import { useState, useEffect } from "react";
import BetCard from "@/components/BetCard";
import BetDetailModal from "@/components/BetDetailModal";
import { getBets } from "@/lib/store";
import { Bet } from "@/types";
import clsx from "clsx";

type Filter = "all" | "open" | "active";

export default function BetsPage() {
  const [bets, setBets] = useState<Bet[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedBet, setSelectedBet] = useState<Bet | null>(null);

  useEffect(() => { setBets(getBets()); }, []);

  const filtered = bets.filter((b) => {
    if (filter === "open") return b.status === "open";
    if (filter === "active") return b.status === "active";
    return b.status !== "completed";
  });

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "Tous" },
    { key: "open", label: "Ouverts" },
    { key: "active", label: "En cours" },
  ];

  return (
    <div className="px-4 pt-14 space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">Paris</h1>

      <div className="flex gap-2">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-semibold transition-all",
              filter === key
                ? "bg-gray-900 text-white"
                : "bg-white text-apple-gray-1 border border-apple-gray-4"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🏆</p>
            <p className="text-base font-semibold text-gray-900">Aucun pari ici</p>
            <p className="text-sm text-apple-gray-1 mt-1">Créez-en un ou revenez plus tard</p>
          </div>
        ) : (
          filtered.map((bet) => (
            <BetCard key={bet.id} bet={bet} onClick={() => setSelectedBet(bet)} />
          ))
        )}
      </div>

      {selectedBet && (
        <BetDetailModal
          bet={selectedBet}
          onClose={() => setSelectedBet(null)}
          onJoined={() => { setBets(getBets()); setSelectedBet(null); }}
        />
      )}
    </div>
  );
}
