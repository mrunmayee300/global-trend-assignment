const API = "http://localhost:5000/api/tasks";

const form = document.getElementById("taskForm");
const list = document.getElementById("taskList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const task = {
    title: title.value,
    description: description.value,
    status: status.value
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });

  form.reset();
  loadTasks();
});

async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  list.innerHTML = "";

  tasks.forEach(t => {
    const div = document.createElement("div");
    div.className = "task";

    div.innerHTML = `
      <h3>${t.title}</h3>
      <p>${t.description || ""}</p>
      <span class="badge ${t.status}">${t.status}</span>
      <br><br>
      <button onclick="markComplete('${t._id}')">Complete</button>
      <button onclick="deleteTask('${t._id}')">Delete</button>
    `;

    list.appendChild(div);
  });
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

async function markComplete(id) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "completed" })
  });
  loadTasks();
}

loadTasks();
