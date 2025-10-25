const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const scheduleList = document.getElementById('scheduleList');

let tasks = [];

addTaskBtn.addEventListener('click', () => {
  const subject = document.getElementById('subject').value.trim();
  const duration = document.getElementById('duration').value.trim();

  if(subject === "" || duration === "") {
    alert("Please enter subject and duration!");
    return;
  }

  const task = {
    subject,
    duration: parseInt(duration),
    completed: false
  };

  tasks.push(task);
  document.getElementById('subject').value = '';
  document.getElementById('duration').value = '';

  renderTasks();
  renderSchedule();
});

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${task.subject} - ${task.duration} mins</span>
      <button onclick="toggleComplete(${index})">${task.completed ? 'Undo' : 'Done'}</button>
    `;
    taskList.appendChild(li);
  });
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
  renderSchedule();
}

function renderSchedule() {
  scheduleList.innerHTML = '';
  let currentTime = 9 * 60; // Start at 9:00 AM in minutes

  tasks.forEach(task => {
    if(!task.completed) {
      const startHour = Math.floor(currentTime / 60);
      const startMin = currentTime % 60;
      const endTime = currentTime + task.duration;
      const endHour = Math.floor(endTime / 60);
      const endMin = endTime % 60;

      const li = document.createElement('li');
      li.textContent = `${task.subject}: ${formatTime(startHour, startMin)} - ${formatTime(endHour, endMin)}`;
      scheduleList.appendChild(li);

      currentTime = endTime;
    }
  });
}

function formatTime(hour, min) {
  const h = hour < 10 ? '0'+hour : hour;
  const m = min < 10 ? '0'+min : min;
  return `${h}:${m}`;
}
