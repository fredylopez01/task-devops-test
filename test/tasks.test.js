const request = require("supertest");

const app = require("../src/app");

describe("API de Gestión de Tareas", () => {
  test("GET / debe devolver información de la API", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("API de Gestión de Tareas");
  });

  test("GET /api/tasks debe devolver una lista de tareas", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("GET /api/tasks/:id debe devolver una tarea", async () => {
    const response = await request(app).get("/api/tasks/1");

    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(1);
  });

  test("GET /api/tasks/:id debe devolver 404 si no existe", async () => {
    const response = await request(app).get("/api/tasks/999");

    expect(response.statusCode).toBe(404);
  });

  test("POST /api/tasks debe crear una tarea", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "Aprender Azure Pipelines",
    });

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe("Aprender Azure Pipelines");
    expect(response.body.completed).toBe(false);
  });

  test("POST /api/tasks debe rechazar un título vacío", async () => {
    const response = await request(app).post("/api/tasks").send({
      title: "",
    });

    expect(response.statusCode).toBe(400);
  });

  test("PUT /api/tasks/:id debe actualizar una tarea", async () => {
    const response = await request(app).put("/api/tasks/1").send({
      completed: true,
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.completed).toBe(true);
  });

  test("DELETE /api/tasks/:id debe eliminar una tarea", async () => {
    const response = await request(app).delete("/api/tasks/2");

    expect(response.statusCode).toBe(204);
  });
});
