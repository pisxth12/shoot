import { useState } from "react";
import { registerUser } from "../servers/Api";


export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const user = { username, email, password };
      const response = await registerUser(user);
      setMessage("Registration successful! ID: " + response.id);
    } catch (error) {
      setMessage("Error: " + error);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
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
      <button type="submit">Register</button>
      <p>{message}</p>
    </form>
  );
}
