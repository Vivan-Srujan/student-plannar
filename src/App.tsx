/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardList } from 'lucide-react';
import { EditTaskModal } from './components/EditTaskModal';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import { StudyTask, TaskFilter, TaskFormValues } from './types/study';
import { generateTaskId, loadTasks, saveTasks } from './utils/storage';

const FILTER_OPTIONS: TaskFilter[] = [
  TaskFilter.All,
  TaskFilter.Pending,
  TaskFilter.Completed,
];

export default function App() {
  const [tasks, setTasks] = useState<StudyTask[]>(() => loadTasks());
  const [filter, setFilter] = useState<TaskFilter>(TaskFilter.All);
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const totalCount = tasks.length;
  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );
  const pendingCount = totalCount - completedCount;
  const completionPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredTasks = useMemo(() => {
    const visible = tasks.filter((task) => {
      if (filter === TaskFilter.Pending) return !task.completed;
      if (filter === TaskFilter.Completed) return task.completed;
      return true;
    });

    return [...visible].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      if (a.dueDate !== b.dueDate) {
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tasks, filter]);

  const handleAddTask = (values: TaskFormValues) => {
    const newTask: StudyTask = {
      id: generateTaskId(),
      title: values.title,
      subject: values.subject,
      dueDate: values.dueDate,
      priority: values.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    if (filter === TaskFilter.Completed) {
      setFilter(TaskFilter.All);
    }
  };

  const handleToggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleSaveEdit = (id: string, values: TaskFormValues) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: values.title,
              subject: values.subject,
              dueDate: values.dueDate,
              priority: values.priority,
            }
          : task
      )
    );
    setEditingTask(null);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const getFilterCount = (option: TaskFilter): number => {
    if (option === TaskFilter.All) return totalCount;
    if (option === TaskFilter.Pending) return pendingCount;
    return completedCount;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl whitespace-nowrap">
              My Study Planner
            </h1>
          </div>

          <p className="hidden text-sm font-medium text-slate-500 sm:block whitespace-nowrap">
            {todayFormatted}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <section
          aria-label="Study task summary"
          className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:mb-8 sm:p-6"
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            <div>
              <p className="text-xs font-medium text-slate-500">Total Tasks</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-slate-900">
                {totalCount}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">Completed Tasks</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-blue-600">
                {completedCount}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">Pending Tasks</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-slate-900">
                {pendingCount}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Completion</span>
                <span className="tabular-nums text-slate-700">
                  {completionPercent}%
                </span>
              </div>
              <div
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-valuenow={completionPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Study task completion progress"
              >
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-200"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <TaskForm onAddTask={handleAddTask} />
          </div>

          <section
            aria-labelledby="task-list-heading"
            className="rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-8"
          >
            <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <ClipboardList
                  className="h-5 w-5 text-blue-600 shrink-0"
                  aria-hidden="true"
                />
                <h2
                  id="task-list-heading"
                  className="text-lg font-semibold tracking-tight text-slate-900"
                >
                  Study Tasks
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                <div
                  role="tablist"
                  aria-label="Filter study tasks"
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isActive = filter === option;
                    const count = getFilterCount(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setFilter(option)}
                        className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isActive
                            ? 'bg-white text-blue-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          className={`tabular-nums ${
                            isActive ? 'text-blue-600' : 'text-slate-400'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCompleted}
                    className="text-xs font-medium text-slate-500 transition-colors hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-2 py-1.5 whitespace-nowrap shrink-0"
                  >
                    Clear completed
                  </button>
                )}
              </div>
            </div>

            {filteredTasks.length > 0 ? (
              <ul className="divide-y divide-slate-100">
                {filteredTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onEdit={setEditingTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {totalCount === 0
                    ? 'No study tasks yet'
                    : filter === TaskFilter.Pending
                    ? 'No pending tasks'
                    : 'No completed tasks'}
                </h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  {totalCount === 0
                    ? 'Use the Add Study Task form to create your first assignment, reading, or exam reminder.'
                    : filter === TaskFilter.Pending
                    ? 'Great work! Every study task on your list has been completed.'
                    : 'Tasks you check off as finished will appear here.'}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <EditTaskModal
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveEdit}
      />
    </div>
  );
}
