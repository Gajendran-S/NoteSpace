
import { useState } from "react";

function Login({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("Logging in...");

    try {
      const response = await fetch(
        "https://notespace-rlwl.onrender.com/api/auth/login",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Invalid email or password");
        return;
      }

      onLogin(data.email, data.userId);

    } catch (error) {
      setMessage("Cannot connect to the server.");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-decoration decoration-one"></div>
      <div className="auth-decoration decoration-two"></div>

      <div className="auth-container">

        <div className="auth-brand-panel">
          <div className="brand-logo">✦</div>

          <p className="brand-tag">YOUR PERSONAL LEARNING SPACE</p>

          <h1>
            Organize your thoughts.
            <span> Achieve more.</span>
          </h1>

          <p className="brand-description">
            Keep your notes organized, capture your ideas,
            and make every learning moment count.
          </p>

          <div className="brand-bottom">
            <span>✧</span> Your ideas deserve a better space.
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-heading">
            <p className="auth-eyebrow">WELCOME BACK</p>
            <h2>Sign in to your account</h2>
            <p>Enter your details to continue your learning journey.</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">

            <div className="form-group">
              <label>Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="auth-submit">
              Sign In <span>→</span>
            </button>
          </form>

          {message && (
            <p className="auth-message">{message}</p>
          )}

          <div className="auth-switch">
            Don't have an account?
            <button onClick={onSwitchToRegister}>
              Create account
            </button>
          </div>

          <p className="auth-footer">
            © 2026 Student Notes Manager
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;

