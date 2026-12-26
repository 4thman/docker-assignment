const express = require('express');
const os = require('os');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Tasks live in memory, so they reset when the app restarts
let nextId = 3;
let tasks = [
  { id: 1, title: 'Run the app locally', done: true },
  { id: 2, title: 'Write a Dockerfile', done: false }
];

app.get('/api/tasks', (req, res) => res.json(tasks));

app.post('/api/tasks', (req, res) => {
  const title = String(req.body?.title ?? '').trim();
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const task = { id: nextId++, title: title.slice(0, 120), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.done = !task.done;
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== Number(req.params.id));
  res.status(204).end();
});

app.get('/api/info', (req, res) => {
  res.json({ hostname: os.hostname(), node: process.version, uptime: Math.floor(process.uptime()) });
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const server = app.listen(PORT, '0.0.0.0', () => console.log(`TaskDock running on port ${PORT}`));

// Shut down cleanly on "docker stop" or Ctrl+C
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
