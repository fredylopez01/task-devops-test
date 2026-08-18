const express = require("express");

const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("./taskStore");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API de Gestión de Tareas",
    version: "1.1.0",
    status: "running",
  });
});

app.get("/api/tasks", (req, res) => {
  res.json(getAllTasks());
});

app.get("/api/tasks/:id", (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      error: "Tarea no encontrada",
    });
  }

  res.json(task);
});

app.post("/api/tasks", (req, res) => {
  const { title, priority } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      error: "El título es obligatorio",
    });
  }

  const task = createTask(title.trim(), priority);

  res.status(201).json(task);
});

app.put("/api/tasks/:id", (req, res) => {
  const task = updateTask(req.params.id, req.body);

  if (!task) {
    return res.status(404).json({
      error: "Tarea no encontrada",
    });
  }

  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      error: "Tarea no encontrada",
    });
  }

  res.status(204).send();
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
}

module.exports = app;
