// src/pages/Tasks/index.tsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/app/store";
import { addTask, editTask, deleteTask, Task } from "@/redux/features/tasksSlice";
import TaskForm from "./TaskForm";
import { Button } from "@/components/ui/button"; // shadcn ui

const TasksPage: React.FC = () => {
  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleAddEditTask = (taskData: Omit<Task, "id">) => {
    if (editingTask) {
      dispatch(editTask({ ...taskData, id: editingTask.id }));
    } else {
      const newId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
      dispatch(addTask({ ...taskData, id: newId }));
    }
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>
      {user?.role === "superadmin" && (
        <Button onClick={() => setShowForm(true)}>Add Task</Button>
      )}

      {showForm && (
        <TaskForm
          initialData={editingTask || undefined}
          onSubmit={handleAddEditTask}
        />
      )}

      <table className="min-w-full mt-4 bg-white rounded shadow">
        <thead className="bg-[#213448] text-white">
          <tr>
            <th className="p-2">Title</th>
            <th className="p-2">Description</th>
            <th className="p-2">Assigned To</th>
            {user?.role === "superadmin" && <th className="p-2">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id} className="border-b">
              <td className="p-2">{t.title}</td>
              <td className="p-2">{t.description}</td>
              <td className="p-2">{t.assignedTo}</td>
              {user?.role === "superadmin" && (
                <td className="p-2 flex gap-2">
                  <Button size="sm" onClick={() => { setEditingTask(t); setShowForm(true); }}>Edit</Button>
                  <Button size="sm" variant="destructive" onClick={() => dispatch(deleteTask(t.id))}>
                    Delete
                  </Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TasksPage;