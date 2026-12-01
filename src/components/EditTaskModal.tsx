import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Priority, StudyTask, TaskFormErrors, TaskFormValues } from '../types/study';
import { validateTaskForm } from '../utils/storage';

interface EditTaskModalProps {
  task: StudyTask | null;
  onClose: () => void;
  onSave: (id: string, values: TaskFormValues) => void;
}

export function EditTaskModal({ task, onClose, onSave }: EditTaskModalProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.Medium);
  const [errors, setErrors] = useState<TaskFormErrors>({});

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setSubject(task.subject);
      setDueDate(task.dueDate);
      setPriority(task.priority);
      setErrors({});
    }
  }, [task]);

  useEffect(() => {
    if (!task) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onClose]);

  if (!task) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values: TaskFormValues = {
      title,
      subject,
      dueDate,
      priority,
    };

    const validationErrors = validateTaskForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(task.id, {
      title: title.trim(),
      subject: subject.trim(),
      dueDate,
      priority,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3.5">
          <h2
            id="edit-modal-title"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            Edit Study Task
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="edit-task-title"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Task Title
            </label>
            <input
              id="edit-task-title"
              type="text"
              value={title}
              autoFocus
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) {
                  setErrors((prev) => ({ ...prev, title: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.title)}
              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
                errors.title
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
            {errors.title && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="edit-task-subject"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Subject
            </label>
            <input
              id="edit-task-subject"
              type="text"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (errors.subject) {
                  setErrors((prev) => ({ ...prev, subject: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.subject)}
              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
                errors.subject
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
            {errors.subject && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.subject}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="edit-task-due-date"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Due Date
              </label>
              <input
                id="edit-task-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (errors.dueDate) {
                    setErrors((prev) => ({ ...prev, dueDate: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.dueDate)}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm tabular-nums text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
                  errors.dueDate
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.dueDate && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.dueDate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="edit-task-priority"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Priority
              </label>
              <select
                id="edit-task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value={Priority.High}>High Priority</option>
                <option value={Priority.Medium}>Medium Priority</option>
                <option value={Priority.Low}>Low Priority</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
