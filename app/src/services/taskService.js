const pool = require("../database/pool");

async function createTask(title, description) {
  const query = `
    INSERT INTO tasks (title, description)
    VALUES ($1, $2)
    RETURNING *;
  `;

  const values = [title, description];

  const result = await pool.query(query, values);

  return result.rows[0];
}

async function getAllTasks() {
  const query = `
    SELECT *
    FROM tasks
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query);

  return result.rows;
}

async function updateTask(id, completed) {
  const query = `
    UPDATE tasks
    SET completed = $1
    WHERE id = $2
    RETURNING *;
  `;

  const values = [completed, id];

  const result = await pool.query(query, values);

  return result.rows[0];
}

async function deleteTask(id) {
  const query = `
    DELETE FROM tasks
    WHERE id = $1
    RETURNING *;
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0];
}

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
};