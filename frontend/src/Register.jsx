
import { useState } from "react";

function Register({ onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [registered, setRegistered] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();
    setMessage("Creating your account...");

    try {
      const response = await fetch(
        "https://notespace-rlwl.onrender.com/api/auth/register",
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
        setMessage(data.message || "Registration failed");
        return;
      }

      setRegistered(true);
      setMessage("Account created successfully!");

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

          <p className="brand-tag">START YOUR LEARNING JOURNEY</p>

          <h1>
            Your ideas.
            <span> Your space.</span>
          </h1>

          <p className="brand-description">
            Create your personal account and keep
            your notes, thoughts, and learning organized
            in one simple place.
          </p>

          <div className="brand-bottom">
            <span>✧</span> A smarter way to manage your notes.
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-heading">
            <p className="auth-eyebrow">GET STARTED</p>
            <h2>Create your account</h2>
            <p>Join us and build your personal learning space.</p>
          </div>

          {!registered ? (
            <form onSubmit={handleRegister} className="auth-form">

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
                  placeholder="Create a password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="auth-submit">
                Create Account <span>→</span>
              </button>
            </form>
          ) : (
            <div className="auth-success">
              <div className="success-icon">✓</div>
              <h3>You're all set!</h3>
              <p>Your account has been created successfully.</p>

              <button
                className="auth-submit"
                onClick={onSwitchToLogin}
              >
                Go to Login <span>→</span>
              </button>
            </div>
          )}

          {message && (
            <p className="auth-message">{message}</p>
          )}

          {!registered && (
            <div className="auth-switch">
              Already have an account?
              <button onClick={onSwitchToLogin}>
                Sign in
              </button>
            </div>
          )}

          <p className="auth-footer">
            © 2026 Student Notes Manager
          </p>
        </div>

      </div>
    </div>
  );
}

export default Register;


