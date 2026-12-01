import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Priority, TaskFormErrors, TaskFormValues } from '../types/study';
import { getLocalIsoDate, validateTaskForm } from '../utils/storage';

interface TaskFormProps {
  onAddTask: (values: TaskFormValues) => void;
}

const SUBJECT_SUGGESTIONS = [
  'Mathematics',
  'Computer Science',
  'Biology',
  'Physics',
  'Chemistry',
  'History',
  'Literature',
  'Economics',
  'Psychology',
];

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState(() => getLocalIsoDate(1));
  const [priority, setPriority] = useState<Priority>(Priority.Medium);
  const [errors, setErrors] = useState<TaskFormErrors>({});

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

    onAddTask({
      title: title.trim(),
      subject: subject.trim(),
      dueDate,
      priority,
    });

    setTitle('');
    setSubject('');
    setDueDate(getLocalIsoDate(1));
    setPriority(Priority.Medium);
    setErrors({});
  };

  return (
    <section
      aria-labelledby="add-task-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2
          id="add-task-heading"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Add Study Task
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Log an assignment, reading, or exam prep item to your schedule.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Task Title
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) {
                setErrors((prev) => ({ ...prev, title: undefined }));
              }
            }}
            placeholder="e.g., Solve Chapter 4 Practice Problems"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'task-title-error' : undefined}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
              errors.title
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
            }`}
          />
          {errors.title && (
            <p
              id="task-title-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-subject"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Subject
          </label>
          <input
            id="task-subject"
            type="text"
            list="subject-suggestions"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errors.subject) {
                setErrors((prev) => ({ ...prev, subject: undefined }));
              }
            }}
            placeholder="e.g., Computer Science"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'task-subject-error' : undefined}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
              errors.subject
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
            }`}
          />
          <datalist id="subject-suggestions">
            {SUBJECT_SUGGESTIONS.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
          {errors.subject && (
            <p
              id="task-subject-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.subject}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <label
              htmlFor="task-due-date"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Due Date
            </label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(e) => {
                setDueDate(e.target.value);
                if (errors.dueDate) {
                  setErrors((prev) => ({ ...prev, dueDate: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.dueDate)}
              aria-describedby={errors.dueDate ? 'task-date-error' : undefined}
              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm tabular-nums text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
                errors.dueDate
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
            {errors.dueDate && (
              <p
                id="task-date-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.dueDate}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-priority"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Priority
            </label>
            <select
              id="task-priority"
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

        <button
          type="submit"
          className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 active:bg-blue-800 whitespace-nowrap"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Add Task</span>
        </button>
      </form>
    </section>
  );
}
