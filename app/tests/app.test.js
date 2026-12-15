
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const pool = require("../src/database/pool");

const app = require("../src/app");

describe("Application endpoints", () => {
  it("GET / should return API message", async () => {
    const response = await request(app).get("/");

    assert.equal(response.status, 200);
    assert.equal(response.body.message, "DevOps Task Manager API");
  });

  it("GET /health should return healthy status", async () => {
    const response = await request(app).get("/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "healthy");
    assert.equal(response.body.database, "connected");
  });
});

describe("Tasks API", () => {
  it("should complete the task CRUD lifecycle", async () => {
    let taskId;

    try {
      // CREATE
      const createResponse = await request(app)
        .post("/tasks")
        .send({
          title: "Automated test task",
          description: "Testing the CRUD lifecycle",
        });

      assert.equal(createResponse.status, 201);
      assert.equal(createResponse.body.title, "Automated test task");
      assert.equal(createResponse.body.completed, false);

      taskId = createResponse.body.id;

      // READ
      const listResponse = await request(app).get("/tasks");

      assert.equal(listResponse.status, 200);
      assert.ok(
        listResponse.body.some((task) => task.id === taskId)
      );

      // UPDATE
      const updateResponse = await request(app)
        .patch(`/tasks/${taskId}`)
        .send({ completed: true });

      assert.equal(updateResponse.status, 200);
      assert.equal(updateResponse.body.completed, true);

      // DELETE
      const deleteResponse = await request(app)
        .delete(`/tasks/${taskId}`);

      assert.equal(deleteResponse.status, 200);
      assert.equal(deleteResponse.body.task.id, taskId);

      // VERIFY DELETION
      const verifyResponse = await request(app)
        .delete(`/tasks/${taskId}`);

      assert.equal(verifyResponse.status, 404);
    } finally {
      // Clean up if the test fails before deletion
      if (taskId) {
        await pool.query(
          "DELETE FROM tasks WHERE id = $1",
          [taskId]
        );
      }
    }
  });

  it("POST /tasks should reject an empty title", async () => {
    const response = await request(app)
      .post("/tasks")
      .send({ title: "   " });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Title is required");
  });

  it("PATCH /tasks/:id should reject invalid data", async () => {
    const response = await request(app)
      .patch("/tasks/1")
      .send({ completed: "true" });

    assert.equal(response.status, 400);
    assert.equal(
      response.body.error,
      "Completed must be a boolean"
    );
  });

  it("DELETE /tasks/:id should reject an invalid ID", async () => {
    const response = await request(app).delete("/tasks/abc");

    assert.equal(response.status, 400);
    assert.equal(response.body.error, "Invalid task ID");
  });
});
