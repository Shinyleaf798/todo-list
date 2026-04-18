'use client';

type ActionBarProps = {
  onAddTagClick: () => void;
  onAddTaskClick: () => void;
};

export function ActionBar({ onAddTagClick, onAddTaskClick }: ActionBarProps) {
  return (
    <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
      <h2 className="text-3xl font-black">Welcome back, User</h2>
      <div className="flex flex-wrap gap-3">
        <button
          className="h-10 rounded-lg border border-orange-500 bg-white px-5 font-black text-orange-500 transition hover:bg-orange-500 hover:text-white active:scale-95 active:bg-orange-600"
          type="button"
          onClick={onAddTagClick}
        >
          Add Tag
        </button>
        <button
          className="h-10 rounded-lg border border-orange-500 bg-white px-5 font-black text-orange-500 transition hover:bg-orange-500 hover:text-white active:scale-95 active:bg-orange-600"
          type="button"
          onClick={onAddTaskClick}
        >
          Add Task
        </button>
      </div>
    </div>
  );
}
