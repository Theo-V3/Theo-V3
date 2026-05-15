import { User, Bet } from "@/types";

export const CURRENT_USER: User = {
  id: "me",
  name: "Théo Martin",
  avatar: "TM",
  balance: 247.50,
  totalSteps: 284920,
  wins: 7,
  losses: 3,
};

export const USERS: User[] = [
  CURRENT_USER,
  { id: "u1", name: "Lucas Bernard", avatar: "LB", balance: 180, totalSteps: 312400, wins: 9, losses: 2 },
  { id: "u2", name: "Emma Dubois", avatar: "ED", balance: 95, totalSteps: 198600, wins: 4, losses: 6 },
  { id: "u3", name: "Noah Petit", avatar: "NP", balance: 310, totalSteps: 425800, wins: 12, losses: 1 },
  { id: "u4", name: "Léa Moreau", avatar: "LM", balance: 55, totalSteps: 147200, wins: 2, losses: 8 },
  { id: "u5", name: "Hugo Simon", avatar: "HS", balance: 420, totalSteps: 512100, wins: 15, losses: 3 },
];

const today = new Date();
const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
const inTwoDays = new Date(today); inTwoDays.setDate(inTwoDays.getDate() + 2);

export const BETS: Bet[] = [
  {
    id: "b1",
    title: "Challenge du jeudi",
    creatorId: "u1",
    creator: USERS[1],
    targetDate: tomorrow,
    minBet: 5,
    maxBet: 50,
    totalPot: 85,
    participants: [
      { userId: "u1", user: USERS[1], amount: 20, stepGoal: 12000, currentSteps: 8432, joined: new Date() },
      { userId: "u2", user: USERS[2], amount: 15, stepGoal: 10000, currentSteps: 6210, joined: new Date() },
      { userId: "u5", user: USERS[5], amount: 50, stepGoal: 18000, currentSteps: 14200, joined: new Date() },
    ],
    status: "active",
    createdAt: new Date(),
  },
  {
    id: "b2",
    title: "Weekend warrior",
    creatorId: "u3",
    creator: USERS[3],
    targetDate: inTwoDays,
    minBet: 10,
    maxBet: 100,
    totalPot: 130,
    participants: [
      { userId: "u3", user: USERS[3], amount: 50, stepGoal: 20000, currentSteps: 4100, joined: new Date() },
      { userId: "u4", user: USERS[4], amount: 30, stepGoal: 8000, currentSteps: 1850, joined: new Date() },
      { userId: "u5", user: USERS[5], amount: 50, stepGoal: 25000, currentSteps: 5300, joined: new Date() },
    ],
    status: "open",
    createdAt: new Date(),
  },
  {
    id: "b3",
    title: "Lundi actif",
    creatorId: "me",
    creator: CURRENT_USER,
    targetDate: tomorrow,
    minBet: 5,
    maxBet: 25,
    totalPot: 60,
    participants: [
      { userId: "me", user: CURRENT_USER, amount: 25, stepGoal: 10000, currentSteps: 5820, joined: new Date() },
      { userId: "u2", user: USERS[2], amount: 15, stepGoal: 8000, currentSteps: 4100, joined: new Date() },
      { userId: "u1", user: USERS[1], amount: 20, stepGoal: 12000, currentSteps: 7650, joined: new Date() },
    ],
    status: "active",
    createdAt: new Date(),
  },
  {
    id: "b4",
    title: "Marathon de la semaine",
    creatorId: "u5",
    creator: USERS[5],
    targetDate: inTwoDays,
    minBet: 20,
    maxBet: 200,
    totalPot: 0,
    participants: [
      { userId: "u5", user: USERS[5], amount: 200, stepGoal: 30000, currentSteps: 0, joined: new Date() },
    ],
    status: "open",
    createdAt: new Date(),
  },
];
