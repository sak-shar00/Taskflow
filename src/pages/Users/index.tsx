import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/app/store";
import UserForm from "./UserForm";
import { deleteUser } from "@/redux/features/usersSlice";

const UsersPage: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.users);
  const role = useSelector((state: RootState) => state.auth.user?.role);
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Users</h1>
        {role === "superadmin" && (
          <button
            onClick={() => {
              setEditUser(null);
              setShowForm(true);
            }}
            className="bg-[#547792] text-white px-4 py-2 rounded hover:bg-[#94B4C1]"
          >
            Add User
          </button>
        )}
      </div>

      {showForm && (
        <UserForm
          onClose={() => setShowForm(false)}
          editUser={editUser}
        />
      )}

      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Role</th>
            {role === "superadmin" && <th className="border px-4 py-2">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.email}</td>
              <td className="border px-4 py-2">{user.role}</td>
              {role === "superadmin" && (
                <td className="border px-4 py-2 flex gap-2">
                  <button
                    onClick={() => {
                      setEditUser(user);
                      setShowForm(true);
                    }}
                    className="px-2 py-1 bg-yellow-400 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(deleteUser(user.id))}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersPage;