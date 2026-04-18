'use client';

import type { TaskView, TaskViewItem, Todo } from '../types';
import { TaskCard } from './TaskCard';

type TaskBoardProps = {
  activeView: TaskView;
  emptyText: string;
  selectedId: number | null;
  taskViews: TaskViewItem[];
  onSelectTodo: (todo: Todo) => void;
  onViewChange: (view: TaskView) => void;
};

export function TaskBoard({
  activeView,
  emptyText,
  selectedId,
  taskViews,
  onSelectTodo,
  onViewChange,
}: TaskBoardProps) {
  const activeTaskView =
    taskViews.find((taskView) => taskView.id === activeView) ?? taskViews[0];

  return (
    <div className="mt-7 overflow-hidden border border-slate-200 bg-slate-100 p-5">
      <div className="grid gap-3 md:grid-cols-4">
        {taskViews.map((taskView) => (
          <button
            className={`flex h-12 items-center justify-between rounded-lg px-4 text-left font-black transition ${
              taskView.id === activeView
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-white text-slate-700 hover:bg-orange-50 hover:text-orange-600'
            }`}
            key={taskView.id}
            type="button"
            onClick={() => onViewChange(taskView.id)}
          >
            <span>{taskView.title}</span>
            <span
              className={`rounded-full px-2 py-1 text-xs ${
                taskView.id === activeView
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {taskView.todos.length}
            </span>
          </button>
        ))}
      </div>

      <TaskColumn
        emptyText={emptyText}
        title={activeTaskView.title}
        todos={activeTaskView.todos}
        selectedId={selectedId}
        onSelect={onSelectTodo}
      />
    </div>
  );
}

function TaskColumn({
  emptyText,
  onSelect,
  selectedId,
  title,
  todos,
}: {
  emptyText: string;
  onSelect: (todo: Todo) => void;
  selectedId: number | null;
  title: string;
  todos: Todo[];
}) {
  return (
    <section className="mt-5 grid h-[560px] min-h-0 content-start gap-4 overflow-y-auto rounded-lg bg-slate-50 p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="m-0 text-sm font-black text-orange-500">{title}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-black text-slate-500">
          {todos.length}
        </span>
      </div>

      {todos.length === 0 ? (
        <p className="text-sm text-slate-500">{emptyText}</p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {todos.map((todo) => (
          <TaskCard
            active={todo.id === selectedId}
            key={todo.id}
            todo={todo}
            onSelect={() => onSelect(todo)}
          />
        ))}
      </div>
    </section>
  );
}
