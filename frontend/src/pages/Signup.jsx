
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, User, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      await signup(name.trim(), email.trim(), password);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Signup failed. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-logo"><Sparkles /> OrbitLearn</div>

        <div className="auth-message">
          <span className="eyebrow">START SOMETHING GREAT</span>
          <h1>Every expert was once a <span>beginner.</span></h1>
          <p>Build your skills, learn at your own pace and celebrate every milestone.</p>

          <div className="visual-stats">
            <div><strong>24/7</strong><span>Learn anytime</span></div>
            <div><strong>100%</strong><span>Your progress</span></div>
          </div>
        </div>

        <div className="visual-footer">Your next chapter begins here.</div>
      </div>

      <div className="auth-form-area">
        <form className="auth-form" onSubmit={handleSignup}>
          <span className="eyebrow">JOIN OUR COMMUNITY</span>
          <h2>Create your account</h2>
          <p className="muted">Start learning with thousands of learners.</p>

          {error && <div className="error-message">{error}</div>}

          <label>Full name</label>
          <div className="input-wrap">
            <User size={18} />
            <input
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <label>Email address</label>
          <div className="input-wrap">
            <Mail size={18} />
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="input-wrap">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>

          <button className="primary-btn full-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
