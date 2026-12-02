import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import "./Login.css";

function Login() {
    const { login, isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Where to go after login (set by the protected route), default e-Filing
    const redirectTo = location.state?.from || "/efiling";

    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState(null); // { type, text }
    const [loading, setLoading] = useState(false);

    // Already logged in: nothing to do here (but not mid-login, which has its own redirect)
    if (isLoggedIn && !loading) {
        return <Navigate to={redirectTo} replace />;
    }

    const validate = () => {
        const e = {};
        if (!identifier.trim()) e.identifier = "User ID / Email is required.";
        if (!password) e.password = "Password is required.";
        return e;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        setMessage(null);

        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        setLoading(true);
        const result = await login(identifier, password, remember);

        if (!result.ok) {
            setLoading(false);
            setMessage({ type: "error", text: result.message });
            return;
        }

        setMessage({ type: "success", text: "Login successful. Redirecting..." });
        setTimeout(() => navigate(redirectTo, { replace: true }), 700);
    };

    const handleForgot = (ev) => {
        ev.preventDefault();
        setMessage({
            type: "info",
            text: "Password reset is not available in this demo. Please register a new account with a different email.",
        });
    };

    return (
        <div className="auth-login-grid">
            <div className="auth-card">
                <div className="auth-card-head">
                    <span aria-hidden="true">👤</span>
                    <h1>Login to Lokpal of India</h1>
                </div>

                <form className="auth-card-body" onSubmit={handleSubmit} noValidate>
                    <p className="auth-sub">Access e-Filing and other online services.</p>

                    {message && (
                        <div className={`auth-alert auth-alert-${message.type}`} role="alert">
                            {message.text}
                        </div>
                    )}

                    <div className="auth-field">
                        <div className={`auth-input-row ${errors.identifier ? "has-error" : ""}`}>
                            <span className="auth-input-icon" aria-hidden="true">✉</span>
                            <input
                                type="text"
                                placeholder="User ID / Email *"
                                aria-label="User ID or Email"
                                autoComplete="username"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                            />
                        </div>
                        {errors.identifier && <span className="auth-error">{errors.identifier}</span>}
                    </div>

                    <div className="auth-field">
                        <div className={`auth-input-row ${errors.password ? "has-error" : ""}`}>
                            <span className="auth-input-icon" aria-hidden="true">🔒</span>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password *"
                                aria-label="Password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="auth-eye"
                                onClick={() => setShowPassword((s) => !s)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? "🙈" : "👁"}
                            </button>
                        </div>
                        {errors.password && <span className="auth-error">{errors.password}</span>}
                    </div>

                    <div className="auth-row-between">
                        <label className="auth-check">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            Remember Me
                        </label>
                        <a href="#forgot" className="auth-link" onClick={handleForgot}>
                            Forgot Password?
                        </a>
                    </div>

                    <button type="submit" className="auth-btn-primary" disabled={loading}>
                        {loading ? "Please wait..." : "➜ Login"}
                    </button>

                    <div className="auth-or"><span>OR</span></div>

                    <Link to="/register" className="auth-btn-outline">
                        👤+ Create New Account (Register)
                    </Link>
                </form>
            </div>

            <aside className="auth-side">
                <div className="auth-side-art" aria-hidden="true">💻🔒</div>
                <h2>New to Lokpal of India?</h2>
                <p>Register to file a complaint online (e-Filing) with Lokpal of India.</p>
                <ul>
                    <li>File a complaint online (e-Filing)</li>
                    <li>Secure and easy registration</li>
                </ul>
            </aside>
        </div>
    );
}

export default Login;
