export type Tag = {
  id: number;
  name: string;
  createdAt: string;
};

export type Todo = {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  urgent: boolean;
  completedAt: string | null;
  createdAt: string;
  tag: Tag | null;
  tagId: number | null;
};

export type DraftTodo = {
  title: string;
  description: string;
  completed: boolean;
  urgent: boolean;
  tagId: number | null;
};

export type TaskView = 'all' | 'progress' | 'complete' | 'urgent';

export type TaskViewItem = {
  id: TaskView;
  title: string;
  todos: Todo[];
};
