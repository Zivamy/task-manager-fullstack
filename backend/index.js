console.log("Starting server...");

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];


app.get('/', (req, res) => {
  res.send("Task Manager API is running successfully!");
});


app.get('/tasks', (req, res) => {
  res.json(tasks);
});


app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: Date.now().toString(),
    title,
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


app.patch('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.completed = !task.completed;
  res.json(task);
});


app.delete('/tasks/:id', (req, res) => {
  console.log("DELETE HIT:", req.params.id);

  tasks = tasks.filter(t => String(t.id) !== String(req.params.id));
  res.json({ message: "Task deleted" });
});


app.listen(3001, '127.0.0.1', () => {
  console.log("Server running on http://127.0.0.1:3001");
});