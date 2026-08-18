let tasks = [
  {
    id: 1,
    title: "Preparar presentación de Azure DevOps",
    completed: false,
  },
  {
    id: 2,
    title: "Crear repositorio Git",
    completed: true,
  },
];

let nextId = 3;

function getAllTasks() {
  return tasks;
}

function getTaskById(id) {
  return tasks.find((task) => task.id === Number(id));
}

function createTask(title, priority = "medium") {
  const task = {
    id: nextId++,
    title,
    completed: false,
    priority,
  };

  tasks.push(task);

  return task;
}

function updateTask(id, data) {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  if (data.title !== undefined) {
    task.title = data.title;
  }

  if (data.completed !== undefined) {
    task.completed = data.completed;
  }

  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === Number(id));

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);

  return true;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
