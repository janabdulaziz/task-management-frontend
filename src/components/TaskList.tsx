import "../App.css";
import { Button } from "@site/designs";

interface Task {
    id: number;
    title: string;
    completed: boolean;
}

interface Props {
    tasks: Task[];
    toggleComplete: (task: Task) => void;
    startEditing: (task: Task) => void;
}

export default function TaskList({ tasks, toggleComplete, startEditing }: Props) {
    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <li key={task.id} className="task-item">
                    <div className="task-info">
                        <span>{task.title}</span>
                        {task.completed && <span className="done-label">Done</span>}
                    </div>

                    <div className="actions" style={{ display: "flex", gap: 10 }}>
                        <Button
                            variant={task.completed ? "secondary" : "primary"}
                            onClick={() => toggleComplete(task)}
                        >
                            {task.completed ? "Undo" : "Done"}
                        </Button>

                        <Button
                            variant="secondary"
                            disabled={task.completed}
                            onClick={() => startEditing(task)}
                        >
                            Edit
                        </Button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
