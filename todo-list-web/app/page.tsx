'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';

type Todo = {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
};

type DraftTodo = {
  title: string;
  description: string;
  completed: boolean;
};

const GRAPHQL_URL = 'http://localhost:3000/graphql';

async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const result = await response.json();

  if (!response.ok || result.errors?.length) {
    throw new Error(result.errors?.[0]?.message ?? 'GraphQL request failed');
  }

  return result.data;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [draft, setDraft] = useState<DraftTodo>({
    title: '',
    description: '',
    completed: false,
  });
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const selectedTodo = useMemo(
    () => todos.find((todo) => todo.id === selectedId) ?? null,
    [selectedId, todos],
  );

  async function loadTodos() {
    setLoading(true);
    setError('');

    try {
      const data = await graphqlRequest<{ todos: Todo[] }>(`
        query {
          todos {
            id
            title
            description
            completed
          }
        }
      `);

      setTodos(data.todos);

      const nextTodo =
        data.todos.find((todo) => todo.id === selectedId) ?? data.todos[0];

      if (nextTodo && !isAdding) {
        selectTodo(nextTodo);
      }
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
    setSelectedId(todo.id);
    setDraft({
      title: todo.title,
      description: todo.description ?? '',
      completed: todo.completed,
    });
  }

  function startAdd() {
    setIsAdding(true);
    setSelectedId(null);
    setDraft({ title: '', description: '', completed: false });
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
            }
          }
        `,
        {
          input: {
            title: draft.title,
            description: draft.description.trim() || null,
          },
        },
      );

      setTodos((currentTodos) => [...currentTodos, data.createTodo]);
      selectTodo(data.createTodo);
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
            }
          }
        `,
        {
          id: selectedTodo.id,
          input: {
            title: draft.title,
            description: draft.description.trim() || null,
            completed: draft.completed,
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

      if (remainingTodos[0]) {
        selectTodo(remainingTodos[0]);
      } else {
        startAdd();
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : 'Unable to delete todo',
      );
    } finally {
      setSaving(false);
    }
  }

  const form = (
    <form style={styles.form} onSubmit={isAdding ? handleCreate : (event) => event.preventDefault()}>
      <input
        placeholder="Todo title"
        style={styles.input}
        value={draft.title}
        onChange={(event) =>
          setDraft((currentDraft) => ({
            ...currentDraft,
            title: event.target.value,
          }))
        }
      />

      <textarea
        placeholder="Todo description"
        style={styles.textarea}
        value={draft.description}
        onChange={(event) =>
          setDraft((currentDraft) => ({
            ...currentDraft,
            description: event.target.value,
          }))
        }
      />

      {!isAdding ? (
        <label style={styles.checkboxRow}>
          <input
            checked={draft.completed}
            style={styles.checkbox}
            type="checkbox"
            onChange={(event) =>
              setDraft((currentDraft) => ({
                ...currentDraft,
                completed: event.target.checked,
              }))
            }
          />
          Completed
        </label>
      ) : null}

      <div style={styles.actions}>
        {isAdding ? (
          <button disabled={saving} style={styles.primaryButton} type="submit">
            Create
          </button>
        ) : (
          <button
            disabled={saving || !selectedTodo}
            style={styles.primaryButton}
            type="button"
            onClick={handleUpdate}
          >
            Save
          </button>
        )}

        {!isAdding ? (
          <button
            disabled={saving || !selectedTodo}
            style={styles.deleteButton}
            type="button"
            onClick={handleDelete}
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );

  return (
    <main style={styles.page}>
      <aside style={styles.sidebar}>
        <h1 style={styles.logo}>
          <span style={styles.logoMark}>+</span> fastodo
        </h1>

        <div style={styles.sidebarTitle}>
          <span>My Todos</span>
          <span>{todos.length}</span>
        </div>

        <div style={styles.nav}>
          {loading ? <p style={styles.mutedText}>Loading...</p> : null}

          {!loading && todos.length === 0 ? (
            <p style={styles.mutedText}>No todos yet</p>
          ) : null}

          {todos.map((todo) => {
            const active = todo.id === selectedId;

            return (
              <button
                key={todo.id}
                style={{
                  ...styles.navItem,
                  ...(active ? styles.activeNavItem : null),
                }}
                type="button"
                onClick={() => selectTodo(todo)}
              >
                <span style={styles.truncate}>{todo.title}</span>
                <span style={styles.navStatus}>
                  {todo.completed ? 'done' : 'open'}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <section style={styles.content}>
        <div style={styles.topBar}>
          <div>
            <p style={styles.dateText}>Today</p>
            <h2 style={styles.heading}>Good Afternoon.</h2>
            <p style={styles.subheading}>What is your plan for today?</p>
          </div>

          <button style={styles.primaryButton} type="button" onClick={startAdd}>
            Add Todo
          </button>
        </div>

        {error ? <p style={styles.error}>{error}</p> : null}

        {isAdding ? form : null}
        {!isAdding && selectedTodo ? form : null}

        {!isAdding && !selectedTodo && !loading ? (
          <div style={styles.emptyPanel}>
            <p style={styles.kicker}>Nothing selected</p>
            <p style={styles.mutedText}>Choose a todo from the left or add a new one.</p>
          </div>
        ) : null}
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    gridTemplateColumns: '230px minmax(0, 1fr)',
    background: '#101010',
    color: '#f5f5f5',
    fontFamily: 'Arial, Helvetica, sans-serif',
  },
  sidebar: {
    background: '#1b1b1b',
    borderRight: '1px solid #292929',
    padding: 20,
  },
  logo: {
    margin: 0,
    fontSize: 22,
    fontWeight: 900,
  },
  logoMark: {
    color: '#f4c45f',
  },
  sidebarTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 44,
    color: '#d0d0d0',
    fontSize: 14,
    fontWeight: 800,
  },
  nav: {
    display: 'grid',
    gap: 8,
    marginTop: 16,
  },
  navItem: {
    minHeight: 42,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    gap: 12,
    alignItems: 'center',
    border: 0,
    borderRadius: 6,
    background: 'transparent',
    color: '#cfcfcf',
    cursor: 'pointer',
    fontWeight: 700,
    padding: '0 12px',
    textAlign: 'left',
  },
  activeNavItem: {
    background: '#f4c45f',
    color: '#171717',
  },
  truncate: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  navStatus: {
    fontSize: 11,
    textTransform: 'uppercase',
  },
  content: {
    padding: '38px 48px',
  },
  topBar: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 20,
  },
  dateText: {
    margin: 0,
    color: '#c8c8c8',
    fontWeight: 900,
  },
  heading: {
    margin: '8px 0 0',
    color: '#eeeeee',
    fontSize: 48,
    lineHeight: 1,
  },
  subheading: {
    margin: '4px 0 0',
    color: '#888888',
    fontSize: 30,
    fontWeight: 900,
  },
  form: {
    display: 'grid',
    gap: 14,
    maxWidth: 680,
    marginTop: 34,
  },
  input: {
    height: 48,
    border: 0,
    borderRadius: 6,
    background: '#242424',
    color: '#f5f5f5',
    padding: '0 14px',
    fontSize: 16,
  },
  textarea: {
    minHeight: 160,
    border: 0,
    borderRadius: 6,
    background: '#242424',
    color: '#f5f5f5',
    padding: 14,
    fontSize: 16,
    resize: 'vertical',
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    color: '#d0d0d0',
    fontWeight: 700,
  },
  checkbox: {
    appearance: 'none',
    background: '#101010',
    border: '1px solid #777777',
    borderRadius: 4,
    width: 18,
    height: 18,
    accentColor: '#f4c45f',
  },
  actions: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
  },
  primaryButton: {
    minHeight: 42,
    border: 0,
    borderRadius: 6,
    background: '#f4c45f',
    color: '#171717',
    cursor: 'pointer',
    fontWeight: 900,
    padding: '0 18px',
  },
  deleteButton: {
    minHeight: 42,
    border: 0,
    borderRadius: 6,
    background: '#d95a52',
    color: '#ffffff',
    cursor: 'pointer',
    fontWeight: 900,
    padding: '0 18px',
  },
  error: {
    maxWidth: 680,
    marginTop: 22,
    border: '1px solid rgba(217, 90, 82, 0.45)',
    borderRadius: 6,
    background: 'rgba(217, 90, 82, 0.14)',
    color: '#ffb6b0',
    padding: '12px 14px',
    fontWeight: 800,
  },
  emptyPanel: {
    maxWidth: 680,
    marginTop: 34,
    borderRadius: 8,
    background: '#202020',
    padding: 24,
  },
  kicker: {
    margin: 0,
    color: '#f4c45f',
    fontSize: 12,
    fontWeight: 900,
    textTransform: 'uppercase',
  },
  mutedText: {
    margin: 0,
    color: '#8f8f8f',
    fontSize: 14,
  },
};
