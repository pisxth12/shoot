import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true); // true = login, false = register
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");

  const navigate = useNavigate()
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (isLogin) {
        
        const res = await axios.post("http://localhost:8080/api/auth/login", {
          email: form.email,
          password: form.password,
        });
        setMessage("✅ " + res.data.message);
        navigate("/")

        const userRole = res.data.role;

        console.log(userRole);
        
        if(userRole==="ADMIN"){
          navigate("/seth_Is_An_admin");
        }else{
          navigate("/")
        }

      } else {
        // Register
        if (form.password !== form.confirmPassword) {
          setMessage("❌ Password and confirm password do not match");
          return;
        }

        const res = await axios.post("http://localhost:8080/api/users", {
          username: form.username,
          email: form.email,
          password: form.password,
          role: "USER",
        });
        setMessage("✅ " + res.data.message || "User registered successfully");
        setIsLogin(true); // switch to login after register
      }
    } catch (err) {
      if (err.response) {
        setMessage("❌ " + err.response.data);
      } else {
        setMessage("❌ " + err.message);
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-6 space-x-4">
          <button
            className={`px-4 py-2 ${isLogin ? "bg-pinkSHOOT text-white" : "bg-gray-200"}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`px-4 py-2 ${!isLogin ? "bg-pinkSHOOT text-white" : "bg-gray-200"}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {message && <p className="text-center mb-4">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {!isLogin && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
          <button
            type="submit"
            className={`w-full py-2 ${isLogin ? "bg-pinkSHOOT hover:bg-green-700" : "bg-pinkSHOOT hover:bg-blue-700"} text-white rounded-lg transition duration-200`}
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
