export enum Priority {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export enum TaskFilter {
  All = 'All',
  Pending = 'Pending',
  Completed = 'Completed',
}

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface TaskFormValues {
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
}

export interface TaskFormErrors {
  title?: string;
  subject?: string;
  dueDate?: string;
}
