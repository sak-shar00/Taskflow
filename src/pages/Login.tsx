import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "@/redux/features/authSlice";
import { useNavigate } from "react-router-dom";

// ShadCN UI components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<"superadmin" | "manager" | "developer">(
    "superadmin"
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return alert("Enter username");

    dispatch(login({ name: username, role }));
    navigate("/app/dashboard");
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-[#EAE0CF]">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96 flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-center text-[#213448]">
          TaskFlow Login
        </h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <Select onValueChange={(val) => setRole(val as any)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="superadmin">SuperAdmin</SelectItem>
              <SelectItem value="manager">Manager</SelectItem>
              <SelectItem value="developer">Developer</SelectItem>
            </SelectContent>
          </Select>

          <Button className="bg-[#547792] hover:bg-[#94B4C1]" type="submit">
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;