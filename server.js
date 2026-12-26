const express = require('express');
const fs = require('fs');
const os = require('os');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Tasks are saved to a file, which lives on a Docker volume
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'tasks.json');
fs.mkdirSync(DATA_DIR, { recursive: true });

let tasks = fs.existsSync(DATA_FILE)
  ? JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
  : [
      { id: 1, title: 'Run the app locally', done: true },
      { id: 2, title: 'Write a Dockerfile', done: false }
    ];
let nextId = Math.max(0, ...tasks.map(t => t.id)) + 1;

function saveTasks() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

app.get('/api/tasks', (req, res) => res.json(tasks));

app.post('/api/tasks', (req, res) => {
  const title = String(req.body?.title ?? '').trim();
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const task = { id: nextId++, title: title.slice(0, 120), done: false };
  tasks.push(task);
  saveTasks();
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.done = !task.done;
  saveTasks();
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== Number(req.params.id));
  saveTasks();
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