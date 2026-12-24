
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

let currentTasks = [];
let currentFilter = "all";

// LOAD TASKS FROM DATABASE
async function loadTasks() {
    try {
        const response = await fetch("/tasks");

        if (!response.ok) {
            throw new Error("Could not load tasks");
        }

        currentTasks = await response.json();

        updateNavCounts(currentTasks);
        renderTasks(currentTasks);

        await loadStats();

    } catch (error) {
        console.error("Loading error:", error);
        taskList.textContent = "Unable to load tasks. Please refresh.";
    }
}

// UPDATE SIDEBAR COUNTERS
function updateNavCounts(tasks) {
    const total = tasks.length;

    const completed = tasks.filter(
        task => Boolean(task.completed)
    ).length;

    const pending = total - completed;

    document.getElementById("all-nav-count").textContent = total;
    document.getElementById("pending-nav-count").textContent = pending;
    document.getElementById("completed-nav-count").textContent = completed;
}

// SIDEBAR NAVIGATION
document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        // Update active navigation button
        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");
        });

        this.classList.add("active");

        // Display selected tasks
        renderTasks(currentTasks);
    });
});

// DISPLAY TASKS
function renderTasks(tasks) {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(
            task => !Boolean(task.completed)
        );
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(
            task => Boolean(task.completed)
        );
    }

    if (filteredTasks.length === 0) {
        let message = "Add your first task and start making progress.";

        if (currentFilter === "pending") {
            message = "You have no pending tasks.";
        }

        if (currentFilter === "completed") {
            message = "You have no completed tasks yet.";
        }

        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-illustration">✎</div>
                <h3>No tasks found</h3>
                <p>${message}</p>
            </div>
        `;
        return;
    }

    filteredTasks.forEach(function(task) {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // CHECKBOX
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = Boolean(task.completed);

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        // TASK TEXT
        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.title;

        // EDIT BUTTON
        const editButton = document.createElement("button");
        editButton.className = "edit-task";
        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            editTask(task.id, task.title);
        });

        // DELETE BUTTON
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-task";
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskText);
        taskItem.appendChild(editButton);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    });
}

// ADD NEW TASK
taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (!taskText) return;

    try {
        const response = await fetch("/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: taskText
            })
        });

        if (!response.ok) {
            throw new Error("Could not add task");
        }

        taskInput.value = "";
        taskInput.focus();

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to add task.");
    }
});

// EDIT TASK
async function editTask(taskId, oldTitle) {
    const newTitle = prompt("Edit your task:", oldTitle);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert("Task title cannot be empty.");
        return;
    }

    try {
        const response = await fetch(`/tasks/${taskId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newTitle.trim()
            })
        });

        if (!response.ok) {
            throw new Error("Could not edit task");
        }

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to edit task.");
    }
}

// DELETE TASK
async function deleteTask(taskId) {
    try {
        const response = await fetch(`/tasks/${taskId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete task");
        }

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to delete task.");
    }
}

// TOGGLE TASK COMPLETION
async function toggleTask(taskId) {
    try {
        const response = await fetch(`/tasks/${taskId}/toggle`, {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Could not update task");
        }

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to update task.");
    }
}

// LOAD DASHBOARD STATISTICS
async function loadStats() {
    try {
        const response = await fetch("/stats");

        if (!response.ok) {
            throw new Error("Could not load statistics");
        }

        const stats = await response.json();

        document.getElementById("total-count").textContent = stats.total;
        document.getElementById("pending-count").textContent = stats.pending;
        document.getElementById("completed-count").textContent = stats.completed;

    } catch (error) {
        console.error("Statistics error:", error);
    }
}

// INITIALIZE TASKMATE
loadTasks();
