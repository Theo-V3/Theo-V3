"use client";
import { useState } from "react";
import { Bet } from "@/types";
import Avatar from "./Avatar";
import { X, Footprints, Trophy } from "lucide-react";
import { joinBet, getBalance } from "@/lib/store";
import clsx from "clsx";

function ProgressBar({ current, goal }: { current: number; goal: number }) {
  const pct = Math.min((current / goal) * 100, 100);
  return (
    <div className="w-full bg-apple-gray-5 rounded-full h-2">
      <div
        className="h-2 rounded-full bg-apple-blue transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function BetDetailModal({ bet, onClose, onJoined }: { bet: Bet; onClose: () => void; onJoined: () => void }) {
  const [amount, setAmount] = useState(bet.minBet);
  const [stepGoal, setStepGoal] = useState(10000);
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);
  const isAlreadyJoined = bet.participants.some((p) => p.userId === "me");
  const balance = getBalance();

  const sorted = [...bet.participants].sort((a, b) => {
    const pctA = a.currentSteps / a.stepGoal;
    const pctB = b.currentSteps / b.stepGoal;
    return pctB - pctA;
  });

  function handleJoin() {
    if (amount > balance) return;
    joinBet(bet.id, amount, stepGoal);
    setJoined(true);
    setTimeout(() => { onJoined(); onClose(); }, 800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-white rounded-t-4xl overflow-hidden"
        style={{ maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-apple-gray-5">
          <h2 className="text-xl font-bold text-gray-900">{bet.title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-apple-gray-5 flex items-center justify-center">
            <X size={16} className="text-apple-gray-1" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-6" style={{ maxHeight: "calc(90vh - 70px)" }}>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Pot total", value: `${bet.totalPot}€`, color: "text-apple-green" },
              { label: "Mise min–max", value: `${bet.minBet}–${bet.maxBet}€`, color: "text-apple-blue" },
              { label: "Joueurs", value: `${bet.participants.length}`, color: "text-apple-purple" },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-apple-gray-6 rounded-2xl p-3 text-center">
                <p className={clsx("text-xl font-bold", color)}>{value}</p>
                <p className="text-xs text-apple-gray-1 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-apple-gray-1 uppercase tracking-wide mb-3">Classement</h3>
            <div className="space-y-3">
              {sorted.map((p, i) => {
                const pct = Math.round((p.currentSteps / p.stepGoal) * 100);
                return (
                  <div key={p.userId} className="flex items-center gap-3">
                    <div className="w-6 text-center">
                      {i === 0 ? <Trophy size={16} className="text-yellow-400 mx-auto" /> : (
                        <span className="text-xs font-bold text-apple-gray-1">{i + 1}</span>
                      )}
                    </div>
                    <Avatar initials={p.user.avatar} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {p.user.name}{p.userId === "me" ? " (vous)" : ""}
                        </span>
                        <span className="text-xs text-apple-gray-1 ml-2 shrink-0">{pct}%</span>
                      </div>
                      <ProgressBar current={p.currentSteps} goal={p.stepGoal} />
                      <div className="flex justify-between mt-0.5">
                        <span className="text-xs text-apple-gray-1">{p.currentSteps.toLocaleString()} pas</span>
                        <span className="text-xs text-apple-gray-1">objectif {p.stepGoal.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-gray-900">{p.amount}€</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {!isAlreadyJoined && bet.status !== "completed" && (
            <div className="bg-apple-gray-6 rounded-3xl p-4 space-y-4">
              <h3 className="text-base font-semibold text-gray-900">Rejoindre ce pari</h3>

              <div>
                <label className="text-sm text-apple-gray-1 mb-2 block">Objectif de pas</label>
                <div className="flex items-center gap-3">
                  <Footprints size={18} className="text-apple-blue shrink-0" />
                  <input
                    type="number"
                    value={stepGoal}
                    onChange={(e) => setStepGoal(Math.max(1000, parseInt(e.target.value) || 0))}
                    className="flex-1 bg-white rounded-xl px-4 py-2.5 text-base font-medium text-gray-900 outline-none border border-apple-gray-4 focus:border-apple-blue"
                    step={1000}
                    min={1000}
                  />
                  <span className="text-sm text-apple-gray-1 shrink-0">pas</span>
                </div>
              </div>

              <div>
                <label className="text-sm text-apple-gray-1 mb-2 block">Mise ({bet.minBet}–{bet.maxBet}€)</label>
                <div className="flex gap-2 mb-2">
                  {[bet.minBet, Math.round((bet.minBet + bet.maxBet) / 2), bet.maxBet].map((v) => (
                    <button
                      key={v}
                      onClick={() => setAmount(v)}
                      className={clsx(
                        "flex-1 py-2 rounded-xl text-sm font-semibold transition-colors",
                        amount === v ? "bg-apple-blue text-white" : "bg-white text-gray-900 border border-apple-gray-4"
                      )}
                    >
                      {v}€
                    </button>
                  ))}
                </div>
                <input
                  type="range"
                  min={bet.minBet}
                  max={bet.maxBet}
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                  className="w-full accent-apple-blue"
                />
                <div className="flex justify-between text-xs text-apple-gray-1 mt-1">
                  <span>{bet.minBet}€</span>
                  <span className="font-semibold text-gray-900">{amount}€</span>
                  <span>{bet.maxBet}€</span>
                </div>
              </div>

              <button
                onClick={handleJoin}
                disabled={amount > balance || joined}
                className={clsx(
                  "w-full py-3.5 rounded-2xl text-base font-semibold transition-all",
                  joined
                    ? "bg-apple-green text-white"
                    : amount > balance
                    ? "bg-apple-gray-5 text-apple-gray-1 cursor-not-allowed"
                    : "bg-apple-blue text-white active:scale-[0.98]"
                )}
              >
                {joined ? "Rejoint !" : amount > balance ? "Solde insuffisant" : `Miser ${amount}€`}
              </button>

              {amount > balance && (
                <p className="text-xs text-apple-red text-center">Votre solde : {balance.toFixed(2)}€</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
