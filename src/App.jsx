import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { getTodos } from './api/todos';
import AddTaskDialog from './components/AddTaskDialog';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TasksPage from './pages/TasksPage';
import TaskDetails from './pages/TaskDetails';
import NotFound from './pages/NotFound';

const STORAGE_KEY = 'krok-tasks-v1';
const emptyStorage = { local: [], changes: {}, deleted: [] };

function readStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      local: Array.isArray(saved?.local) ? saved.local : [],
      changes:
        saved?.changes && typeof saved.changes === 'object'
          ? saved.changes
          : {},
      deleted: Array.isArray(saved?.deleted) ? saved.deleted : [],
    };
  } catch {
    return emptyStorage;
  }
}

export default function App() {
  const [saved, setSaved] = useState(readStorage);
  const [request, setRequest] = useState({ status: 'loading', todos: [] });
  const [attempt, setAttempt] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // The app can still work in memory if storage is unavailable.
    }
  }, [saved]);

  useEffect(() => {
    const controller = new AbortController();
    getTodos(controller.signal)
      .then((todos) => setRequest({ status: 'success', todos }))
      .catch((error) => {
        if (error.name !== 'AbortError')
          setRequest({ status: 'error', todos: [] });
      });
    return () => controller.abort();
  }, [attempt]);

  const remoteTasks = request.todos
    .filter((task) => !saved.deleted.includes(task.id))
    .map((task) => ({
      ...task,
      completed: saved.changes[task.id] ?? task.completed,
    }));
  const tasks = [...saved.local, ...remoteTasks];

  function retry() {
    setRequest({ status: 'loading', todos: [] });
    setAttempt((value) => value + 1);
  }

  function addTask(todo) {
    const task = { id: `local-${crypto.randomUUID()}`, todo, completed: false };
    setSaved((previous) => ({ ...previous, local: [task, ...previous.local] }));
  }

  function toggleTask(id, completed) {
    setSaved((previous) => {
      if (String(id).startsWith('local-')) {
        return {
          ...previous,
          local: previous.local.map((task) =>
            task.id === id ? { ...task, completed } : task,
          ),
        };
      }
      return { ...previous, changes: { ...previous.changes, [id]: completed } };
    });
  }

  function deleteTask(id) {
    setSaved((previous) => {
      if (String(id).startsWith('local-')) {
        return {
          ...previous,
          local: previous.local.filter((task) => task.id !== id),
        };
      }
      return { ...previous, deleted: [...previous.deleted, Number(id)] };
    });
  }

  const pageProps = {
    tasks,
    status: request.status,
    onRetry: retry,
    onToggle: toggleTask,
    onAdd: () => setDialogOpen(true),
  };

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard {...pageProps} />} />
          <Route path="tasks" element={<TasksPage {...pageProps} />} />
          <Route
            path="tasks/:id"
            element={
              <TaskDetails
                localTasks={saved.local}
                changes={saved.changes}
                deleted={saved.deleted}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      {dialogOpen && (
        <AddTaskDialog onClose={() => setDialogOpen(false)} onAdd={addTask} />
      )}
    </>
  );
}
