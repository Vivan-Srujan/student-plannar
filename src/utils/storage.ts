import { Priority, StudyTask, TaskFormErrors, TaskFormValues } from '../types/study';

const STORAGE_KEY = 'my_study_planner_tasks_v1';

export function getLocalIsoDate(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getStarterTasks(): StudyTask[] {
  return [
    {
      id: 'starter-1',
      title: 'Complete Calculus III Problem Set 4',
      subject: 'Mathematics',
      dueDate: getLocalIsoDate(1),
      priority: Priority.High,
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'starter-2',
      title: 'Review Lecture Slides on Cellular Respiration',
      subject: 'Biology',
      dueDate: getLocalIsoDate(3),
      priority: Priority.Medium,
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'starter-3',
      title: 'Outline Modern European History Essay',
      subject: 'History',
      dueDate: getLocalIsoDate(0),
      priority: Priority.Low,
      completed: true,
      createdAt: new Date().toISOString(),
    },
  ];
}

export function loadTasks(): StudyTask[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const initial = getStarterTasks();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is StudyTask => {
      if (typeof item !== 'object' || item === null) return false;
      const candidate = item as Record<string, unknown>;
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.title === 'string' &&
        typeof candidate.subject === 'string' &&
        typeof candidate.dueDate === 'string' &&
        (candidate.priority === Priority.High ||
          candidate.priority === Priority.Medium ||
          candidate.priority === Priority.Low) &&
        typeof candidate.completed === 'boolean'
      );
    });
  } catch {
    return [];
  }
}

export function saveTasks(tasks: StudyTask[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (!values.title.trim()) {
    errors.title = 'Please enter a study task title.';
  } else if (values.title.trim().length > 140) {
    errors.title = 'Task title must be 140 characters or fewer.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject or course name.';
  } else if (values.subject.trim().length > 60) {
    errors.subject = 'Subject must be 60 characters or fewer.';
  }

  if (!values.dueDate) {
    errors.dueDate = 'Please select a due date.';
  }

  return errors;
}

export function formatDueDate(isoDate: string): string {
  if (!isoDate) return 'No due date';
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!year || !month || !day) return isoDate;

  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export type DueTiming = 'overdue' | 'today' | 'upcoming';

export function getDueTiming(isoDate: string): DueTiming {
  const todayIso = getLocalIsoDate(0);
  if (isoDate < todayIso) return 'overdue';
  if (isoDate === todayIso) return 'today';
  return 'upcoming';
}

export function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
