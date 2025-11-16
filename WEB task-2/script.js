document.addEventListener("DOMContentLoaded", function () {
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks();

    addBtn.onclick = addTask;
    taskInput.onkeypress = e => (e.key === "Enter" ? addTask() : null);

    function addTask() {
        const val = taskInput.value.trim();
        if (val) {
            tasks.push({ text: val, completed: false });
            updateTasks();
        }
        taskInput.value = "";
    }

    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.innerHTML =
                `<span class="${task.completed ? 'completed' : ''}">${task.text}</span>
                <button class="btn-action complete">${task.completed ? 'Undo' : 'Complete'}</button>
                <button class="btn-action delete">Delete</button>`;
            li.querySelector(".complete").onclick = () => {
                tasks[index].completed = !tasks[index].completed;
                updateTasks();
            };
            li.querySelector(".delete").onclick = () => {
                tasks.splice(index, 1);
                updateTasks();
            };
            taskList.appendChild(li);
        });
    }

    function updateTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
    }
});
