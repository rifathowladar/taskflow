import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as taskApi from '../api/taskApi';
import * as categoryApi from '../api/categoryApi';
import { extractItem, extractList, getCategoryId, getId } from '../utils/helpers';

export const DataContext = createContext(null);

// Holds tasks and categories for the signed-in user and wraps every CRUD call.
// Each action sends the real request first and only updates local state when it succeeds.
// Failed requests throw, so the calling page can show the error.
export function DataProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError('');
    try {
      const [taskRes, categoryRes] = await Promise.all([taskApi.getTasks(), categoryApi.getCategories()]);
      setTasks(extractList(taskRes, 'tasks'));
      setCategories(extractList(categoryRes, 'categories'));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // ----- Tasks -----
  const createTask = useCallback(
    async (values) => {
      const created = extractItem(await taskApi.createTask(values), 'task');
      if (created && getId(created)) setTasks((list) => [created, ...list]);
      else await load({ silent: true });
    },
    [load]
  );

  const updateTask = useCallback(
    async (id, values) => {
      const updated = extractItem(await taskApi.updateTask(id, values), 'task');
      if (updated && getId(updated)) {
        setTasks((list) => list.map((t) => (String(getId(t)) === String(id) ? updated : t)));
      } else await load({ silent: true });
    },
    [load]
  );

  const deleteTask = useCallback(async (id) => {
    await taskApi.deleteTask(id);
    setTasks((list) => list.filter((t) => String(getId(t)) !== String(id)));
  }, []);

  // ----- Categories -----
  const createCategory = useCallback(
    async (values) => {
      const created = extractItem(await categoryApi.createCategory(values), 'category');
      if (created && getId(created)) setCategories((list) => [created, ...list]);
      else await load({ silent: true });
    },
    [load]
  );

  const updateCategory = useCallback(
    async (id, values) => {
      const updated = extractItem(await categoryApi.updateCategory(id, values), 'category');
      if (updated && getId(updated)) {
        setCategories((list) => list.map((c) => (String(getId(c)) === String(id) ? updated : c)));
      } else await load({ silent: true });
    },
    [load]
  );

  const deleteCategory = useCallback(
    async (id) => {
      await categoryApi.deleteCategory(id);
      setCategories((list) => list.filter((c) => String(getId(c)) !== String(id)));
      // The backend may have changed the tasks that used this category, so reload them.
      await load({ silent: true });
    },
    [load]
  );

  // ----- Derived data -----
  const categoryMap = useMemo(() => new Map(categories.map((c) => [String(getId(c)), c])), [categories]);

  const taskCounts = useMemo(() => {
    const counts = {};
    tasks.forEach((t) => {
      const id = getCategoryId(t);
      if (id) counts[id] = (counts[id] || 0) + 1;
    });
    return counts;
  }, [tasks]);

  // Returns the category object for a task, or null (shown as "Uncategorized").
  const getCategoryFor = useCallback((task) => categoryMap.get(getCategoryId(task)) || null, [categoryMap]);

  const value = useMemo(
    () => ({
      tasks, categories, loading, error, taskCounts, reload: load, getCategoryFor,
      createTask, updateTask, deleteTask, createCategory, updateCategory, deleteCategory,
    }),
    [tasks, categories, loading, error, taskCounts, load, getCategoryFor,
      createTask, updateTask, deleteTask, createCategory, updateCategory, deleteCategory]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
