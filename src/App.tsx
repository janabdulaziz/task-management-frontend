
import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";

import api from "./api";
import "./App.css";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import Modal from "./components/Modal";

import { Button, Input } from "@site/designs";

interface Task {
    id: number;
    title: string;
    completed: boolean;
}

function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [showCompleted, setShowCompleted] = useState(false);
    const [searchResults, setSearchResults] = useState<Task[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);

    // fetch all
    const fetchTasks = async () => {
        try {
            const response = await api.get("/tasks");
            setTasks(response.data);
        } catch (err) {
            console.error("Failed to fetch tasks:", err);
        }
    };

    // add from modal
    const handleAdd = async (title: string) => {
        const t = title?.trim();
        if (!t) return;
        await api.post("/tasks", { title: t, completed: false });
        setModalOpen(false);
        fetchTasks();
    };

    // edit from modal
    const handleEdit = async (title: string) => {
        const t = title?.trim();
        if (!t || !editingTask) return;
        await api.put(`/tasks/${editingTask.id}`, { ...editingTask, title: t });
        setEditModalOpen(false);
        setEditingTask(null);
        fetchTasks();
    };

    // toggle completed
    const toggleComplete = async (task: Task) => {
        await api.put(`/tasks/${task.id}`, { ...task, completed: !task.completed });
        fetchTasks();
    };

    // start edit
    const startEditing = (task: Task) => {
        setEditingTask(task);
        setEditModalOpen(true);
    };

    // search
    const handleSearch = async () => {
        const q = searchQuery.trim();
        if (!q) {
            setSearchResults([]);
            return;
        }
        const response = await api.get(`/tasks/search`, { params: { title: q } });
        setSearchResults(response.data);
    };

    const handleSearchEnter = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSearch();
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const filteredTasks = showCompleted ? tasks.filter((t) => t.completed) : tasks;

    return (
        <div className="page">
            <header>
                <Header />
            </header>

            <div className="layout">
                {/* LEFT: Search */}
                <div className="left-panel">
                    <h2>Search</h2>

                    <div className="search-bar" style={{ display: "flex", gap: 8 }}>
                        <Input
                            id="searchTasks"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e: any) => setSearchQuery(e.target.value)}
                            onKeyDown={handleSearchEnter}
                            fullWidth
                        />
                        <Button onClick={handleSearch} disabled={!searchQuery.trim()}>
                            Search
                        </Button>
                    </div>


                    {searchResults.length > 0 && (
                        <div className="search-results">
                            <h3>Search Results</h3>
                            <ul>
                                {searchResults.map((task) => (
                                    <li
                                        key={task.id}
                                        className={`task-item ${task.completed ? "completed" : ""}`}
                                    >
                                        <div className="search-task-content">
                                            <span>{task.title}</span>
                                            {task.completed && <span className="done-label">Done</span>}
                                        </div>

                                        <div className="actions" style={{ display: "flex", gap: 8 }}>
                                            <Button
                                                variant={task.completed ? "secondary" : "primary"}
                                                onClick={() => toggleComplete(task)}
                                            >
                                                {task.completed ? "Undo" : "Done"}
                                            </Button>

                                            <Button
                                                variant="secondary"
                                                onClick={() => startEditing(task)}
                                                disabled={task.completed}
                                            >
                                                Edit
                                            </Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>


                <div className="right-panel">
                    <div
                        className="tasks-header"
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 8,
                        }}
                    >
                        <h1 style={{ margin: 0 }}>
                            {showCompleted ? "Completed Tasks" : "All Tasks"}
                        </h1>

                        <Button
                            variant="secondary"
                            onClick={() => setShowCompleted(!showCompleted)}
                        >
                            {showCompleted ? "Show All Tasks" : "Show Completed"}
                        </Button>
                    </div>

                    <TaskList
                        tasks={filteredTasks}
                        toggleComplete={toggleComplete}
                        startEditing={startEditing}
                    />

                    {!showCompleted && (
                        <div className="add-popup-container" style={{ marginTop: 12 }}>
                            <Button onClick={() => setModalOpen(true)}>Add Task</Button>
                        </div>
                    )}

                    <Modal
                        title="Add New Task"
                        isOpen={modalOpen}
                        onClose={() => setModalOpen(false)}
                        onSubmit={handleAdd}
                    />


                    <Modal
                        title="Edit Task"
                        isOpen={editModalOpen}
                        onClose={() => setEditModalOpen(false)}
                        onSubmit={handleEdit}
                        defaultValue={editingTask?.title || ""}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;
