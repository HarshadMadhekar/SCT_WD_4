/**
 * TaskCraft Pro - Premium Glassmorphism Task Management Engine
 * Author: Harshad Madhekar
 * Technologies: Pure Vanilla JavaScript (ES6+), LocalStorage API, DOM Manipulation
 */

class TaskCraftApp {
    constructor() {
        // Application State
        this.tasks = [];
        this.currentTab = 'all'; // 'all', 'pending', 'completed'
        this.priorityFilter = 'all'; // 'all', 'high', 'medium', 'low'
        this.searchQuery = '';
        this.sortBy = 'createdAt'; // 'dueDate', 'dueTime', 'alphabetical', 'priority', 'createdAt'
        this.theme = localStorage.getItem('taskcraft_theme') || 'dark';
        this.deletingTaskId = null;

        // Initialize App
        this.init();
    }

    /**
     * Initialize Application Components & Event Listeners
     */
    init() {
        this.applyTheme(this.theme);
        this.loadTasksFromStorage();
        this.cacheDOM();
        this.bindEvents();
        this.render();
    }

    /**
     * Cache DOM Elements for performance
     */
    cacheDOM() {
        // Theme & Header Controls
        this.themeToggleBtn = document.getElementById('themeToggleBtn');
        this.clearCompletedBtn = document.getElementById('clearCompletedBtn');
        this.openAddModalBtn = document.getElementById('openAddModalBtn');

        // Metrics & Progress
        this.totalTasksCount = document.getElementById('totalTasksCount');
        this.pendingTasksCount = document.getElementById('pendingTasksCount');
        this.completedTasksCount = document.getElementById('completedTasksCount');
        this.progressPercentage = document.getElementById('progressPercentage');
        this.progressBarFill = document.getElementById('progressBarFill');

        // Quick Add Form
        this.quickAddForm = document.getElementById('quickAddForm');
        this.quickTaskTitle = document.getElementById('quickTaskTitle');
        this.quickDueDate = document.getElementById('quickDueDate');
        this.quickDueTime = document.getElementById('quickDueTime');
        this.quickPriority = document.getElementById('quickPriority');
        this.quickCategory = document.getElementById('quickCategory');

        // Tabs & Controls
        this.tabBtns = document.querySelectorAll('.tab-btn');
        this.tabAllBadge = document.getElementById('tabAllBadge');
        this.tabPendingBadge = document.getElementById('tabPendingBadge');
        this.tabCompletedBadge = document.getElementById('tabCompletedBadge');
        this.searchInput = document.getElementById('searchInput');
        this.clearSearchBtn = document.getElementById('clearSearchBtn');
        this.priorityFilterSelect = document.getElementById('priorityFilterSelect');
        this.sortSelect = document.getElementById('sortSelect');

        // Task List & Empty State
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.emptyStateTitle = document.getElementById('emptyStateTitle');
        this.emptyStateSub = document.getElementById('emptyStateSub');
        this.emptyStateAddBtn = document.getElementById('emptyStateAddBtn');

        // Task Modal (Add/Edit)
        this.taskModal = document.getElementById('taskModal');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalTaskForm = document.getElementById('modalTaskForm');
        this.modalTaskId = document.getElementById('modalTaskId');
        this.modalTaskTitle = document.getElementById('modalTaskTitle');
        this.modalTaskDesc = document.getElementById('modalTaskDesc');
        this.modalDueDate = document.getElementById('modalDueDate');
        this.modalDueTime = document.getElementById('modalDueTime');
        this.modalPriority = document.getElementById('modalPriority');
        this.modalCategory = document.getElementById('modalCategory');
        this.closeModalBtn = document.getElementById('closeModalBtn');
        this.cancelModalBtn = document.getElementById('cancelModalBtn');

        // Delete Confirmation Modal
        this.deleteConfirmModal = document.getElementById('deleteConfirmModal');
        this.deleteTaskTitle = document.getElementById('deleteTaskTitle');
        this.cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
        this.confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

        // Toast Container
        this.toastContainer = document.getElementById('toastContainer');
    }

    /**
     * Bind UI Event Listeners
     */
    bindEvents() {
        // Theme Switcher
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

        // Clear Completed Tasks
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompletedTasks());

        // Quick Add Task Form Submit
        this.quickAddForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleQuickAdd();
        });

        // Tab Navigation
        this.tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetTab = e.currentTarget.getAttribute('data-tab');
                this.switchTab(targetTab);
            });
        });

        // Instant Live Search
        this.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.trim().toLowerCase();
            this.toggleClearSearchBtn();
            this.render();
        });

        this.clearSearchBtn.addEventListener('click', () => {
            this.searchInput.value = '';
            this.searchQuery = '';
            this.toggleClearSearchBtn();
            this.render();
        });

        // Priority Filter Select
        this.priorityFilterSelect.addEventListener('change', (e) => {
            this.priorityFilter = e.target.value;
            this.render();
        });

        // Sort Select
        this.sortSelect.addEventListener('change', (e) => {
            this.sortBy = e.target.value;
            this.render();
        });

        // Open Add Modal Buttons
        this.openAddModalBtn.addEventListener('click', () => this.openAddModal());
        this.emptyStateAddBtn.addEventListener('click', () => this.openAddModal());

        // Modal Form Submit & Cancel
        this.modalTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleModalSave();
        });

        this.closeModalBtn.addEventListener('click', () => this.closeTaskModal());
        this.cancelModalBtn.addEventListener('click', () => this.closeTaskModal());

        // Delete Confirmation Modal Actions
        this.cancelDeleteBtn.addEventListener('click', () => this.closeDeleteModal());
        this.confirmDeleteBtn.addEventListener('click', () => this.executeDeleteTask());

        // Global Keyboard Support (Enter to submit, Escape to cancel)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (!this.taskModal.classList.contains('hidden')) {
                    this.closeTaskModal();
                }
                if (!this.deleteConfirmModal.classList.contains('hidden')) {
                    this.closeDeleteModal();
                }
            }
        });
    }

    /**
     * Load tasks from Local Storage or initialize with premium sample tasks
     */
    loadTasksFromStorage() {
        const stored = localStorage.getItem('taskcraft_tasks');
        if (stored) {
            try {
                this.tasks = JSON.parse(stored);
            } catch (err) {
                console.error('Failed to parse local tasks:', err);
                this.tasks = [];
            }
        } else {
            // Seed initial realistic sample tasks for optimal portfolio showcase
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            this.tasks = [
                {
                    id: 'task-1',
                    title: 'Design Dark Glassmorphic Dashboard UI',
                    description: 'Craft vibrant gradients, backdrop filters, and subtle animations for portfolio showcase.',
                    dueDate: today.toISOString().split('T')[0],
                    dueTime: '17:00',
                    priority: 'high',
                    category: 'Work',
                    completed: true,
                    createdAt: Date.now() - 100000
                },
                {
                    id: 'task-2',
                    title: 'Review System Performance & Code Refactoring',
                    description: 'Optimize event handlers, DOM manipulation algorithms, and LocalStorage sync.',
                    dueDate: tomorrow.toISOString().split('T')[0],
                    dueTime: '14:30',
                    priority: 'medium',
                    category: 'Study',
                    completed: false,
                    createdAt: Date.now() - 50000
                },
                {
                    id: 'task-3',
                    title: 'Deploy SCT_WD_4 Application to GitHub Pages',
                    description: 'Verify production build, metadata, and accessibility tags before publishing.',
                    dueDate: tomorrow.toISOString().split('T')[0],
                    dueTime: '18:00',
                    priority: 'high',
                    category: 'Work',
                    completed: false,
                    createdAt: Date.now()
                }
            ];
            this.saveTasksToStorage();
        }
    }

    /**
     * Persist current tasks array to LocalStorage
     */
    saveTasksToStorage() {
        localStorage.setItem('taskcraft_tasks', JSON.stringify(this.tasks));
    }

    /**
     * Theme Toggle Handler (Dark / Light)
     */
    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.theme);
        localStorage.setItem('taskcraft_theme', this.theme);
        this.showToast(`Switched to ${this.theme.toUpperCase()} theme`, 'info');
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    /**
     * Quick Add Form Handler
     */
    handleQuickAdd() {
        const title = this.quickTaskTitle.value.trim();
        if (!title) return;

        const newTask = {
            id: 'task-' + Date.now(),
            title: title,
            description: '',
            dueDate: this.quickDueDate.value || '',
            dueTime: this.quickDueTime.value || '',
            priority: this.quickPriority.value,
            category: this.quickCategory.value,
            completed: false,
            createdAt: Date.now()
        };

        this.tasks.unshift(newTask);
        this.saveTasksToStorage();
        this.quickAddForm.reset();
        this.render();
        this.showToast('Task created successfully!', 'success');
    }

    /**
     * Open Modal to Add New Task
     */
    openAddModal() {
        this.modalTitle.textContent = 'Create New Task';
        this.modalTaskId.value = '';
        this.modalTaskForm.reset();
        this.modalPriority.value = 'medium';
        this.modalCategory.value = 'General';
        this.taskModal.classList.remove('hidden');
        setTimeout(() => this.modalTaskTitle.focus(), 100);
    }

    /**
     * Open Modal to Edit Existing Task
     */
    openEditModal(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.modalTitle.textContent = 'Edit Task';
        this.modalTaskId.value = task.id;
        this.modalTaskTitle.value = task.title;
        this.modalTaskDesc.value = task.description || '';
        this.modalDueDate.value = task.dueDate || '';
        this.modalDueTime.value = task.dueTime || '';
        this.modalPriority.value = task.priority || 'medium';
        this.modalCategory.value = task.category || 'General';

        this.taskModal.classList.remove('hidden');
        setTimeout(() => this.modalTaskTitle.focus(), 100);
    }

    /**
     * Close Add/Edit Task Modal
     */
    closeTaskModal() {
        this.taskModal.classList.add('hidden');
    }

    /**
     * Handle Modal Form Save (Create or Update)
     */
    handleModalSave() {
        const title = this.modalTaskTitle.value.trim();
        if (!title) return;

        const id = this.modalTaskId.value;
        if (id) {
            // Edit existing task
            const taskIndex = this.tasks.findIndex(t => t.id === id);
            if (taskIndex !== -1) {
                this.tasks[taskIndex] = {
                    ...this.tasks[taskIndex],
                    title: title,
                    description: this.modalTaskDesc.value.trim(),
                    dueDate: this.modalDueDate.value,
                    dueTime: this.modalDueTime.value,
                    priority: this.modalPriority.value,
                    category: this.modalCategory.value
                };
                this.showToast('Task updated successfully!', 'success');
            }
        } else {
            // Create new task
            const newTask = {
                id: 'task-' + Date.now(),
                title: title,
                description: this.modalTaskDesc.value.trim(),
                dueDate: this.modalDueDate.value,
                dueTime: this.modalDueTime.value,
                priority: this.modalPriority.value,
                category: this.modalCategory.value,
                completed: false,
                createdAt: Date.now()
            };
            this.tasks.unshift(newTask);
            this.showToast('New task added!', 'success');
        }

        this.saveTasksToStorage();
        this.closeTaskModal();
        this.render();
    }

    /**
     * Toggle Task Completed Status
     */
    toggleTaskComplete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveTasksToStorage();
            this.render();

            const statusMsg = task.completed ? 'Task completed! 🎉' : 'Task marked as pending';
            this.showToast(statusMsg, task.completed ? 'success' : 'info');
        }
    }

    /**
     * Open Confirmation Modal before Deleting
     */
    openDeleteConfirmation(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.deletingTaskId = taskId;
        this.deleteTaskTitle.textContent = `"${task.title}"`;
        this.deleteConfirmModal.classList.remove('hidden');
    }

    closeDeleteModal() {
        this.deletingTaskId = null;
        this.deleteConfirmModal.classList.add('hidden');
    }

    executeDeleteTask() {
        if (!this.deletingTaskId) return;

        this.tasks = this.tasks.filter(t => t.id !== this.deletingTaskId);
        this.saveTasksToStorage();
        this.closeDeleteModal();
        this.render();
        this.showToast('Task deleted successfully', 'danger');
    }

    /**
     * Clear all completed tasks
     */
    clearCompletedTasks() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        if (completedCount === 0) {
            this.showToast('No completed tasks to clear', 'info');
            return;
        }

        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasksToStorage();
        this.render();
        this.showToast(`Cleared ${completedCount} completed task(s)`, 'info');
    }

    /**
     * Switch Active Status Tab
     */
    switchTab(tab) {
        this.currentTab = tab;
        this.tabBtns.forEach(btn => {
            if (btn.getAttribute('data-tab') === tab) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        this.render();
    }

    /**
     * Toggle search clear button visibility
     */
    toggleClearSearchBtn() {
        if (this.searchQuery.length > 0) {
            this.clearSearchBtn.classList.remove('hidden');
        } else {
            this.clearSearchBtn.classList.add('hidden');
        }
    }

    /**
     * Main Render Engine
     */
    render() {
        this.updateMetrics();
        const filteredTasks = this.getFilteredAndSortedTasks();

        this.renderTaskList(filteredTasks);
    }

    /**
     * Update Dashboard Stats & Progress Bar
     */
    updateMetrics() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Metric Counter updates
        this.totalTasksCount.textContent = total;
        this.pendingTasksCount.textContent = pending;
        this.completedTasksCount.textContent = completed;
        this.progressPercentage.textContent = `${percent}%`;
        this.progressBarFill.style.width = `${percent}%`;

        // Tab Badge updates
        this.tabAllBadge.textContent = total;
        this.tabPendingBadge.textContent = pending;
        this.tabCompletedBadge.textContent = completed;
    }

    /**
     * Filter and Sort Tasks based on current user controls
     */
    getFilteredAndSortedTasks() {
        return this.tasks.filter(task => {
            // Tab Filter (All, Pending, Completed)
            if (this.currentTab === 'pending' && task.completed) return false;
            if (this.currentTab === 'completed' && !task.completed) return false;

            // Priority Filter
            if (this.priorityFilter !== 'all' && task.priority !== this.priorityFilter) return false;

            // Search Query Filter
            if (this.searchQuery) {
                const titleMatch = task.title.toLowerCase().includes(this.searchQuery);
                const descMatch = task.description && task.description.toLowerCase().includes(this.searchQuery);
                const categoryMatch = task.category && task.category.toLowerCase().includes(this.searchQuery);
                if (!titleMatch && !descMatch && !categoryMatch) return false;
            }

            return true;
        }).sort((a, b) => {
            // Sorting Rules
            if (this.sortBy === 'dueDate') {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return a.dueDate.localeCompare(b.dueDate);
            }
            if (this.sortBy === 'dueTime') {
                if (!a.dueTime) return 1;
                if (!b.dueTime) return -1;
                return a.dueTime.localeCompare(b.dueTime);
            }
            if (this.sortBy === 'alphabetical') {
                return a.title.localeCompare(b.title);
            }
            if (this.sortBy === 'priority') {
                const priorityWeight = { high: 3, medium: 2, low: 1 };
                return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
            }
            // Default: Created At (Newest First)
            return b.createdAt - a.createdAt;
        });
    }

    /**
     * Render Task Cards List into DOM
     */
    renderTaskList(tasksList) {
        this.taskList.innerHTML = '';

        if (tasksList.length === 0) {
            this.emptyState.classList.remove('hidden');
            this.taskList.classList.add('hidden');

            // Dynamic Empty State Text
            if (this.searchQuery) {
                this.emptyStateTitle.textContent = 'No matching tasks found';
                this.emptyStateSub.textContent = `No tasks matched "${this.searchQuery}". Try clearing search.`;
            } else if (this.currentTab === 'completed') {
                this.emptyStateTitle.textContent = 'No completed tasks yet';
                this.emptyStateSub.textContent = 'Complete some tasks to see them listed here!';
            } else if (this.currentTab === 'pending') {
                this.emptyStateTitle.textContent = 'All caught up! 🎉';
                this.emptyStateSub.textContent = 'You have no pending tasks. Great job!';
            } else {
                this.emptyStateTitle.textContent = 'No tasks found';
                this.emptyStateSub.textContent = 'Get started by creating your first task above!';
            }

            return;
        }

        this.emptyState.classList.add('hidden');
        this.taskList.classList.remove('hidden');

        // Construct Task Cards HTML
        tasksList.forEach(task => {
            const isOverdue = this.checkIsOverdue(task);
            const card = document.createElement('div');
            card.className = `task-card ${task.completed ? 'completed' : ''}`;
            card.setAttribute('data-id', task.id);

            card.innerHTML = `
                <div class="task-left">
                    <label class="custom-checkbox" title="${task.completed ? 'Mark Pending' : 'Mark Completed'}">
                        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="app.toggleTaskComplete('${task.id}')">
                        <span class="checkmark">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                                <polyline points="20 6 9 17 4 12"/>
                            </svg>
                        </span>
                    </label>

                    <div class="task-content">
                        <span class="task-title">${this.escapeHTML(task.title)}</span>
                        ${task.description ? `<p class="task-desc">${this.escapeHTML(task.description)}</p>` : ''}
                        
                        <div class="task-meta">
                            ${task.priority ? `<span class="badge badge-priority-${task.priority}">● ${task.priority}</span>` : ''}
                            ${task.category ? `<span class="badge badge-category">${this.escapeHTML(task.category)}</span>` : ''}
                            
                            ${task.dueDate ? `
                                <span class="meta-item ${isOverdue && !task.completed ? 'overdue' : ''}">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                        <line x1="16" y1="2" x2="16" y2="6"/>
                                        <line x1="8" y1="2" x2="8" y2="6"/>
                                        <line x1="3" y1="10" x2="21" y2="10"/>
                                    </svg>
                                    ${this.formatDate(task.dueDate)} ${isOverdue && !task.completed ? '(Overdue)' : ''}
                                </span>
                            ` : ''}

                            ${task.dueTime ? `
                                <span class="meta-item">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    ${this.formatTime(task.dueTime)}
                                </span>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <div class="task-actions">
                    <button class="action-btn edit-btn" onclick="app.openEditModal('${task.id}')" title="Edit Task">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="action-btn delete-btn" onclick="app.openDeleteConfirmation('${task.id}')" title="Delete Task">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            `;

            this.taskList.appendChild(card);
        });
    }

    /**
     * Check if a task due date is past current date
     */
    checkIsOverdue(task) {
        if (!task.dueDate || task.completed) return false;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const due = new Date(task.dueDate);
        due.setHours(0, 0, 0, 0);

        return due < today;
    }

    /**
     * Display Toast Message Notification
     */
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let iconSvg = '';
        if (type === 'success') {
            iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
        } else if (type === 'danger') {
            iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
        } else {
            iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
        }

        toast.innerHTML = `${iconSvg} <span>${this.escapeHTML(message)}</span>`;
        this.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    /**
     * Utility: Format YYYY-MM-DD into readable date string
     */
    formatDate(dateString) {
        if (!dateString) return '';
        const parts = dateString.split('-');
        if (parts.length !== 3) return dateString;

        const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
        return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    /**
     * Utility: Format 24-hour time to 12-hour AM/PM format
     */
    formatTime(timeString) {
        if (!timeString) return '';
        const parts = timeString.split(':');
        if (parts.length !== 2) return timeString;

        let hours = parseInt(parts[0], 10);
        const minutes = parts[1];
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;

        return `${hours}:${minutes} ${ampm}`;
    }

    /**
     * Utility: Sanitize text strings against XSS injection
     */
    escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
}

// Global App Instance Initialization
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new TaskCraftApp();
});
