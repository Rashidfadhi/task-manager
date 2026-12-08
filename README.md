# Task Manager

A clean, responsive task management application built with **HTML, CSS and Vanilla JavaScript**.

Organize daily tasks, track your progress, and manage completed and pending work through a simple interface.

<img width="1296" height="931" alt="Screenshot 2026-12-08 121851" src="https://github.com/user-attachments/assets/38ccf884-cacb-471b-8527-bb3f737dee70" />
 



## Features

- Create and manage tasks
- Edit and delete existing tasks
- Mark tasks as completed or pending
- Filter tasks by status
- View task statistics
- Persist tasks using browser localStorage
- Display a daily motivational quote using the DummyJSON API
- Responsive interface for desktop and mobile

## Tech Stack

| Technology      | Purpose                       |
| --------------- | ----------------------------- |
| HTML5           | Application structure         |
| CSS3            | Styling and responsive layout |
| JavaScript ES6+ | Application logic             |
| Browser DOM API | UI interactions               |
| localStorage    | Client-side persistence       |
| Fetch API       | External quote integration    |

## Architecture

The application follows a modular frontend architecture.

```mermaid
flowchart TD
    A[index.html] --> B[main.js]
    B --> C[ui.js]
    B --> D[taskService.js]
    B --> E[quoteService.js]
    D --> F[localStorage]
    E --> G[DummyJSON API]
    C --> H[Browser DOM]
```

### Project Structure

```text
task-manager/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── ui.js
│   ├── taskService.js
│   └── quoteService.js
│
├── assets/
│   └── screenshots/
│
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Git
- Visual Studio Code
- Live Server extension

### Installation

```bash
git clone https://github.com/Rashidfadhi/task-manager.git

cd task-manager
```

Open the project in Visual Studio Code and launch `index.html` using Live Server.

## How It Works

1. Add a task through the input field.
2. Mark tasks as completed when finished.
3. Edit or delete tasks when needed.
4. Filter tasks by completion status.
5. Track your progress using the statistics.
6. Refresh the page without losing saved tasks.

## External API

Daily motivational quotes are retrieved from:

[DummyJSON Quotes API](https://dummyjson.com/quotes/random)

## Future Improvements

- [ ] Task priority levels
- [ ] Due dates and reminders
- [ ] Dark mode
- [ ] Search tasks
- [ ] Improved accessibility
- [ ] Automated JavaScript tests

## Author

**Rashid Fadhi**

BSc Computer Science | Aspiring Software Engineer

[GitHub](https://github.com/Rashidfadhi)

---

If you find this project useful, consider giving it a star!
