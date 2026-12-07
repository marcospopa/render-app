// Único punto de contacto con el backend. Cuando añadas auth, headers, etc., se hace aquí.
const BASE = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Error ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  health: () => request("/health"),
  listItems: () => request("/api/items"),
  createItem: (title) => request("/api/items", { method: "POST", body: JSON.stringify({ title }) }),
  updateItem: (id, patch) => request(`/api/items/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
  deleteItem: (id) => request(`/api/items/${id}`, { method: "DELETE" }),
};
