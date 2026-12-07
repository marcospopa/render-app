import { useEffect, useState } from "react";
import { api } from "./api.js";

export default function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("connecting"); // connecting | ok | error
  const [error, setError] = useState("");

  // En el plan free la API duerme: la primera llamada puede tardar ~1 min.
  useEffect(() => {
    api.health().then(() => setStatus("ok")).catch(() => setStatus("error"));
    api.listItems().then(setItems).catch((e) => setError(e.message));
  }, []);

  const run = async (fn) => {
    setError("");
    try { await fn(); } catch (e) { setError(e.message); }
  };

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    run(async () => {
      const item = await api.createItem(title);
      setItems((prev) => [...prev, item]);
      setTitle("");
    });
  };

  const toggle = (item) =>
    run(async () => {
      const updated = await api.updateItem(item.id, { done: !item.done });
      setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)));
    });

  const remove = (id) =>
    run(async () => {
      await api.deleteItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
    });

  const label = { connecting: "Conectando con la API…", ok: "API conectada", error: "API no disponible" }[status];

  return (
    <main>
      <header>
        <h1>Mis tareas</h1>
        <p className={`status ${status}`}>{label}</p>
      </header>

      <form onSubmit={add}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Escribe una tarea"
          aria-label="Nueva tarea"
        />
        <button type="submit">Añadir tarea</button>
      </form>

      {error && <p role="alert" className="error">{error}</p>}

      {items.length === 0 ? (
        <p className="empty">No hay tareas. Añade la primera arriba.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id} className={item.done ? "done" : ""}>
              <label>
                <input type="checkbox" checked={item.done} onChange={() => toggle(item)} />
                <span>{item.title}</span>
              </label>
              <button className="ghost" onClick={() => remove(item.id)} aria-label={`Borrar ${item.title}`}>
                Borrar
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
