"use client";

export type Profile = {
  name: string;
  experience: string;
  goal: string;
  onboardedAt: string;
};

export type JournalEntry = {
  done: string;
  learned: string;
  customer: string;
  emotions: string[];
  tomorrow: string;
};

export type RoutineState = {
  step1: boolean;
  step2: boolean;
  step3: boolean;
  step4: boolean;
};

export type ChatMessage = {
  role: "user" | "ai";
  content: string;
  ts: number;
};

const K = {
  profile: "nh:profile",
  journal: "nh:journal",
  routine: "nh:routine",
  coach: "nh:coach",
};

function read<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function getProfile(): Profile | null {
  return read<Profile>(K.profile);
}
export function setProfile(p: Profile): void {
  write(K.profile, p);
}
export function clearProfile(): void {
  if (typeof window !== "undefined") localStorage.removeItem(K.profile);
}

export function todayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function getJournal(date: string): JournalEntry | null {
  const all = read<Record<string, JournalEntry>>(K.journal) ?? {};
  return all[date] ?? null;
}
export function setJournal(date: string, entry: JournalEntry): void {
  const all = read<Record<string, JournalEntry>>(K.journal) ?? {};
  all[date] = entry;
  write(K.journal, all);
}
export function listJournalDates(): string[] {
  const all = read<Record<string, JournalEntry>>(K.journal) ?? {};
  return Object.keys(all).sort().reverse();
}

export function getRoutine(date: string): RoutineState {
  const all = read<Record<string, RoutineState>>(K.routine) ?? {};
  return (
    all[date] ?? { step1: false, step2: false, step3: false, step4: false }
  );
}
export function setRoutine(date: string, state: RoutineState): void {
  const all = read<Record<string, RoutineState>>(K.routine) ?? {};
  all[date] = state;
  write(K.routine, all);
}

export function getChat(): ChatMessage[] {
  return read<ChatMessage[]>(K.coach) ?? [];
}
export function setChat(msgs: ChatMessage[]): void {
  write(K.coach, msgs);
}
export function clearChat(): void {
  if (typeof window !== "undefined") localStorage.removeItem(K.coach);
}
