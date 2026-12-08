// Browser-il tasks display cheyyuka



const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");

const totalCount = document.querySelector("#totalCount");
const completedCount = document.querySelector("#completedCount");
const pendingCount = document.querySelector("#pendingCount");

export function renderTasks(tasks, filter = "all") {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (filter === "completed") {
            return task.completed;
        }

        if (filter === "pending") {
            return !task.completed;
        }

        return true;
    });

    emptyMessage.hidden = filteredTasks.length > 0;

    if (tasks.length === 0) {
        emptyMessage.textContent = "No tasks yet. Add your first task!";
    } else if (filteredTasks.length === 0) {
        emptyMessage.textContent = "No tasks found in this filter.";
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        const title = document.createElement("span");
        title.textContent = task.title;

        if (task.completed) {
            title.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.dataset.action = "toggle";
        completeBtn.dataset.id = task.id;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.dataset.action = "edit";
        editBtn.dataset.id = task.id;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = task.id;

        actions.append(completeBtn, editBtn, deleteBtn);
        li.append(title, actions);

        taskList.appendChild(li);
    });
}

export function renderStats(stats) {
    totalCount.textContent = stats.total;
    completedCount.textContent = stats.completed;
    pendingCount.textContent = stats.pending;
}
