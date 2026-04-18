'use client';

import { getTodayLabel } from '../lib/date';

type DashboardHeaderProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

export function DashboardHeader({
  searchTerm,
  onSearchChange,
}: DashboardHeaderProps) {
  const today = getTodayLabel();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <input
        aria-label="Search task"
        className="h-10 w-full max-w-xl rounded-lg bg-white px-4 shadow-md shadow-slate-200 outline-none"
        placeholder="Search your task here..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <div className="grid text-right text-sm">
        <strong>{today.weekday}</strong>
        <span className="text-blue-500">{today.date}</span>
      </div>
    </header>
  );
}
