const $ = id => document.getElementById(id);

async function loadTasks() {
  const tasks = await (await fetch('/api/tasks')).json();
  const done = tasks.filter(t => t.done).length;

  $('summary').textContent = tasks.length ? `${done} of ${tasks.length} tasks done` : 'No tasks yet. Add one below.';
  $('bar').style.width = tasks.length ? `${(done / tasks.length) * 100}%` : '0';
  $('list').replaceChildren(...tasks.map(renderTask));
}

function renderTask(task) {
  const li = document.createElement('li');
  li.className = task.done ? 'done' : '';

  const check = button('check', task.done ? '✓' : '', `Toggle ${task.title}`, 'PATCH', task.id);
  const text = document.createElement('span');
  text.textContent = task.title;
  const remove = button('delete', '×', `Delete ${task.title}`, 'DELETE', task.id);

  li.append(check, text, remove);
  return li;
}

function button(className, label, description, method, id) {
  const el = document.createElement('button');
  el.className = className;
  el.textContent = label;
  el.setAttribute('aria-label', description);
  el.onclick = async () => {
    await fetch(`/api/tasks/${id}`, { method });
    loadTasks();
  };
  return el;
}

$('form').addEventListener('submit', async event => {
  event.preventDefault();
  await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: $('title').value })
  });
  $('title').value = '';
  loadTasks();
});

async function loadInfo() {
  const info = await (await fetch('/api/info')).json();
  $('host').textContent = info.hostname;
  $('node').textContent = info.node;
  $('uptime').textContent = `${info.uptime}s`;
}

loadTasks();
loadInfo();
setInterval(loadInfo, 5000);
