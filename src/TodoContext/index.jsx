import { createContext, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const TodoContext = createContext();

export function TodoProvider({ children }) {
  const { item: todos, saveItem, loading, error } = useLocalStorage('todos_v1');
  const [searchValue, setSearchValue] = useState('');
  const query = searchValue.trim().toLocaleLowerCase('es');
  const searchedTodos = todos.filter((todo) => todo.text.toLocaleLowerCase('es').includes(query));
  const completedTodos = todos.filter((todo) => todo.completed).length;

  function addTodo(text) {
    return saveItem([...todos, { id: crypto.randomUUID(), text, completed: false }]);
  }

  function toggleTodo(id) {
    saveItem(todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  function deleteTodo(id) {
    saveItem(todos.filter((todo) => todo.id !== id));
  }

  return (
    <TodoContext.Provider value={{ error, loading, searchValue, setSearchValue, searchedTodos,
      totalTodos: todos.length, completedTodos, addTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
}
