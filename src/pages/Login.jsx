
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-logo"><Sparkles /> OrbitLearn</div>
        <div className="auth-message">
          <span className="eyebrow">YOUR FUTURE STARTS HERE</span>
          <h1>Make learning your <span>superpower.</span></h1>
          <p>Explore new skills, unlock opportunities and turn your ambitions into achievements.</p>
          <div className="visual-stats">
            <div><strong>12K+</strong><span>Active learners</span></div>
            <div><strong>350+</strong><span>Expert courses</span></div>
          </div>
        </div>
        <div className="visual-footer">A smarter way to learn, every day.</div>
      </div>

      <div className="auth-form-area">
        <form className="auth-form" onSubmit={handleLogin}>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="muted">Continue your learning journey with OrbitLearn.</p>

          {location.state?.success && (
            <div className="success-message" role="status">
              {location.state.success}
            </div>
          )}
          {error && <div className="error-message">{error}</div>}

          <label>Email address</label>
          <div className="input-wrap">
            <Mail size={18} />
            <input type="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)} required />
          </div>

          <label>Password</label>
          <div className="input-wrap">
            <Lock size={18} />
            <input type="password" placeholder="Enter your password"
              value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <button className="primary-btn full-btn" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign In"} <ArrowRight size={18} />
          </button>

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Create account</Link>
          </p>
          <p className="demo-info">Demo admin: admin@orbitlearn.com / admin123</p>
        </form>
      </div>
    </div>
  );
}
