import { useState } from "react";
import { loginUser } from "../servers/Api";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = { email, password };
      const response = await loginUser(user);
      setMessage("Welcome, " + response.username + "!");
    } catch (error) {
      setMessage("Error: " + error);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
      <p>{message}</p>
    </form>
  );
}
