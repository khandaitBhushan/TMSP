'use client'

import { useState } from 'react'

interface Task {
    id: number
    title: string
    description: string
    dueDate: string
    status: string
}

interface TaskTableProps {
    tasks: Task[]
    onEditTask: (task: Task) => void
    onDeleteTask: (id: number) => void
    onToggleComplete: (task: Task) => void
}

// Status badge styling helper
const getStatusStyles = (status: string) => {
    switch (status) {
        case 'Done':
            return 'bg-green-500/20 text-green-400 border-green-500/30'
        case 'In Progress':
            return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
        case 'Todo':
        default:
            return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
}

// Check if task is overdue (past due date and not done)
const isOverdue = (task: Task): boolean => {
    if (!task.dueDate || task.status === 'Done') return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dueDate = new Date(task.dueDate)
    return dueDate < today
}

// Get row background color based on task status
const getRowStyles = (task: Task): string => {
    if (task.status === 'Done') {
        return 'bg-green-500/10'
    }
    if (isOverdue(task)) {
        return 'bg-red-500/10'
    }
    if (task.status === 'In Progress') {
        return 'bg-amber-500/10'
    }
    return ''
}

// Get text styles for completed tasks
const getTextStyles = (task: Task): string => {
    if (task.status === 'Done') {
        return 'line-through opacity-50'
    }
    return ''
}

const TaskTable = ({ tasks, onEditTask, onDeleteTask, onToggleComplete }: TaskTableProps) => {
    const [searchQuery, setSearchQuery] = useState('')
    const [filterStatus, setFilterStatus] = useState('all')
    const [filterDate, setFilterDate] = useState('')
    const [filterDateType, setFilterDateType] = useState('exact')

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = searchQuery === '' ||
            task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.description.toLowerCase().includes(searchQuery.toLowerCase())

        const matchesStatus = filterStatus === 'all' || task.status === filterStatus

        let matchesDate = true
        if (filterDate && task.dueDate) {
            const taskDate = new Date(task.dueDate)
            const filterDateObj = new Date(filterDate)

            switch (filterDateType) {
                case 'before':
                    matchesDate = taskDate <= filterDateObj
                    break
                case 'after':
                    matchesDate = taskDate >= filterDateObj
                    break
                case 'exact':
                default:
                    matchesDate = task.dueDate === filterDate
                    break
            }
        } else if (filterDate && !task.dueDate) {
            matchesDate = false
        }

        return matchesSearch && matchesStatus && matchesDate
    })

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            onDeleteTask(id)
        }
    }

    const clearFilters = () => {
        setSearchQuery('')
        setFilterStatus('all')
        setFilterDate('')
        setFilterDateType('exact')
    }

    const hasTasks = filteredTasks.length > 0
    const hasActiveFilters = searchQuery !== '' || filterStatus !== 'all' || filterDate !== ''

    return (
        <div className="theme-bg-card rounded-xl shadow-sm theme-border border transition-colors duration-300">
            {/* Header */}
            <div className="p-6 theme-border border-b">
                <div className="flex flex-col gap-4">
                    {/* Title and count */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold theme-text-primary">Tasks</h2>
                            <p className="text-sm theme-text-muted mt-0.5">
                                {tasks.length} total task{tasks.length !== 1 ? 's' : ''}
                                {hasActiveFilters && ` • ${filteredTasks.length} shown`}
                            </p>
                        </div>
                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="px-4 py-2 text-sm font-medium theme-text-muted hover:theme-text-primary hover:theme-bg-tertiary rounded-lg transition-all duration-200 flex items-center gap-1.5"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Clear All
                            </button>
                        )}
                    </div>

                    {/* Legend */}
                    <div className="flex flex-wrap gap-4 text-xs">
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded bg-green-500/30 border border-green-500/50"></div>
                            <span className="theme-text-muted">Completed</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded bg-amber-500/30 border border-amber-500/50"></div>
                            <span className="theme-text-muted">In Progress</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded bg-red-500/30 border border-red-500/50"></div>
                            <span className="theme-text-muted">Overdue</span>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="w-5 h-5 theme-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search tasks by title or description..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-lg theme-border border theme-bg-input theme-text-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center theme-text-muted hover:theme-text-primary"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Filters Row */}
                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
                        {/* Status Filter */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="filterStatus" className="text-xs font-medium theme-text-muted uppercase tracking-wider">
                                Status
                            </label>
                            <select
                                id="filterStatus"
                                name="filterStatus"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="px-3 py-2 rounded-lg theme-border border text-sm theme-bg-input theme-text-primary focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200 min-w-[140px]"
                            >
                                <option value="all">All Statuses</option>
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                        </div>

                        {/* Date Type Filter */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="filterDateType" className="text-xs font-medium theme-text-muted uppercase tracking-wider">
                                Date Filter
                            </label>
                            <select
                                id="filterDateType"
                                name="filterDateType"
                                value={filterDateType}
                                onChange={(e) => setFilterDateType(e.target.value)}
                                className="px-3 py-2 rounded-lg theme-border border text-sm theme-bg-input theme-text-primary focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200 min-w-[120px]"
                            >
                                <option value="exact">Exact Date</option>
                                <option value="before">On or Before</option>
                                <option value="after">On or After</option>
                            </select>
                        </div>

                        {/* Due Date Filter */}
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="filterDate" className="text-xs font-medium theme-text-muted uppercase tracking-wider">
                                Due Date
                            </label>
                            <input
                                type="date"
                                id="filterDate"
                                name="filterDate"
                                value={filterDate}
                                onChange={(e) => setFilterDate(e.target.value)}
                                className="px-3 py-2 rounded-lg theme-border border text-sm theme-bg-input theme-text-primary focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Table or Empty State */}
            {hasTasks ? (
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="theme-bg-tertiary theme-border border-b">
                                <th className="px-4 py-3.5 text-left text-xs font-semibold theme-text-muted uppercase tracking-wider w-12">

                                </th>
                                <th className="px-4 py-3.5 text-left text-xs font-semibold theme-text-muted uppercase tracking-wider">
                                    Title
                                </th>
                                <th className="px-4 py-3.5 text-left text-xs font-semibold theme-text-muted uppercase tracking-wider">
                                    Description
                                </th>
                                <th className="px-4 py-3.5 text-left text-xs font-semibold theme-text-muted uppercase tracking-wider">
                                    Due Date
                                </th>
                                <th className="px-4 py-3.5 text-left text-xs font-semibold theme-text-muted uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-4 py-3.5 text-left text-xs font-semibold theme-text-muted uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y theme-border">
                            {filteredTasks.map((task) => (
                                <tr
                                    key={task.id}
                                    className={`hover:bg-[var(--bg-tertiary)] transition-colors duration-150 ${getRowStyles(task)}`}
                                >
                                    {/* Tick/Complete Button */}
                                    <td className="px-4 py-4">
                                        <button
                                            type="button"
                                            onClick={() => onToggleComplete(task)}
                                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${task.status === 'Done'
                                                    ? 'bg-green-500 border-green-500 text-white'
                                                    : 'border-gray-500 hover:border-green-400 hover:bg-green-500/20'
                                                }`}
                                            title={task.status === 'Done' ? 'Mark as incomplete' : 'Mark as done'}
                                        >
                                            {task.status === 'Done' && (
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </button>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={`text-sm font-medium theme-text-primary ${getTextStyles(task)}`}>
                                            {task.title}
                                        </span>
                                        {isOverdue(task) && (
                                            <span className="ml-2 text-xs text-red-400 font-medium">Overdue</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={`text-sm theme-text-secondary line-clamp-2 max-w-xs ${getTextStyles(task)}`}>
                                            {task.description}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={`text-sm theme-text-secondary ${getTextStyles(task)}`}>
                                            {task.dueDate || '-'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyles(
                                                task.status
                                            )}`}
                                        >
                                            {task.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2">
                                            {/* Edit Button */}
                                            <button
                                                type="button"
                                                onClick={() => onEditTask(task)}
                                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium theme-text-secondary theme-bg-tertiary theme-border border rounded-md hover:theme-text-primary transition-all duration-200"
                                            >
                                                <svg
                                                    className="w-4 h-4 mr-1.5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                    />
                                                </svg>
                                                Edit
                                            </button>

                                            {/* Delete Button */}
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(task.id)}
                                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-red-400 bg-red-500/10 border border-red-500/30 rounded-md hover:bg-red-500/20 transition-all duration-200"
                                            >
                                                <svg
                                                    className="w-4 h-4 mr-1.5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                    />
                                                </svg>
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                /* Empty State */
                <div className="flex flex-col items-center justify-center py-16 px-6">
                    <div className="w-16 h-16 theme-bg-tertiary rounded-full flex items-center justify-center mb-4">
                        <svg
                            className="w-8 h-8 theme-text-muted"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                        </svg>
                    </div>
                    <p className="theme-text-secondary text-center font-medium">
                        {hasActiveFilters ? 'No tasks match your search or filters.' : 'No tasks available.'}
                    </p>
                    <p className="theme-text-muted text-sm text-center mt-1">
                        {hasActiveFilters ? 'Try adjusting your search or filter criteria.' : 'Add a task to get started.'}
                    </p>
                </div>
            )}
        </div>
    )
}

export default TaskTable
