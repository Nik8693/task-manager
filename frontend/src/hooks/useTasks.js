import { useCallback, useEffect, useState } from 'react';
import { taskService } from '../services/taskService';
import { extractErrorMessage } from '../services/api';

const DEFAULT_FILTERS = {
  status: '',
  priority: '',
  search: '',
  page: 1,
  per_page: 8,
};

export function useTasks(initialFilters = {}) {
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, ...initialFilters });
  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0, per_page: 8 });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await taskService.getTasks(filters);
      setTasks(response.data || []);
      setMeta(response.meta || { current_page: 1, last_page: 1, total: 0, per_page: filters.per_page });
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load tasks.'));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const data = await taskService.getStats();
      setStats(data);
    } catch {
      // Non-blocking: stats failure should not hide task list
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const refresh = useCallback(async () => {
    await Promise.all([fetchTasks(), fetchStats()]);
  }, [fetchTasks, fetchStats]);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === 'page' ? value : 1,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, ...initialFilters });
  }, [initialFilters]);

  const createTask = async (payload) => {
    const res = await taskService.createTask(payload);
    await refresh();
    return res;
  };

  const updateTask = async (id, payload) => {
    const res = await taskService.updateTask(id, payload);
    await refresh();
    return res;
  };

  const deleteTask = async (id) => {
    const res = await taskService.deleteTask(id);
    await refresh();
    return res;
  };

  return {
    tasks,
    meta,
    stats,
    filters,
    loading,
    error,
    updateFilter,
    resetFilters,
    refresh,
    createTask,
    updateTask,
    deleteTask,
  };
}
