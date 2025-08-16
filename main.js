let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todoList");
let doneList = document.getElementById("doneList");
let todoCount = document.getElementById("todoCount");
let doneCount = document.getElementById("doneCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    todoList.innerHTML = "";
    doneList.innerHTML = "";

    let todoCounter = 0;
    let doneCounter = 0;

    tasks.forEach((task, index) => {
                let taskDiv = document.createElement("div");
                taskDiv.classList.add("task");
                if (task.done) taskDiv.classList.add("done");

                taskDiv.innerHTML = `
      <div class="text">
        <span class="title">${task.title}</span>
        <div class="buttons">
          <button onclick="toggleDone(${index})"><i class="fa-solid fa-circle-check"></i></button>
          <button onclick="editTask(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
          <button onclick="deleteTask(${index})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
      <div class="time">
        Added: ${task.addedAt} 
        ${task.editedAt ? ` Edited: ${task.editedAt}` : ""} 
      </div>
    `;

    if (task.done) {
      doneList.appendChild(taskDiv);
      doneCounter++;
    } else {
      todoList.appendChild(taskDiv);
      todoCounter++;
    }
  });

  todoCount.textContent = todoCounter;
  doneCount.textContent = doneCounter;
}

function addTask() {
  if (taskInput.value.trim() === "") return;

  let now = new Date().toLocaleString();
  tasks.push({
    title: taskInput.value,
    done: false,
    addedAt: now,
    editedAt: null
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  let newTitle = prompt("Edit task:", tasks[index].title);
  if (newTitle && newTitle.trim() !== "") {
    tasks[index].title = newTitle;
    tasks[index].editedAt = new Date().toLocaleString();
    saveTasks();
    renderTasks();
  }
}

addBtn.addEventListener("click", addTask);

renderTasks();