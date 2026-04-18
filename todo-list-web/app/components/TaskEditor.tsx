'use client';

import { FormEvent } from 'react';
import { formatTaskDate } from '../lib/date';
import type { DraftTodo, Tag, Todo } from '../types';

type TaskEditorProps = {
  draft: DraftTodo;
  isAdding: boolean;
  saving: boolean;
  selectedTodo: Todo | null;
  tags: Tag[];
  onCreate: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
  onDeleteClick: () => void;
  onDraftChange: (draft: DraftTodo) => void;
  onUpdate: () => void;
};

export function TaskEditor({
  draft,
  isAdding,
  saving,
  selectedTodo,
  tags,
  onCreate,
  onClose,
  onDeleteClick,
  onDraftChange,
  onUpdate,
}: TaskEditorProps) {
  return (
    <form
      className="fixed bottom-4 right-4 top-4 z-40 grid w-[min(420px,calc(100vw-32px))] content-start gap-3 overflow-y-auto rounded-lg bg-white p-5 shadow-2xl shadow-slate-900/20"
      onSubmit={isAdding ? onCreate : (event) => event.preventDefault()}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-black text-orange-500">
          {isAdding ? 'Add New Task' : 'Task Detail'}
        </p>
        <button
          className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-sm font-black text-slate-600 hover:bg-slate-50"
          type="button"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <div className="grid gap-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
        <span>
          <strong className="text-slate-900">Created time:</strong>{' '}
          {selectedTodo ? formatTaskDate(selectedTodo.createdAt) : 'Not created time yet'}
        </span>
        <span>
          <strong className="text-slate-900">Complete time:</strong>{' '}
          {selectedTodo ? formatTaskDate(selectedTodo.completedAt) : 'Not completed yet'}
        </span>
      </div>

      <input
        className="h-11 rounded-lg border border-slate-200 px-3 outline-none focus:border-orange-500"
        placeholder="Task title"
        value={draft.title}
        onChange={(event) =>
          onDraftChange({
            ...draft,
            title: event.target.value,
          })
        }
      />

      <textarea
        className="min-h-28 resize-y rounded-lg border border-slate-200 p-3 outline-none focus:border-orange-500"
        placeholder="Task description"
        value={draft.description}
        onChange={(event) =>
          onDraftChange({
            ...draft,
            description: event.target.value,
          })
        }
      />

      <div className="grid gap-3">
        <label className="grid gap-2 text-sm font-bold text-slate-600">
          Tag
          <select
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 outline-none focus:border-orange-500"
            value={draft.tagId ?? ''}
            onChange={(event) =>
              onDraftChange({
                ...draft,
                tagId: event.target.value ? Number(event.target.value) : null,
              })
            }
          >
            <option value="">No tag</option>
            {tags.map((tag) => (
              <option key={tag.id} value={tag.id}>
                {tag.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-end gap-3 pb-3 font-bold text-slate-600">
          <input
            checked={draft.urgent}
            className="h-4 w-4 accent-orange-500"
            type="checkbox"
            onChange={(event) =>
              onDraftChange({
                ...draft,
                urgent: event.target.checked,
              })
            }
          />
          Mark as urgent
        </label>
      </div>

      {!isAdding ? (
        <label className="flex items-center gap-3 font-bold text-slate-600">
          <input
            checked={draft.completed}
            className="h-4 w-4 accent-orange-500"
            type="checkbox"
            onChange={(event) =>
              onDraftChange({
                ...draft,
                completed: event.target.checked,
              })
            }
          />
          Move to complete
        </label>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {isAdding ? (
          <button
            className="h-10 rounded-lg bg-orange-500 px-5 font-black text-white disabled:opacity-50"
            disabled={saving}
            type="submit"
          >
            Create Task
          </button>
        ) : (
          <button
            className="h-10 rounded-lg bg-orange-500 px-5 font-black text-white disabled:opacity-50"
            disabled={saving || !selectedTodo}
            type="button"
            onClick={onUpdate}
          >
            Save Task
          </button>
        )}

        {!isAdding ? (
          <button
            className="h-10 rounded-lg bg-slate-900 px-5 font-black text-white disabled:opacity-50"
            disabled={saving || !selectedTodo}
            type="button"
            onClick={onDeleteClick}
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
