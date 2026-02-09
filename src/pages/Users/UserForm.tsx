import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "@/redux/features/usersSlice";
import type { User } from "@/redux/features/usersSlice";

interface UserFormProps {
  onClose: () => void;
  editUser?: User | null;
}

const UserForm: React.FC<UserFormProps> = ({ onClose, editUser }) => {
  const dispatch = useDispatch();

  const [name, setName] = useState(editUser?.name || "");
  const [email, setEmail] = useState(editUser?.email || "");
  const [role, setRole] = useState<User["role"]>(editUser?.role || "developer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editUser) {
      dispatch(updateUser({ ...editUser, name, email, role }));
    } else {
      dispatch(addUser({ id: Date.now().toString(), name, email, role }));
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-96"
      >
        <h2 className="text-xl font-bold mb-4">
          {editUser ? "Edit User" : "Add User"}
        </h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
          required
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value as User["role"])}
          className="w-full mb-4 p-2 border rounded"
        >
          <option value="superadmin">Superadmin</option>
          <option value="manager">Manager</option>
          <option value="developer">Developer</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded bg-[#547792] text-white"
          >
            {editUser ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;