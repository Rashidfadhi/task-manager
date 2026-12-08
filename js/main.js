// Application connect and initialize


// HTML elements JavaScript-il access cheyyan pattum.

import {
    getTasks,
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    getStats
} from "./taskservice.js";

import {
    renderTasks,
    renderStats
} from "./ui.js";

import { fetchQuote } from "./quoteservice.js";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const errorMessage = document.querySelector("#errorMessage");

const filterButtons = document.querySelectorAll("[data-filter]");

const quoteText = document.querySelector("#quoteText");
const quoteAuthor = document.querySelector("#quoteAuthor");

let currentFilter = "all";

function updateUI() {
    renderTasks(getTasks(), currentFilter);
    renderStats(getStats());
}

// Add task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        errorMessage.textContent = "Please enter a task.";
        return;
    }

    addTask(title);

    taskInput.value = "";
    errorMessage.textContent = "";

    updateUI();
});

// Task actions
taskList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "delete") {
        deleteTask(id);
    }

    if (action === "toggle") {
        toggleTask(id);
    }

    if (action === "edit") {
        const task = getTasks().find(task => task.id === id);

        const newTitle = prompt("Edit your task:", task.title);

        if (newTitle === null) return;

        if (newTitle.trim() === "") {
            alert("Task title cannot be empty.");
            return;
        }

        editTask(id, newTitle.trim());
    }

    updateUI();
});

// Filters
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        updateUI();
    });
});

// Daily quote
async function loadQuote() {
    try {
        const quote = await fetchQuote();

        quoteText.textContent = `"${quote.quote}"`;
        quoteAuthor.textContent = `— ${quote.author}`;
    } catch (error) {
        quoteText.textContent = "Stay focused and keep moving forward!";
        quoteAuthor.textContent = "Daily motivation";
    }
}

// Initialize application
updateUI();
loadQuote();
