import { useContext, useState } from 'react';
import { TodoContext } from '../TodoContext';

export function AppUI() {
  const { error, loading, searchValue, setSearchValue, searchedTodos, totalTodos,
    completedTodos, addTodo, toggleTodo, deleteTodo } = useContext(TodoContext);
  const [draft, setDraft] = useState('');

  function createTask(event) {
    event.preventDefault();
    const text = draft.trim();
    if (text && addTodo(text)) {
      setDraft('');
      setSearchValue('');
    }
  }

  return (
    <main className="workspace">
      <header className="overview">
        <div>
          <h1>Mis pendientes</h1>
          <p>{totalTodos === 0 ? 'Organiza tu día con una primera tarea.' : `${completedTodos} de ${totalTodos} completadas`}</p>
        </div>
        <div className="progress">
          <strong>{totalTodos ? Math.round(completedTodos / totalTodos * 100) : 0}%</strong>
          <progress aria-label="Tareas completadas" max={totalTodos || 1} value={completedTodos} />
        </div>
      </header>

      <section className="tasks" aria-labelledby="tasks-title">
        <div className="tasks-heading">
          <h2 id="tasks-title">Tareas</h2>
          <input type="search" aria-label="Buscar tareas" placeholder="Buscar tareas"
            value={searchValue} onChange={(event) => setSearchValue(event.target.value)} />
        </div>

        <form className="new-task" onSubmit={createTask}>
          <label className="sr-only" htmlFor="new-task">Nueva tarea</label>
          <input id="new-task" value={draft} maxLength={240} placeholder="Escribe un pendiente"
            onChange={(event) => setDraft(event.target.value)} required />
          <button type="submit" disabled={loading || !draft.trim()}>Añadir tarea</button>
        </form>

        {loading && <p role="status">Cargando tus tareas…</p>}
        {error && <p className="error" role="alert">El navegador no pudo acceder a tus tareas guardadas.</p>}
        {!loading && !error && !searchedTodos.length && (
          <p className="empty" role="status">
            {searchValue.trim() ? 'No hay tareas que coincidan con tu búsqueda.' : 'Tu lista está vacía.'}
          </p>
        )}
        {searchedTodos.length > 0 && (
          <ul className="task-list">
            {searchedTodos.map(({ id, text, completed }) => (
              <li className="task" key={id}>
                <label>
                  <input type="checkbox" checked={completed} onChange={() => toggleTodo(id)} />
                  <span>{text}</span>
                </label>
                <button type="button" aria-label={`Eliminar tarea: ${text}`} onClick={() => deleteTodo(id)}>Eliminar</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
