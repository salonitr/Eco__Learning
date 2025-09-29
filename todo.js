let tasks = [];

function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${task}</span>
      <div>
        <button class="edit" onclick="editTask(${index})">✏️ Edit</button>
        <button onclick="deleteTask(${index})">🗑 Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById('taskInput');
  const value = input.value.trim();
  if (value) {
    tasks.push(value);
    input.value = '';
    renderTasks();
  } else {
    alert("Please enter a task.");
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index) {
  const newTask = prompt("Update your task:", tasks[index]);
  if (newTask !== null && newTask.trim() !== '') {
    tasks[index] = newTask.trim();
    renderTasks();
  }
}