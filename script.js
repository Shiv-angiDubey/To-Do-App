const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach(task => addTask(task.text, task.completed));
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('li').forEach(li => {
    tasks.push({
      text: li.querySelector('span').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask(taskText, completed = false) {
  if (!taskText.trim()) return;

  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = taskText;

  const delBtn = document.createElement('button');
  delBtn.textContent = 'X';
  delBtn.classList.add('delete-btn');

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  if (completed) li.classList.add('completed');

  span.addEventListener('click', () => {
    li.classList.toggle('completed');
    saveTasks();
  });

  delBtn.addEventListener('click', () => {
    li.remove();
    saveTasks();
  });

  saveTasks();
  taskInput.value = '';
}

addBtn.addEventListener('click', () => addTask(taskInput.value));

taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask(taskInput.value);
});

loadTasks();
