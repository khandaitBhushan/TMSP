'use client'

import { useState, useEffect } from 'react'

interface Task {
    id: number
    title: string
    description: string
    dueDate: string
    status: string
}

interface TaskFormProps {
    onAddTask: (task: Omit<Task, 'id'>) => void
    editingTask: Task | null
    onUpdateTask: (task: Task) => void
    onCancelEdit: () => void
}

const TaskForm = ({ onAddTask, editingTask, onUpdateTask, onCancelEdit }: TaskFormProps) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [status, setStatus] = useState('Todo')

    // Update form when editingTask changes
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title)
            setDescription(editingTask.description)
            setDueDate(editingTask.dueDate)
            setStatus(editingTask.status)
        } else {
            setTitle('')
            setDescription('')
            setDueDate('')
            setStatus('Todo')
        }
    }, [editingTask])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim()) {
            alert('Please enter a task title')
            return
        }

        if (editingTask) {
            onUpdateTask({
                id: editingTask.id,
                title,
                description,
                dueDate,
                status,
            })
        } else {
            onAddTask({
                title,
                description,
                dueDate,
                status,
            })
        }

        // Reset form
        setTitle('')
        setDescription('')
        setDueDate('')
        setStatus('Todo')
    }

    return (
        <div className="theme-bg-card rounded-xl shadow-lg theme-border border overflow-hidden transition-colors duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 theme-border border-b theme-bg-tertiary">
                <div>
                    <h2 className="text-lg font-semibold theme-text-primary">
                        {editingTask ? 'Edit Task' : 'Add New Task'}
                    </h2>
                    <p className="text-sm theme-text-muted mt-0.5">
                        {editingTask ? 'Update the task details below' : 'Create a new task by filling out the form'}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onCancelEdit}
                    className="p-2 theme-text-muted hover:theme-text-primary theme-bg-tertiary rounded-lg transition-all duration-200"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Title Input */}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium theme-text-secondary mb-1.5">
                        Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter task title"
                        className="w-full px-4 py-2.5 rounded-lg theme-border border theme-bg-input theme-text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                        autoFocus
                    />
                </div>

                {/* Description Textarea */}
                <div>
                    <label htmlFor="description" className="block text-sm font-medium theme-text-secondary mb-1.5">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter task description"
                        className="w-full px-4 py-2.5 rounded-lg theme-border border theme-bg-input theme-text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200 resize-none"
                    />
                </div>

                {/* Due Date and Status Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Due Date Input */}
                    <div>
                        <label htmlFor="dueDate" className="block text-sm font-medium theme-text-secondary mb-1.5">
                            Due Date
                        </label>
                        <input
                            type="date"
                            id="dueDate"
                            name="dueDate"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg theme-border border theme-bg-input theme-text-primary focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                        />
                    </div>

                    {/* Status Dropdown */}
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium theme-text-secondary mb-1.5">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg theme-border border theme-bg-input theme-text-primary focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                        >
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 theme-border border-t">
                    <button
                        type="button"
                        onClick={onCancelEdit}
                        className="px-5 py-2.5 theme-text-secondary font-medium rounded-lg hover:theme-bg-tertiary focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 transition-all duration-200"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-5 py-2.5 theme-button font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 transition-all duration-200"
                    >
                        <span className="flex items-center gap-2">
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={editingTask ? "M5 13l4 4L19 7" : "M12 6v6m0 0v6m0-6h6m-6 0H6"}
                                />
                            </svg>
                            {editingTask ? 'Update Task' : 'Add Task'}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    )
}

export default TaskForm
