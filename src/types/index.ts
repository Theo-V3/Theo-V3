export type User = {
  id: string;
  name: string;
  avatar: string;
  balance: number;
  totalSteps: number;
  wins: number;
  losses: number;
};

export type BetStatus = "open" | "active" | "completed";

export type BetParticipant = {
  userId: string;
  user: User;
  amount: number;
  stepGoal: number;
  currentSteps: number;
  joined: Date;
};

export type Bet = {
  id: string;
  title: string;
  creatorId: string;
  creator: User;
  targetDate: Date;
  minBet: number;
  maxBet: number;
  totalPot: number;
  participants: BetParticipant[];
  status: BetStatus;
  winnerId?: string;
  createdAt: Date;
};
