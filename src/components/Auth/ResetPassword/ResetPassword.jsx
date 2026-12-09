import React, { useState } from "react";
import { FiLock, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import "../Login/Login.css";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ResetPassword as ResetPasswordRequest } from "../../../services/AuthService";
import { toast } from "react-toastify";
import logo from "../../../image/image.png";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await ResetPasswordRequest(token, password);
      setDone(true);
      toast.success("Password reset successfully.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "This reset link is invalid or has expired.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <Link to="/" className="auth-logo">
          <img src={logo} alt="Art Corner logo" />
          <span>Art Corner</span>
        </Link>

        <h2>Choose a new password</h2>
        <p>Pick something secure that you haven't used before.</p>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <div className="auth-card-logo">
            <img src={logo} alt="Art Corner logo" />
            <span>Art Corner</span>
          </div>

          <h1>Reset Password</h1>

          {!token ? (
            <div className="reset-sent">
              <FiAlertCircle className="reset-sent-icon" />
              <p>
                This reset link is missing its token. Please use the link
                from your email, or request a new one.
              </p>
            </div>
          ) : done ? (
            <div className="reset-sent">
              <FiCheckCircle className="reset-sent-icon" />
              <p>
                Your password has been reset. Redirecting you to login...
              </p>
            </div>
          ) : (
            <>
              <p className="auth-subtitle">
                Enter a new password for your account.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label>New Password</label>
                  <div className="input-box">
                    <FiLock className="icon" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Confirm Password</label>
                  <div className="input-box">
                    <FiLock className="icon" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </>
          )}

          <div className="register-link">
            <p>
              Remembered your password? <Link to="/login">Login</Link>
            </p>
          </div>

          <Link className="link-home" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
