// Ithu application-inde data management section aanu.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function getTasks() {
    return tasks;
}

export function addTask(title) {
    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
}

export function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
}

export function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
}

export function editTask(id, newTitle) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                title: newTitle
            };
        }

        return task;
    });

    saveTasks();
}

export function getStats() {
    return tasks.reduce((stats, task) => {
        stats.total++;

        if (task.completed) {
            stats.completed++;
        } else {
            stats.pending++;
        }

        return stats;
    }, {
        total: 0,
        completed: 0,
        pending: 0
    });
}
