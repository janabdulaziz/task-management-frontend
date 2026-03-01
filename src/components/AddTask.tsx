import { Input, Button } from "@site/designs";

function AddTask({
                     newTask,
                     setNewTask,
                     editingTask,
                     addTask,
                     saveEdit,
                 }: {
    newTask: string;
    setNewTask: (value: string) => void;
    editingTask: any;
    addTask: () => void;
    saveEdit: () => void;
}) {
    return (
        <div className="add-section" style={{ display: "flex", gap: 8 }}>
            <Input
                id="task-input"
                placeholder={editingTask ? "Edit task..." : "Add new task..."}
                value={newTask}
                onChange={(e: any) => setNewTask(e.target.value)}
                fullWidth
            />

            <Button onClick={editingTask ? saveEdit : addTask} variant="primary">
                {editingTask ? "Save" : "Add"}
            </Button>
        </div>
    );
}

export default AddTask;
