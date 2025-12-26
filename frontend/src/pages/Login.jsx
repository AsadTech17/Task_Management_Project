import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("company");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password, role);
      navigate(role === "company" ? "/admin" : "/employee");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <div className="flex mb-4">
          <button
            onClick={() => setRole("company")}
            className={`w-1/2 p-2 ${
              role === "company" ? "bg-slate-900 text-white" : "border"
            }`}
          >
            Company
          </button>
          <button
            onClick={() => setRole("employee")}
            className={`w-1/2 p-2 ${
              role === "employee" ? "bg-slate-900 text-white" : "border"
            }`}
          >
            Employee
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Email"
            className="w-full border p-2 rounded"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full bg-slate-900 text-white py-2 rounded">
            Login
          </button>
        </form>
        <p className="text-sm text-center text-slate-600 mt-4">
          New company?
          <Link
            to="/signup"
            className="text-slate-900 font-medium ml-1 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
