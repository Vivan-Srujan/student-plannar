import { Check, Pencil, Trash2 } from 'lucide-react';
import { Priority, StudyTask } from '../types/study';
import { formatDueDate, getDueTiming } from '../utils/storage';

interface TaskItemProps {
  task: StudyTask;
  onToggleComplete: (id: string) => void;
  onEdit: (task: StudyTask) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_STYLES: Record<Priority, { label: string; colorClass: string }> = {
  [Priority.High]: {
    label: 'High priority',
    colorClass: 'text-red-600 font-medium',
  },
  [Priority.Medium]: {
    label: 'Medium priority',
    colorClass: 'text-amber-600 font-medium',
  },
  [Priority.Low]: {
    label: 'Low priority',
    colorClass: 'text-blue-600 font-medium',
  },
};

export function TaskItem({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const timing = getDueTiming(task.dueDate);
  const priorityInfo = PRIORITY_STYLES[task.priority];

  return (
    <li
      className={`group flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 transition-colors last:border-b-0 ${
        task.completed ? 'bg-slate-50/70' : 'bg-white hover:bg-blue-50/30'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-pressed={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
            task.completed
              ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
              : 'border-slate-300 bg-white text-transparent hover:border-blue-500'
          }`}
        >
          <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={`text-base font-medium leading-snug break-words ${
              task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
            }`}
          >
            {task.title}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-medium text-slate-700">{task.subject}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span
              className={`tabular-nums ${
                !task.completed && timing === 'overdue'
                  ? 'font-medium text-red-600'
                  : !task.completed && timing === 'today'
                  ? 'font-medium text-blue-700'
                  : ''
              }`}
            >
              Due {formatDueDate(task.dueDate)}
              {!task.completed && timing === 'overdue' ? ' (Overdue)' : ''}
              {!task.completed && timing === 'today' ? ' (Today)' : ''}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className={task.completed ? 'text-slate-400' : priorityInfo.colorClass}>
              {priorityInfo.label}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className={task.completed ? 'font-medium text-emerald-700' : 'text-slate-500'}>
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
