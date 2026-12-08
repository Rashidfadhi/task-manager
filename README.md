# Task Manager

A clean, responsive task management application built with **HTML5, CSS3, and Vanilla JavaScript**.

Task Manager helps users organize daily activities, manage tasks, track productivity, and monitor completed and pending work through a simple and intuitive interface.

![Task Manager Screenshot](https://github.com/user-attachments/assets/38ccf884-cacb-471b-8527-bb3f737dee70)

## ✨ Features

- **Task Management** — Create, edit, and delete tasks.
- **Task Status** — Mark tasks as completed or pending.
- **Task Filtering** — Filter tasks by completion status.
- **Progress Tracking** — View task statistics and monitor progress.
- **Local Data Persistence** — Save tasks using browser `localStorage`.
- **Daily Motivation** — Display motivational quotes using the DummyJSON API.
- **Responsive Design** — Adapted for desktop and mobile screens.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript ES6+ | Application logic and functionality |
| Browser DOM API | Dynamic UI interactions |
| localStorage | Client-side data persistence |
| Fetch API | External API integration |

## 🏗️ Architecture

The application uses a modular frontend architecture that separates application initialization, UI rendering, task management, and external API integration.

```mermaid
flowchart TD
    A["index.html"] --> B["main.js"]
    B --> C["ui.js"]
    B --> D["taskService.js"]
    B --> E["quoteService.js"]
    C --> F["Browser DOM"]
    D --> G[("localStorage")]
    E --> H["DummyJSON Quotes API"]
```

### Module Responsibilities

| Module | Responsibility |
|---|---|
| `main.js` | Initializes the application and handles events |
| `ui.js` | Renders tasks and updates the interface |
| `taskService.js` | Handles task operations and localStorage |
| `quoteService.js` | Fetches daily motivational quotes |

## 📁 Project Structure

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

## 🚀 Getting Started

### Prerequisites

- Git
- Visual Studio Code
- Live Server extension

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Rashidfadhi/task-manager.git
   ```

2. Navigate to the project directory:

   ```bash
   cd task-manager
   ```

3. Open the project in Visual Studio Code.

4. Launch `index.html` using the Live Server extension.

The application will open in your browser.

## ⚙️ How It Works

1. Enter a task using the task input field.
2. Add the task to your task list.
3. Mark tasks as completed when finished.
4. Edit or delete tasks whenever necessary.
5. Filter tasks based on their completion status.
6. Monitor your progress through task statistics.
7. Refresh the browser while retaining saved tasks through localStorage.

## 🌐 External API Integration

The application uses the **DummyJSON Quotes API** to retrieve motivational quotes.

API endpoint:

[https://dummyjson.com/quotes/random](https://dummyjson.com/quotes/random)

The Fetch API is used to request and display quote data.

## 🔮 Future Improvements

Potential improvements planned for future versions:

- [ ] Task priority levels
- [ ] Due dates and reminders
- [ ] Dark mode
- [ ] Task search functionality
- [ ] Improved accessibility
- [ ] Automated JavaScript testing

## 👨‍💻 Author

**Rashid Fadhi**

BSc Computer Science | Aspiring Software Engineer

- GitHub: [@Rashidfadhi](https://github.com/Rashidfadhi)

---

If you find this project useful, consider giving it a ⭐ on GitHub!

**Built with HTML, CSS, and JavaScript.**
