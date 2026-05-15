"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBet, getBalance, getTodaySteps } from "@/lib/store";
import { CURRENT_USER } from "@/lib/mockData";
import { ChevronLeft, Footprints, Coins, Calendar, Users } from "lucide-react";
import clsx from "clsx";

export default function CreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [minBet, setMinBet] = useState(5);
  const [maxBet, setMaxBet] = useState(50);
  const [myBet, setMyBet] = useState(10);
  const [stepGoal, setStepGoal] = useState(10000);
  const [days, setDays] = useState(1);
  const [loading, setLoading] = useState(false);

  const balance = getBalance();
  const canCreate = title.trim().length > 0 && myBet <= balance && myBet >= minBet && myBet <= maxBet && stepGoal >= 1000;

  function handleCreate() {
    if (!canCreate) return;
    setLoading(true);
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + days);

    createBet({
      title: title.trim(),
      creatorId: "me",
      creator: CURRENT_USER,
      targetDate,
      minBet,
      maxBet,
      participants: [{
        userId: "me",
        user: CURRENT_USER,
        amount: myBet,
        stepGoal,
        currentSteps: getTodaySteps(),
        joined: new Date(),
      }],
      winnerId: undefined,
    });

    setTimeout(() => router.push("/bets"), 500);
  }

  return (
    <div className="px-4 pt-14 pb-8 space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="w-9 h-9 rounded-full bg-white shadow-card flex items-center justify-center">
          <ChevronLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Nouveau pari</h1>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-3xl p-5 space-y-4 shadow-card">
          <h2 className="text-sm font-semibold text-apple-gray-1 uppercase tracking-wide">Général</h2>

          <div>
            <label className="text-sm text-apple-gray-1 mb-1.5 block">Titre du pari</label>
            <input
              type="text"
              placeholder="ex: Challenge du vendredi"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-apple-gray-6 rounded-xl px-4 py-3 text-base text-gray-900 outline-none focus:ring-2 focus:ring-apple-blue/30 placeholder-apple-gray-2"
              maxLength={40}
            />
          </div>

          <div>
            <label className="text-sm text-apple-gray-1 mb-1.5 flex items-center gap-1.5">
              <Calendar size={13} /> Durée
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 7].map((d) => (
                <button
                  key={d}
                  onClick={() => setDays(d)}
                  className={clsx(
                    "flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors",
                    days === d ? "bg-gray-900 text-white" : "bg-apple-gray-6 text-gray-700"
                  )}
                >
                  {d === 1 ? "1j" : d === 7 ? "1 sem" : `${d}j`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 space-y-4 shadow-card">
          <h2 className="text-sm font-semibold text-apple-gray-1 uppercase tracking-wide">Mises</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-apple-gray-1 mb-1.5 block">Mise minimum</label>
              <div className="flex items-center gap-2 bg-apple-gray-6 rounded-xl px-3 py-2.5">
                <input
                  type="number"
                  value={minBet}
                  onChange={(e) => setMinBet(Math.max(1, parseInt(e.target.value) || 1))}
                  className="flex-1 bg-transparent text-base font-semibold text-gray-900 outline-none w-full"
                  min={1}
                />
                <span className="text-apple-gray-1 font-semibold">€</span>
              </div>
            </div>
            <div>
              <label className="text-sm text-apple-gray-1 mb-1.5 block">Mise maximum</label>
              <div className="flex items-center gap-2 bg-apple-gray-6 rounded-xl px-3 py-2.5">
                <input
                  type="number"
                  value={maxBet}
                  onChange={(e) => setMaxBet(Math.max(minBet, parseInt(e.target.value) || minBet))}
                  className="flex-1 bg-transparent text-base font-semibold text-gray-900 outline-none w-full"
                  min={minBet}
                />
                <span className="text-apple-gray-1 font-semibold">€</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 space-y-4 shadow-card">
          <h2 className="text-sm font-semibold text-apple-gray-1 uppercase tracking-wide">Votre participation</h2>

          <div>
            <label className="text-sm text-apple-gray-1 mb-2 flex items-center gap-1.5">
              <Footprints size={13} /> Votre objectif de pas
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1000}
                max={30000}
                step={500}
                value={stepGoal}
                onChange={(e) => setStepGoal(parseInt(e.target.value))}
                className="flex-1 accent-apple-blue"
              />
              <span className="text-base font-bold text-gray-900 w-24 text-right">{stepGoal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs text-apple-gray-1 mt-1">
              <span>1 000</span>
              <span>30 000</span>
            </div>
          </div>

          <div>
            <label className="text-sm text-apple-gray-1 mb-2 flex items-center gap-1.5">
              <Coins size={13} /> Votre mise
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={minBet}
                max={maxBet}
                value={Math.min(myBet, maxBet)}
                onChange={(e) => setMyBet(parseInt(e.target.value))}
                className="flex-1 accent-apple-blue"
              />
              <span className="text-base font-bold text-gray-900 w-16 text-right">{myBet}€</span>
            </div>
            <div className="flex justify-between text-xs text-apple-gray-1 mt-1">
              <span>{minBet}€</span>
              <span>{maxBet}€</span>
            </div>
            {myBet > balance && (
              <p className="text-xs text-apple-red mt-1">Solde insuffisant ({balance.toFixed(2)}€)</p>
            )}
          </div>
        </div>

        <div className="bg-apple-blue/10 rounded-3xl p-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-apple-gray-1">Vous misez</span>
            <span className="font-bold text-gray-900">{myBet}€</span>
          </div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-apple-gray-1">Votre objectif</span>
            <span className="font-bold text-gray-900">{stepGoal.toLocaleString()} pas</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-apple-gray-1">Durée</span>
            <span className="font-bold text-gray-900">{days === 7 ? "1 semaine" : `${days} jour${days > 1 ? "s" : ""}`}</span>
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={!canCreate || loading}
          className={clsx(
            "w-full py-4 rounded-2xl text-base font-bold transition-all",
            canCreate && !loading
              ? "bg-apple-blue text-white shadow-lg shadow-blue-200 active:scale-[0.98]"
              : "bg-apple-gray-5 text-apple-gray-1 cursor-not-allowed"
          )}
        >
          {loading ? "Création..." : "Créer le pari"}
        </button>
      </div>
    </div>
  );
}
