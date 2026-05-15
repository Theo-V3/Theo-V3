"use client";
import { useState, useEffect } from "react";
import Avatar from "@/components/Avatar";
import { CURRENT_USER, USERS } from "@/lib/mockData";
import { getBets, getBalance, getTodaySteps } from "@/lib/store";
import { Bet } from "@/types";
import { Trophy, TrendingUp, Footprints, Wallet, ChevronRight } from "lucide-react";
import clsx from "clsx";

export default function ProfilePage() {
  const [bets, setBets] = useState<Bet[]>([]);
  const [balance, setBalance] = useState(0);
  const [steps, setSteps] = useState(0);

  useEffect(() => {
    setBets(getBets());
    setBalance(getBalance());
    setSteps(getTodaySteps());
  }, []);

  const myBets = bets.filter((b) => b.participants.some((p) => p.userId === "me"));
  const winRate = CURRENT_USER.wins + CURRENT_USER.losses > 0
    ? Math.round((CURRENT_USER.wins / (CURRENT_USER.wins + CURRENT_USER.losses)) * 100)
    : 0;

  const leaderboard = [...USERS]
    .map((u) => ({ ...u, todaySteps: u.id === "me" ? steps : Math.floor(Math.random() * 15000 + 2000) }))
    .sort((a, b) => b.totalSteps - a.totalSteps);

  const myRank = leaderboard.findIndex((u) => u.id === "me") + 1;

  const stats = [
    { icon: Wallet, label: "Solde", value: `${balance.toFixed(0)}€`, color: "text-apple-green", bg: "bg-green-50" },
    { icon: Trophy, label: "Victoires", value: `${CURRENT_USER.wins}`, color: "text-yellow-500", bg: "bg-yellow-50" },
    { icon: TrendingUp, label: "Taux de victoire", value: `${winRate}%`, color: "text-apple-blue", bg: "bg-blue-50" },
    { icon: Footprints, label: "Classement", value: `#${myRank}`, color: "text-apple-purple", bg: "bg-purple-50" },
  ];

  return (
    <div className="px-4 pt-14 space-y-6">
      <div className="flex items-center gap-4">
        <Avatar initials={CURRENT_USER.avatar} size="lg" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{CURRENT_USER.name}</h1>
          <p className="text-sm text-apple-gray-1">{CURRENT_USER.totalSteps.toLocaleString()} pas au total</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-white rounded-3xl p-4 shadow-card">
            <div className={clsx("w-9 h-9 rounded-xl flex items-center justify-center mb-3", bg)}>
              <Icon size={18} className={color} />
            </div>
            <p className={clsx("text-2xl font-bold", color)}>{value}</p>
            <p className="text-xs text-apple-gray-1 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-card">
        <h2 className="text-base font-bold text-gray-900 mb-4">Classement global</h2>
        <div className="space-y-3">
          {leaderboard.slice(0, 5).map((u, i) => (
            <div
              key={u.id}
              className={clsx(
                "flex items-center gap-3 p-2 rounded-2xl transition-colors",
                u.id === "me" ? "bg-blue-50" : ""
              )}
            >
              <div className="w-6 text-center">
                {i === 0 ? (
                  <span className="text-lg">🥇</span>
                ) : i === 1 ? (
                  <span className="text-lg">🥈</span>
                ) : i === 2 ? (
                  <span className="text-lg">🥉</span>
                ) : (
                  <span className="text-sm font-bold text-apple-gray-1">{i + 1}</span>
                )}
              </div>
              <Avatar initials={u.avatar} size="sm" />
              <div className="flex-1 min-w-0">
                <p className={clsx("text-sm font-semibold truncate", u.id === "me" ? "text-apple-blue" : "text-gray-900")}>
                  {u.name}{u.id === "me" ? " (vous)" : ""}
                </p>
                <p className="text-xs text-apple-gray-1">{u.totalSteps.toLocaleString()} pas</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-apple-green">{u.wins}V</p>
                <p className="text-xs text-apple-gray-1">{u.losses}D</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {myBets.length > 0 && (
        <div className="bg-white rounded-3xl p-5 shadow-card">
          <h2 className="text-base font-bold text-gray-900 mb-4">Mes paris</h2>
          <div className="space-y-2">
            {myBets.map((bet) => {
              const me = bet.participants.find((p) => p.userId === "me")!;
              return (
                <div key={bet.id} className="flex items-center gap-3 py-2">
                  <div className={clsx(
                    "w-2 h-2 rounded-full",
                    bet.status === "active" ? "bg-apple-green" : bet.status === "open" ? "bg-apple-blue" : "bg-apple-gray-3"
                  )} />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{bet.title}</p>
                    <p className="text-xs text-apple-gray-1">{me.amount}€ misés · objectif {me.stepGoal.toLocaleString()} pas</p>
                  </div>
                  <ChevronRight size={16} className="text-apple-gray-3" />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
