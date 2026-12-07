import { useEffect, useState } from 'react';

export function useLocalStorage(itemName) {
  const [state, setState] = useState({ item: [], loading: true, error: false });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(itemName);
      const saved = raw === null ? [] : JSON.parse(raw);
      if (!Array.isArray(saved) || saved.some((task) => typeof task?.text !== 'string')) {
        throw new Error('Invalid task list');
      }
      const item = saved.map((task, index) => ({
        id: task.id ?? `legacy-${index}`,
        text: task.text,
        completed: Boolean(task.completed),
      }));
      setState({ item, loading: false, error: false });
    } catch {
      setState({ item: [], loading: false, error: true });
    }
  }, [itemName]);

  function saveItem(item) {
    try {
      localStorage.setItem(itemName, JSON.stringify(item));
      setState({ item, loading: false, error: false });
      return true;
    } catch {
      setState((previous) => ({ ...previous, error: true }));
      return false;
    }
  }

  return { ...state, saveItem };
}
