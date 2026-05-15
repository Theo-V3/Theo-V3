"use client";
import { useState, useEffect } from "react";
import StepRing from "@/components/StepRing";
import BetCard from "@/components/BetCard";
import BetDetailModal from "@/components/BetDetailModal";
import { getBets, getTodaySteps, setTodaySteps, getBalance } from "@/lib/store";
import { Bet } from "@/types";
import { TrendingUp, Wallet } from "lucide-react";
import { CURRENT_USER } from "@/lib/mockData";

export default function HomePage() {
  const [bets, setBets] = useState<Bet[]>([]);
  const [steps, setSteps] = useState(0);
  const [balance, setBalance] = useState(0);
  const [selectedBet, setSelectedBet] = useState<Bet | null>(null);
  const [editingSteps, setEditingSteps] = useState(false);
  const [stepsInput, setStepsInput] = useState("");

  useEffect(() => {
    setBets(getBets());
    setSteps(getTodaySteps());
    setBalance(getBalance());
  }, []);

  const myBets = bets.filter((b) => b.participants.some((p) => p.userId === "me"));
  const myGoal = myBets[0]?.participants.find((p) => p.userId === "me")?.stepGoal ?? 10000;

  function refresh() {
    setBets(getBets());
    setBalance(getBalance());
  }

  function handleStepsUpdate() {
    const v = parseInt(stepsInput);
    if (!isNaN(v) && v >= 0) {
      setTodaySteps(v);
      setSteps(v);
    }
    setEditingSteps(false);
    setStepsInput("");
  }

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Bonjour";
    if (h < 18) return "Bon après-midi";
    return "Bonsoir";
  };

  return (
    <div className="px-4 pt-14 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-apple-gray-1">{greeting()}</p>
          <h1 className="text-2xl font-bold text-gray-900">{CURRENT_USER.name.split(" ")[0]}</h1>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5 shadow-card">
          <Wallet size={16} className="text-apple-green" />
          <span className="text-base font-bold text-gray-900">{balance.toFixed(2)}€</span>
        </div>
      </div>

      <div className="bg-white rounded-4xl p-6 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-semibold text-gray-900">{"Aujourd'hui"}</h2>
          <button
            onClick={() => setEditingSteps(true)}
            className="text-xs font-semibold text-apple-blue"
          >
            Modifier
          </button>
        </div>

        {editingSteps ? (
          <div className="flex items-center gap-3 py-4">
            <input
              type="number"
              autoFocus
              placeholder="Nombre de pas"
              className="flex-1 bg-apple-gray-6 rounded-xl px-4 py-3 text-lg font-medium outline-none"
              value={stepsInput}
              onChange={(e) => setStepsInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleStepsUpdate()}
            />
            <button
              onClick={handleStepsUpdate}
              className="bg-apple-blue text-white font-semibold px-4 py-3 rounded-xl text-sm"
            >
              OK
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-6">
            <div className="relative">
              <StepRing current={steps} goal={myGoal} size={130} />
              <div className="absolute inset-0 flex flex-col items-center justify-center rotate-90">
                <p className="text-2xl font-bold text-gray-900 leading-none">{steps.toLocaleString()}</p>
                <p className="text-xs text-apple-gray-1 mt-0.5">pas</p>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs text-apple-gray-1">Objectif</p>
                <p className="text-xl font-bold text-gray-900">{myGoal.toLocaleString()} pas</p>
              </div>
              <div className="bg-apple-gray-6 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <TrendingUp size={14} className="text-apple-green" />
                  <span className="text-xs font-semibold text-apple-green">
                    {Math.round((steps / myGoal) * 100)}% de l&apos;objectif
                  </span>
                </div>
                <p className="text-xs text-apple-gray-1">
                  {Math.max(0, myGoal - steps).toLocaleString()} pas restants
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {myBets.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3">Mes paris actifs</h2>
          <div className="space-y-3">
            {myBets.map((bet) => (
              <BetCard key={bet.id} bet={bet} onClick={() => setSelectedBet(bet)} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-3">Paris disponibles</h2>
        <div className="space-y-3">
          {bets
            .filter((b) => !b.participants.some((p) => p.userId === "me") && b.status !== "completed")
            .map((bet) => (
              <BetCard key={bet.id} bet={bet} onClick={() => setSelectedBet(bet)} />
            ))}
        </div>
      </div>

      {selectedBet && (
        <BetDetailModal
          bet={selectedBet}
          onClose={() => setSelectedBet(null)}
          onJoined={() => { refresh(); setSelectedBet(null); }}
        />
      )}
    </div>
  );
}
