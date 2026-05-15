"use client";
import { Bet, BetParticipant, User } from "@/types";
import { BETS, CURRENT_USER, USERS } from "./mockData";

const BETS_KEY = "stepbet_bets";
const STEPS_KEY = "stepbet_steps";
const BALANCE_KEY = "stepbet_balance";

export function getBets(): Bet[] {
  if (typeof window === "undefined") return BETS;
  const stored = localStorage.getItem(BETS_KEY);
  if (!stored) return BETS;
  const parsed = JSON.parse(stored);
  return parsed.map((b: Bet) => ({
    ...b,
    targetDate: new Date(b.targetDate),
    createdAt: new Date(b.createdAt),
    participants: b.participants.map((p: BetParticipant) => ({ ...p, joined: new Date(p.joined) })),
  }));
}

export function saveBets(bets: Bet[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(BETS_KEY, JSON.stringify(bets));
}

export function getTodaySteps(): number {
  if (typeof window === "undefined") return 5820;
  const stored = localStorage.getItem(STEPS_KEY);
  if (!stored) return 5820;
  const data = JSON.parse(stored);
  const today = new Date().toDateString();
  return data.date === today ? data.steps : 0;
}

export function setTodaySteps(steps: number) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STEPS_KEY, JSON.stringify({ date: new Date().toDateString(), steps }));
}

export function getBalance(): number {
  if (typeof window === "undefined") return CURRENT_USER.balance;
  const stored = localStorage.getItem(BALANCE_KEY);
  return stored ? parseFloat(stored) : CURRENT_USER.balance;
}

export function setBalance(amount: number) {
  if (typeof window === "undefined") return;
  localStorage.setItem(BALANCE_KEY, amount.toString());
}

export function getUser(id: string): User {
  return USERS.find((u) => u.id === id) ?? CURRENT_USER;
}

export function createBet(bet: Omit<Bet, "id" | "createdAt" | "totalPot" | "status">): Bet {
  const newBet: Bet = {
    ...bet,
    id: `b${Date.now()}`,
    createdAt: new Date(),
    totalPot: bet.participants.reduce((sum, p) => sum + p.amount, 0),
    status: "open",
  };
  const bets = getBets();
  saveBets([...bets, newBet]);
  return newBet;
}

export function joinBet(betId: string, amount: number, stepGoal: number): void {
  const bets = getBets();
  const balance = getBalance();
  const updated = bets.map((b) => {
    if (b.id !== betId) return b;
    const participant: BetParticipant = {
      userId: "me",
      user: { ...CURRENT_USER, balance },
      amount,
      stepGoal,
      currentSteps: getTodaySteps(),
      joined: new Date(),
    };
    return {
      ...b,
      participants: [...b.participants, participant],
      totalPot: b.totalPot + amount,
      status: "active" as const,
    };
  });
  saveBets(updated);
  setBalance(balance - amount);
}
