import { Router } from "express";

// ⚠️ Almacenamiento en memoria: se pierde al reiniciar/dormir el servicio.
// Siguiente paso natural: reemplazar este array por una base de datos (ver README).
let items = [{ id: 1, title: "Primera tarea", done: false }];
let nextId = 2;

const router = Router();

router.get("/", (req, res) => res.json(items));

router.post("/", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  if (!title) return res.status(400).json({ error: "El título es obligatorio" });
  const item = { id: nextId++, title, done: false };
  items.push(item);
  res.status(201).json(item);
});

router.patch("/:id", (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "No existe" });
  if (typeof req.body.done === "boolean") item.done = req.body.done;
  if (typeof req.body.title === "string" && req.body.title.trim()) item.title = req.body.title.trim();
  res.json(item);
});

router.delete("/:id", (req, res) => {
  const before = items.length;
  items = items.filter((i) => i.id !== Number(req.params.id));
  if (items.length === before) return res.status(404).json({ error: "No existe" });
  res.status(204).end();
});

export default router;
