import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Login.css";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters");
      return;
    }

    setError("");

    // Frontend demo login
    navigate("/");
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-logo">
          <h1>PAYFLOW</h1>
          <p>FinTech Payment Management</p>
        </div>

        <div className="login-heading">
          <h2>Welcome Back!</h2>
          <p>Sign in to access your dashboard.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="login-input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-input-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#forgot-password">
              Forgot Password?
            </a>
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}
        <button className="dispute-button" onClick={() => navigate("/Signup")}>
            Sign Up
        </button>
        </form>

        <div className="login-footer">
          <p>
            Secure Payment Management System
          </p>
        </div>

      </div>

    </div>
  );
}

export default Login;