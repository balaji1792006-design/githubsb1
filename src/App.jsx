import { useState } from "react";
import "./App.css";

export default function App() {
  const [role, setRole] = useState("User");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login Successful");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Palmistry & Tarot Intelligence Platform</h1>
        <p>Secure Login Portal</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option>User</option>
            <option>Tarot Reader</option>
            <option>Spiritual Consultant</option>
            <option>Administrator</option>
          </select>

          <button type="submit">Login</button>
        </form>

        <hr />

        <h3>Create Account</h3>

        <form>
          <input type="text" placeholder="Full Name" required />

          <input type="email" placeholder="Email" required />

          <input type="password" placeholder="Password" required />

          <button>Create Account</button>
        </form>

        <hr />

        <button>Continue with Google (OAuth2)</button>

        <p>JWT Authentication Enabled (Backend Required)</p>
      </div>
    </div>
  );
}
