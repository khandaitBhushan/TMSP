# 📋 Task Manager Dashboard

A modern, professional **Task Management Dashboard** built with Next.js, TypeScript, and Tailwind CSS. Features a sleek dark theme with Dodger Blue accents, full CRUD operations, advanced filtering, and persistent storage.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

### Task Management
- ➕ **Create Tasks** - Add new tasks with title, description, due date, and status
- ✏️ **Edit Tasks** - Update task details through a modal form
- 🗑️ **Delete Tasks** - Remove tasks with confirmation dialog
- ✓ **Quick Complete** - One-click toggle to mark tasks as done

### Search & Filtering
- 🔍 **Real-time Search** - Search tasks by title or description
- 📊 **Status Filter** - Filter by Todo, In Progress, or Done
- 📅 **Date Filter** - Filter by exact date, before, or after a date
- 🧹 **Clear Filters** - Reset all filters with one click

### Visual Indicators
| Status | Appearance |
|--------|------------|
| ✅ Done | Green highlight + strikethrough |
| 🔄 In Progress | Yellow highlight |
| ⚠️ Overdue | Red highlight + badge |
| 📝 Todo | Default styling |

### Theme System
- 🌙 **Dark Mode** (Default) - Matte black with Dodger Blue accents
- ☀️ **Light Mode** - Clean white/gray design
- 🔄 **Persistent** - Theme preference saved to localStorage

### Data Persistence
- 💾 All tasks saved to browser localStorage
- 🔄 Data survives page refresh and browser restart
- 📦 No backend required

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Next.js](https://nextjs.org/) | 14.2 | React framework with App Router |
| [React](https://react.dev/) | 18.2 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.0 | Type-safe JavaScript |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Utility-first CSS |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # CSS variables & theme definitions
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main dashboard component
└── components/
    ├── Navbar.tsx       # Header with theme toggle
    ├── TaskForm.tsx     # Add/Edit task modal
    └── TaskTable.tsx    # Task list with filters
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.0 or higher
- **npm** 9.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/task-manager-dashboard.git
   cd task-manager-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

---

## 📖 Usage

### Adding a Task
1. Click the **"Add Task"** button in the header
2. Fill in the task details (title is required)
3. Select a status and due date
4. Click **"Add Task"** to save

### Managing Tasks
- **Complete**: Click the circular checkbox to toggle completion
- **Edit**: Click the "Edit" button to modify task details
- **Delete**: Click "Delete" and confirm to remove

### Filtering Tasks
- Use the **search bar** to find tasks by title/description
- Select a **status** from the dropdown filter
- Choose a **date filter type** and pick a date
- Click **"Clear All"** to reset filters

### Switching Themes
- Click the **sun/moon icon** in the navbar
- Theme preference is automatically saved

---

## 🎨 Theme Customization

Themes are defined in `src/app/globals.css` using CSS variables:

```css
/* Dark Theme */
[data-theme="dark"] {
  --bg-primary: #0a0a0a;
  --accent-primary: #1e90ff;
  /* ... */
}

/* Light Theme */
:root {
  --bg-primary: #f8fafc;
  --accent-primary: #3b82f6;
  /* ... */
}
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

<p align="center">
  Made with ❤️ using Next.js and Tailwind CSS
</p>
