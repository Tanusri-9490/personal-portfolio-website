document.addEventListener("DOMContentLoaded", () => {
  const TASKS_KEY = "task4_tasks_v1";
  let tasks = JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");
  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  const filterBtns = document.querySelectorAll(".filter");
  const clearCompleted = document.getElementById("clearCompleted");
  const exportTasks = document.getElementById("exportTasks");

  function save() {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }

  function render(filter = "all") {
    taskList.innerHTML = "";
    const filtered = tasks.filter(t => {
      if (filter === "active") return !t.done;
      if (filter === "completed") return t.done;
      return true;
    });

    if (filtered.length === 0) {
      taskList.innerHTML = `<li class="task-item">No tasks</li>`;
      return;
    }

    filtered.forEach(task => {
      const li = document.createElement("li");
      li.className = "task-item";
      li.dataset.id = task.id;

      const left = document.createElement("div");
      left.className = "task-left";

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = task.done;
      cb.addEventListener("change", () => {
        task.done = cb.checked;
        save();
        render(currentFilter);
      });

      const title = document.createElement("div");
      title.className = "task-title";
      if (task.done) title.classList.add("completed");
      title.textContent = task.text;

      left.appendChild(cb);
      left.appendChild(title);

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => startEdit(task.id));

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        tasks = tasks.filter(t => t.id !== task.id);
        save();
        render(currentFilter);
      });

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      li.appendChild(left);
      li.appendChild(actions);
      taskList.appendChild(li);
    });
  }

  function startEdit(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt("Edit task:", task.text);
    if (newText !== null) {
      task.text = newText.trim();
      save();
      render(currentFilter);
    }
  }

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;
    const newTask = { id: Date.now().toString(), text, done: false };
    tasks.unshift(newTask);
    taskInput.value = "";
    save();
    render(currentFilter);
  });

  let currentFilter = "all";
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      render(currentFilter);
    });
  });

  clearCompleted.addEventListener("click", () => {
    tasks = tasks.filter(t => !t.done);
    save();
    render(currentFilter);
  });

  exportTasks.addEventListener("click", () => {
    const data = JSON.stringify(tasks, null, 2);
    const blob = new Blob([data], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tasks.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  // initial render
  render(currentFilter);
});
