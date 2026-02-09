// src/pages/Tasks/TaskForm.tsx
import React, { useState } from "react";
import type { Task } from "@/redux/features/tasksSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
 // assuming shadcn-ui components

interface TaskFormProps {
  onSubmit: (task: Omit<Task, "id">) => void;
  initialData?: Task;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [assignedTo, setAssignedTo] = useState(initialData?.assignedTo || "developer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description, assignedTo });
    setTitle("");
    setDescription("");
    setAssignedTo("developer");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 bg-white rounded shadow">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task Title"
        required
      />
      <Input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Task Description"
        required
      />
      <Select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
        <option value="developer">Developer</option>
        <option value="manager">Manager</option>
        <option value="superadmin">Superadmin</option>
      </Select>
      <Button type="submit">Save Task</Button>
    </form>
  );
};

export default TaskForm;