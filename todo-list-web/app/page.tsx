'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ActionBar } from './components/ActionBar';
import { ConfirmModal } from './components/ConfirmModal';
import { DashboardHeader } from './components/DashboardHeader';
import { Sidebar } from './components/Sidebar';
import { TagManager } from './components/TagManager';
import { TaskBoard } from './components/TaskBoard';
import { TaskEditor } from './components/TaskEditor';
import { graphqlRequest } from './lib/graphql';
import type { DraftTodo, Tag, TaskView, TaskViewItem, Todo } from './types';

const EMPTY_DRAFT: DraftTodo = {
  title: '',
  description: '',
  completed: false,
  urgent: false,
  tagId: null,
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [draft, setDraft] = useState<DraftTodo>(EMPTY_DRAFT);
  const [isAdding, setIsAdding] = useState(false);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<Tag | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tagName, setTagName] = useState('');
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeView, setActiveView] = useState<TaskView>('all');

  const selectedTodo = useMemo(
    () => todos.find((todo) => todo.id === selectedId) ?? null,
    [selectedId, todos],
  );

  const visibleTodos = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return todos;
    }

    return todos.filter((todo) =>
      todo.title.toLowerCase().includes(normalizedSearch),
    );
  }, [searchTerm, todos]);

  const taskViews: TaskViewItem[] = [
    { id: 'all', title: 'All Task', todos: visibleTodos },
    {
      id: 'progress',
      title: 'In Progress',
      todos: visibleTodos.filter((todo) => !todo.completed),
    },
    {
      id: 'complete',
      title: 'Task Complete',
      todos: visibleTodos.filter((todo) => todo.completed),
    },
    {
      id: 'urgent',
      title: 'Urgent',
      todos: visibleTodos.filter((todo) => todo.urgent),
    },
  ];
  const activeTaskView =
    taskViews.find((taskView) => taskView.id === activeView) ?? taskViews[0];
  const emptyTaskText = loading
    ? 'Loading tasks...'
    : searchTerm.trim()
      ? `No matching ${activeTaskView.title.toLowerCase()} tasks.`
      : `No ${activeTaskView.title.toLowerCase()} tasks.`;

  async function loadTodos() {
    setLoading(true);
    setError('');

    try {
      const data = await graphqlRequest<{ todos: Todo[]; tags: Tag[] }>(`
        query {
          tags {
            id
            name
            createdAt
          }
          todos {
            id
            title
            description
            completed
            urgent
            completedAt
            createdAt
            tagId
            tag {
              id
              name
              createdAt
            }
          }
        }
      `);

      setTodos(data.todos);
      setTags(data.tags);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to load todos',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectTodo(todo: Todo) {
    setIsAdding(false);
    setIsDeleteModalOpen(false);
    setTagToDelete(null);
    setSelectedId(todo.id);
    setDraft({
      title: todo.title,
      description: todo.description ?? '',
      completed: todo.completed,
      urgent: todo.urgent,
      tagId: todo.tagId,
    });
  }

  function startAdd() {
    setIsAdding(true);
    setIsDeleteModalOpen(false);
    setTagToDelete(null);
    setSelectedId(null);
    setDraft({
      ...EMPTY_DRAFT,
      tagId: tags[0]?.id ?? null,
    });
    setError('');
  }

  function toggleAddTask() {
    if (isAdding) {
      closeTaskEditor();
      return;
    }

    startAdd();
  }

  function closeTaskEditor() {
    setIsAdding(false);
    setSelectedId(null);
    setIsDeleteModalOpen(false);
    setDraft(EMPTY_DRAFT);
    setError('');
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.title.trim()) {
      setError('Title must not be empty');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const data = await graphqlRequest<{ createTodo: Todo }>(
        `
          mutation CreateTodo($input: CreateTodoInput!) {
            createTodo(input: $input) {
              id
              title
              description
              completed
              urgent
              completedAt
              createdAt
              tagId
              tag {
                id
                name
                createdAt
              }
            }
          }
        `,
        {
          input: {
            title: draft.title,
            description: draft.description.trim() || null,
            tagId: draft.tagId,
            urgent: draft.urgent,
          },
        },
      );

      setTodos((currentTodos) => [...currentTodos, data.createTodo]);
      setSelectedId(null);
      setDraft(EMPTY_DRAFT);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to create todo',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    if (!selectedTodo) {
      return;
    }

    if (!draft.title.trim()) {
      setError('Title must not be empty');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const data = await graphqlRequest<{ updateTodo: Todo }>(
        `
          mutation UpdateTodo($id: Int!, $input: UpdateTodoInput!) {
            updateTodo(id: $id, input: $input) {
              id
              title
              description
              completed
              urgent
              completedAt
              createdAt
              tagId
              tag {
                id
                name
                createdAt
              }
            }
          }
        `,
        {
          id: selectedTodo.id,
          input: {
            title: draft.title,
            description: draft.description.trim() || null,
            completed: draft.completed,
            tagId: draft.tagId,
            urgent: draft.urgent,
          },
        },
      );

      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === data.updateTodo.id ? data.updateTodo : todo,
        ),
      );
      selectTodo(data.updateTodo);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to update todo',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleCreateTag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!tagName.trim()) {
      setError('Tag name must not be empty');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const data = await graphqlRequest<{ createTag: Tag }>(
        `
          mutation CreateTag($input: CreateTagInput!) {
            createTag(input: $input) {
              id
              name
              createdAt
            }
          }
        `,
        { input: { name: tagName } },
      );

      setTags((currentTags) =>
        [...currentTags, data.createTag].sort((leftTag, rightTag) =>
          leftTag.name.localeCompare(rightTag.name),
        ),
      );
      setDraft((currentDraft) => ({
        ...currentDraft,
        tagId: data.createTag.id,
      }));
      setTagName('');
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to create tag',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteTag() {
    if (!tagToDelete) {
      return;
    }

    setSaving(true);
    setError('');

    try {
      await graphqlRequest<{ deleteTag: Tag }>(
        `
          mutation DeleteTag($id: Int!) {
            deleteTag(id: $id) {
              id
            }
          }
        `,
        { id: tagToDelete.id },
      );

      setTags((currentTags) =>
        currentTags.filter((tag) => tag.id !== tagToDelete.id),
      );
      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.tagId === tagToDelete.id
            ? { ...todo, tagId: null, tag: null }
            : todo,
        ),
      );
      setDraft((currentDraft) => ({
        ...currentDraft,
        tagId:
          currentDraft.tagId === tagToDelete.id ? null : currentDraft.tagId,
      }));
      setTagToDelete(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to delete tag',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!selectedTodo) {
      return;
    }

    setSaving(true);
    setError('');

    try {
      await graphqlRequest<{ deleteTodo: Todo }>(
        `
          mutation DeleteTodo($id: Int!) {
            deleteTodo(id: $id) {
              id
            }
          }
        `,
        { id: selectedTodo.id },
      );

      const remainingTodos = todos.filter((todo) => todo.id !== selectedTodo.id);
      setTodos(remainingTodos);
      setIsDeleteModalOpen(false);

      if (remainingTodos[0]) {
        selectTodo(remainingTodos[0]);
      } else {
        setIsAdding(false);
        setSelectedId(null);
        setDraft(EMPTY_DRAFT);
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to delete todo',
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-200 p-4 text-slate-950">
      <section className="mx-auto grid min-h-[calc(100vh-32px)] max-w-[1400px] grid-cols-1 overflow-hidden rounded-lg bg-slate-50 shadow-2xl shadow-slate-400/30 md:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar />

        <section className="p-7">
          <DashboardHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <ActionBar
            onAddTagClick={() => setIsAddingTag((currentValue) => !currentValue)}
            onAddTaskClick={toggleAddTask}
          />

          {isAddingTag ? (
            <TagManager
              saving={saving}
              tagName={tagName}
              tags={tags}
              onCreateTag={handleCreateTag}
              onDeleteTagClick={setTagToDelete}
              onTagNameChange={setTagName}
            />
          ) : null}

          {error ? (
            <p className="mt-5 max-w-2xl rounded-lg bg-red-100 px-4 py-3 font-bold text-red-800">
              {error}
            </p>
          ) : null}

          {isAdding || selectedTodo ? (
            <TaskEditor
              draft={draft}
              isAdding={isAdding}
              saving={saving}
              selectedTodo={selectedTodo}
              tags={tags}
              onCreate={handleCreate}
              onClose={closeTaskEditor}
              onDeleteClick={() => setIsDeleteModalOpen(true)}
              onDraftChange={setDraft}
              onUpdate={handleUpdate}
            />
          ) : null}

          <TaskBoard
            activeView={activeView}
            emptyText={emptyTaskText}
            selectedId={selectedId}
            taskViews={taskViews}
            onSelectTodo={selectTodo}
            onViewChange={setActiveView}
          />

          {isDeleteModalOpen && selectedTodo ? (
            <ConfirmModal
              disabled={saving}
              message={`Are you sure you want to delete "${selectedTodo.title}"?`}
              title="Delete task?"
              onCancel={() => setIsDeleteModalOpen(false)}
              onConfirm={handleDelete}
            />
          ) : null}

          {tagToDelete ? (
            <ConfirmModal
              disabled={saving}
              message={`Are you sure you want to delete "${tagToDelete.name}"? Tasks using this tag will keep the task but lose the tag.`}
              title="Delete tag?"
              onCancel={() => setTagToDelete(null)}
              onConfirm={handleDeleteTag}
            />
          ) : null}
        </section>
      </section>
    </main>
  );
}
