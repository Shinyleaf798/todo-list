'use client';

import { FormEvent } from 'react';
import type { Tag } from '../types';

type TagManagerProps = {
  saving: boolean;
  tagName: string;
  tags: Tag[];
  onCreateTag: (event: FormEvent<HTMLFormElement>) => void;
  onDeleteTagClick: (tag: Tag) => void;
  onTagNameChange: (value: string) => void;
};

export function TagManager({
  saving,
  tagName,
  tags,
  onCreateTag,
  onDeleteTagClick,
  onTagNameChange,
}: TagManagerProps) {
  return (
    <div className="mt-5 max-w-xl rounded-lg bg-white p-4 shadow-md shadow-slate-200">
      <form className="flex flex-wrap gap-3" onSubmit={onCreateTag}>
        <input
          className="h-10 min-w-64 flex-1 rounded-lg border border-slate-200 px-3 outline-none focus:border-orange-500"
          placeholder="Tag name, e.g. Work"
          value={tagName}
          onChange={(event) => onTagNameChange(event.target.value)}
        />
        <button
          className="h-10 rounded-lg bg-orange-500 px-5 font-black text-white disabled:opacity-50"
          disabled={saving}
          type="submit"
        >
          Create Tag
        </button>
      </form>

      <div className="mt-4 grid gap-2">
        <p className="text-sm font-black text-slate-700">Existing tags</p>
        {tags.length === 0 ? (
          <p className="text-sm text-slate-500">No tags yet.</p>
        ) : null}
        {tags.map((tag) => (
          <div
            className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2"
            key={tag.id}
          >
            <span className="rounded bg-orange-100 px-2 py-1 text-xs font-black text-orange-700">
              {tag.name}
            </span>
            <button
              className="h-8 rounded-lg border border-red-200 bg-white px-3 text-xs font-black text-red-600 hover:bg-red-50 disabled:opacity-50"
              disabled={saving}
              type="button"
              onClick={() => onDeleteTagClick(tag)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
