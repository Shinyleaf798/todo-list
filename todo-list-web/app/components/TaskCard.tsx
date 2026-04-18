'use client';

import { formatTaskDate } from '../lib/date';
import type { Todo } from '../types';

type TaskCardProps = {
  active: boolean;
  todo: Todo;
  onSelect: () => void;
};

export function TaskCard({ active, todo, onSelect }: TaskCardProps) {
  return (
    <button
      className={`grid h-40 w-full shrink-0 grid-cols-[14px_minmax(0,1fr)] gap-3 overflow-hidden rounded-lg border bg-white p-4 text-left text-slate-950 ${
        active ? 'border-orange-500 shadow-lg shadow-orange-200' : 'border-slate-300'
      }`}
      type="button"
      onClick={onSelect}
    >
      <span
        className={`mt-1 h-3 w-3 rounded-full border-2 ${
          todo.completed ? 'border-green-600' : 'border-yellow-500'
        }`}
      />
      <span className="grid gap-2">
        <strong className="text-sm">{todo.title}</strong>
        <span
          className="overflow-hidden break-words text-sm leading-snug text-slate-500"
          style={{
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2,
            display: '-webkit-box',
          }}
          title={todo.description ?? undefined}
        >
          {todo.description || 'No description yet.'}
        </span>
        <span className="flex flex-wrap gap-2">
          <span
            className={`w-fit rounded px-2 py-1 text-xs font-black ${
              todo.completed
                ? 'bg-green-100 text-green-700'
                : 'bg-yellow-100 text-yellow-700'
            }`}
          >
            {todo.completed ? 'Completed' : 'Uncomplete'}
          </span>
          {todo.tag ? (
            <span className="w-fit rounded bg-orange-100 px-2 py-1 text-xs font-black text-orange-700">
              {todo.tag.name}
            </span>
          ) : null}
          {todo.urgent ? (
            <span className="w-fit rounded bg-red-100 px-2 py-1 text-xs font-black text-red-700">
              Urgent
            </span>
          ) : null}
        </span>
        <span className="text-xs text-slate-400">
          Created: {formatTaskDate(todo.createdAt)}
        </span>
        {todo.completed ? (
          <span className="text-xs text-slate-400">
            Complete: {formatTaskDate(todo.completedAt)}
          </span>
        ) : null}
      </span>
    </button>
  );
}
