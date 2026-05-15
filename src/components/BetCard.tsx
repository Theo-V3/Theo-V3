"use client";
import { Bet } from "@/types";
import Avatar from "./Avatar";
import clsx from "clsx";
import { Users, Clock, Coins } from "lucide-react";

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" }).format(d);
}

function timeUntil(d: Date) {
  const ms = d.getTime() - Date.now();
  const h = Math.floor(ms / 3600000);
  if (h < 24) return `${h}h restantes`;
  const days = Math.floor(h / 24);
  return `${days}j restants`;
}

export default function BetCard({ bet, onClick }: { bet: Bet; onClick?: () => void }) {
  const isJoined = bet.participants.some((p) => p.userId === "me");
  const topParticipant = [...bet.participants].sort((a, b) => b.currentSteps - a.currentSteps)[0];

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-3xl p-5 shadow-card hover:shadow-card-hover transition-all active:scale-[0.98]"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <span
            className={clsx(
              "text-xs font-semibold px-2.5 py-1 rounded-full",
              bet.status === "active" ? "bg-green-50 text-apple-green" : "bg-blue-50 text-apple-blue"
            )}
          >
            {bet.status === "active" ? "En cours" : "Rejoindre"}
          </span>
          <h3 className="text-base font-semibold text-gray-900 mt-2">{bet.title}</h3>
          <p className="text-sm text-apple-gray-1 mt-0.5">par {bet.creator.name}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">{bet.totalPot}€</p>
          <p className="text-xs text-apple-gray-1">pot total</p>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5 text-xs text-apple-gray-1">
          <Users size={13} />
          <span>{bet.participants.length} joueur{bet.participants.length > 1 ? "s" : ""}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-apple-gray-1">
          <Clock size={13} />
          <span>{timeUntil(bet.targetDate)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-apple-gray-1">
          <Coins size={13} />
          <span>{bet.minBet}–{bet.maxBet}€</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {bet.participants.slice(0, 4).map((p) => (
            <Avatar key={p.userId} initials={p.user.avatar} size="sm" />
          ))}
          {bet.participants.length > 4 && (
            <div className="w-8 h-8 rounded-full bg-apple-gray-5 flex items-center justify-center text-xs text-apple-gray-1 font-medium border-2 border-white">
              +{bet.participants.length - 4}
            </div>
          )}
        </div>

        {isJoined && (
          <span className="text-xs font-semibold text-apple-blue bg-blue-50 px-3 py-1 rounded-full">
            Vous participez
          </span>
        )}
      </div>
    </button>
  );
}
