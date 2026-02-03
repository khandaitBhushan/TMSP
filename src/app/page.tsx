'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import TaskForm from '@/components/TaskForm'
import TaskTable from '@/components/TaskTable'

// Task interface
interface Task {
    id: number
    title: string
    description: string
    dueDate: string
    status: string
}

// localStorage keys
const STORAGE_KEY = 'taskManager_tasks'
const THEME_KEY = 'taskManager_theme'

// Initial dummy data
const initialTasks: Task[] = [
    {
        id: 1,
        title: 'Design System Implementation',
        description: 'Create a comprehensive design system with reusable components and tokens',
        dueDate: '2026-02-10',
        status: 'In Progress',
    },
    {
        id: 2,
        title: 'API Integration',
        description: 'Integrate third-party REST APIs for payment processing and notifications',
        dueDate: '2026-02-15',
        status: 'Todo',
    },
    {
        id: 3,
        title: 'User Authentication Module',
        description: 'Implement secure login, registration, and password recovery flows',
        dueDate: '2026-02-08',
        status: 'Done',
    },
    {
        id: 4,
        title: 'Performance Optimization',
        description: 'Optimize bundle size and implement lazy loading for better performance',
        dueDate: '2026-02-20',
        status: 'Todo',
    },
    {
        id: 5,
        title: 'Documentation Update',
        description: 'Update technical documentation and API reference guides',
        dueDate: '2026-02-12',
        status: 'In Progress',
    },
]

// Helper function to get tasks from localStorage
const getStoredTasks = (): Task[] | null => {
    if (typeof window === 'undefined') return null
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
        try {
            return JSON.parse(stored)
        } catch {
            return null
        }
    }
    return null
}

// Helper function to get theme from localStorage
const getStoredTheme = (): boolean => {
    if (typeof window === 'undefined') return true // default to dark
    const stored = localStorage.getItem(THEME_KEY)
    return stored === null ? true : stored === 'dark'
}

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks)
    const [editingTask, setEditingTask] = useState<Task | null>(null)
    const [isLoaded, setIsLoaded] = useState(false)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [isDarkTheme, setIsDarkTheme] = useState(true) // Default to dark theme

    // Load tasks and theme from localStorage on mount
    useEffect(() => {
        const storedTasks = getStoredTasks()
        if (storedTasks && storedTasks.length > 0) {
            setTasks(storedTasks)
        }

        const storedTheme = getStoredTheme()
        setIsDarkTheme(storedTheme)

        setIsLoaded(true)
    }, [])

    // Apply theme to document
    useEffect(() => {
        if (isDarkTheme) {
            document.documentElement.setAttribute('data-theme', 'dark')
        } else {
            document.documentElement.removeAttribute('data-theme')
        }

        if (isLoaded) {
            localStorage.setItem(THEME_KEY, isDarkTheme ? 'dark' : 'light')
        }
    }, [isDarkTheme, isLoaded])

    // Save tasks to localStorage whenever they change (after initial load)
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
        }
    }, [tasks, isLoaded])

    // Toggle theme
    const handleToggleTheme = () => {
        setIsDarkTheme(!isDarkTheme)
    }

    // Add a new task
    const handleAddTask = (newTask: Omit<Task, 'id'>) => {
        const task: Task = {
            ...newTask,
            id: Date.now(),
        }
        setTasks([...tasks, task])
        setIsFormOpen(false)
    }

    // Update an existing task
    const handleUpdateTask = (updatedTask: Task) => {
        setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
        setEditingTask(null)
        setIsFormOpen(false)
    }

    // Delete a task
    const handleDeleteTask = (id: number) => {
        setTasks(tasks.filter((task) => task.id !== id))
        if (editingTask?.id === id) {
            setEditingTask(null)
            setIsFormOpen(false)
        }
    }

    // Start editing a task
    const handleEditTask = (task: Task) => {
        setEditingTask(task)
        setIsFormOpen(true)
    }

    // Cancel editing / close form
    const handleCancelEdit = () => {
        setEditingTask(null)
        setIsFormOpen(false)
    }

    // Open form for new task
    const handleOpenForm = () => {
        setEditingTask(null)
        setIsFormOpen(true)
    }

    // Toggle task completion status
    const handleToggleComplete = (task: Task) => {
        const newStatus = task.status === 'Done' ? 'Todo' : 'Done'
        setTasks(tasks.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t)))
    }

    return (
        <div className="min-h-screen theme-bg-primary transition-colors duration-300">
            {/* Navigation */}
            <Navbar isDarkTheme={isDarkTheme} onToggleTheme={handleToggleTheme} />

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Header with Add Task Button */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold theme-text-primary">Dashboard</h1>
                        <p className="theme-text-muted mt-1">Manage your projects and tasks efficiently</p>
                    </div>
                    <button
                        type="button"
                        onClick={handleOpenForm}
                        className="inline-flex items-center px-5 py-2.5 theme-button font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 transition-all duration-200 shadow-sm"
                    >
                        <svg
                            className="w-5 h-5 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                        </svg>
                        Add Task
                    </button>
                </div>

                {/* Task Table - Full Width */}
                <TaskTable
                    tasks={tasks}
                    onEditTask={handleEditTask}
                    onDeleteTask={handleDeleteTask}
                    onToggleComplete={handleToggleComplete}
                />
            </main>

            {/* Footer */}
            <footer className="theme-border border-t theme-bg-secondary mt-auto transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <p className="text-sm theme-text-muted text-center">
                        © 2026 Task Manager. All rights reserved.
                    </p>
                </div>
            </footer>

            {/* Modal Overlay */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/70 transition-opacity"
                        onClick={handleCancelEdit}
                    />

                    {/* Modal Content */}
                    <div className="flex min-h-full items-center justify-center p-4">
                        <div className="relative w-full max-w-lg transform transition-all">
                            <TaskForm
                                onAddTask={handleAddTask}
                                editingTask={editingTask}
                                onUpdateTask={handleUpdateTask}
                                onCancelEdit={handleCancelEdit}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
