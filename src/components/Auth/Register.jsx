import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import "./Register.css";

// Sample districts (demo). Add more states / districts as needed.
const STATES = {
    "Delhi": ["Central Delhi", "New Delhi", "South Delhi", "South West Delhi", "North Delhi", "East Delhi", "West Delhi"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane"],
    "Karnataka": ["Bengaluru Urban", "Mysuru", "Mangaluru", "Hubballi-Dharwad"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
    "Uttar Pradesh": ["Lucknow", "Kanpur Nagar", "Varanasi", "Agra", "Gautam Buddha Nagar"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    "West Bengal": ["Kolkata", "Howrah", "Darjeeling", "North 24 Parganas"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
};

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function newCaptcha() {
    let code = "";
    for (let i = 0; i < 5; i++) {
        code += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)];
    }
    return code;
}

const EMPTY = {
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    state: "",
    district: "",
    pin: "",
    address: "",
    captcha: "",
};

function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [captchaCode, setCaptchaCode] = useState(newCaptcha);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const setField = (name, value) => {
        setForm((f) => ({ ...f, [name]: value }));
        // Clear the error of the field being edited
        setErrors((e) => ({ ...e, [name]: undefined }));
    };

    const handleChange = (e) => setField(e.target.name, e.target.value);

    // Only digits for mobile / PIN
    const handleDigits = (max) => (e) =>
        setField(e.target.name, e.target.value.replace(/\D/g, "").slice(0, max));

    // Changing the state resets the district
    const handleState = (e) => {
        setForm((f) => ({ ...f, state: e.target.value, district: "" }));
        setErrors((er) => ({ ...er, state: undefined, district: undefined }));
    };

    const refreshCaptcha = () => {
        setCaptchaCode(newCaptcha());
        setField("captcha", "");
    };

    const validate = () => {
        const e = {};
        if (!form.fullName.trim()) e.fullName = "Full name is required.";
        if (!form.email.trim()) e.email = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
            e.email = "Enter a valid email address.";
        if (!form.mobile) e.mobile = "Mobile number is required.";
        else if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a 10 digit mobile number.";
        if (!form.password) e.password = "Password is required.";
        else if (form.password.length < 8) e.password = "Password must be at least 8 characters.";
        if (!form.confirmPassword) e.confirmPassword = "Please confirm your password.";
        else if (form.confirmPassword !== form.password) e.confirmPassword = "Passwords do not match.";
        if (!form.state) e.state = "Select a state.";
        if (!form.district) e.district = "Select a district.";
        if (!form.pin) e.pin = "PIN code is required.";
        else if (!/^\d{6}$/.test(form.pin)) e.pin = "Enter a 6 digit PIN code.";
        if (!form.address.trim()) e.address = "Address is required.";
        if (!form.captcha.trim()) e.captcha = "Enter the captcha.";
        else if (form.captcha.trim().toUpperCase() !== captchaCode)
            e.captcha = "Captcha does not match.";
        return e;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        setMessage(null);

        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        setLoading(true);
        // eslint-disable-next-line no-unused-vars
        const { confirmPassword, captcha, ...data } = form;
        const result = await register({ ...data, fullName: data.fullName.trim() });

        if (!result.ok) {
            setLoading(false);
            setMessage({ type: "error", text: result.message });
            if (result.message.includes("email")) setErrors({ email: result.message });
            if (result.message.includes("mobile")) setErrors({ mobile: result.message });
            refreshCaptcha();
            return;
        }

        setMessage({
            type: "success",
            text: "Registration successful! Redirecting to Login...",
        });
        setTimeout(() => navigate("/login"), 1500);
    };

    // One labelled field with icon and error text
    const field = (name, label, icon, input) => (
        <div className="reg-field">
            <span className="reg-icon" aria-hidden="true">{icon}</span>
            <div className="reg-field-main">
                <label htmlFor={`reg-${name}`}>
                    {label} <span className="req">*</span>
                </label>
                {input}
                {errors[name] && <span className="auth-error">{errors[name]}</span>}
            </div>
        </div>
    );

    const districts = form.state ? STATES[form.state] : [];

    return (
        <div className="reg-page">
            <div className="reg-title">
                <h1>👤+ Create Your Account</h1>
                <p>Register to file a complaint, track its status and access e-Filing services of Lokpal of India.</p>
            </div>

            <div className="reg-grid">
                <div className="auth-card">
                    <div className="auth-card-head">
                        <span aria-hidden="true">👤</span>
                        <h2>Register</h2>
                    </div>

                    <form className="auth-card-body" onSubmit={handleSubmit} noValidate>
                        {message && (
                            <div className={`auth-alert auth-alert-${message.type}`} role="alert">
                                {message.text}
                            </div>
                        )}

                        <div className="reg-fields">
                            {field("fullName", "Full Name", "👤",
                                <input id="reg-fullName" name="fullName" type="text" placeholder="Enter full name"
                                    autoComplete="name" value={form.fullName} onChange={handleChange} />)}

                            {field("email", "Email", "✉",
                                <input id="reg-email" name="email" type="email" placeholder="Enter email address"
                                    autoComplete="email" value={form.email} onChange={handleChange} />)}

                            {field("mobile", "Mobile Number", "📞",
                                <input id="reg-mobile" name="mobile" type="tel" inputMode="numeric"
                                    placeholder="Enter 10 digit mobile number" autoComplete="tel"
                                    value={form.mobile} onChange={handleDigits(10)} />)}

                            {field("password", "Password", "🔒",
                                <div className="reg-with-eye">
                                    <input id="reg-password" name="password" type={showPassword ? "text" : "password"}
                                        placeholder="Enter password" autoComplete="new-password"
                                        value={form.password} onChange={handleChange} />
                                    <button type="button" className="auth-eye" onClick={() => setShowPassword((s) => !s)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}>
                                        {showPassword ? "🙈" : "👁"}
                                    </button>
                                </div>)}

                            {field("confirmPassword", "Confirm Password", "🔒",
                                <div className="reg-with-eye">
                                    <input id="reg-confirmPassword" name="confirmPassword" type={showConfirm ? "text" : "password"}
                                        placeholder="Re-enter password" autoComplete="new-password"
                                        value={form.confirmPassword} onChange={handleChange} />
                                    <button type="button" className="auth-eye" onClick={() => setShowConfirm((s) => !s)}
                                        aria-label={showConfirm ? "Hide password" : "Show password"}>
                                        {showConfirm ? "🙈" : "👁"}
                                    </button>
                                </div>)}

                            {field("state", "State", "📍",
                                <select id="reg-state" name="state" value={form.state} onChange={handleState}>
                                    <option value="">Select State</option>
                                    {Object.keys(STATES).map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>)}

                            {field("district", "District", "🏛",
                                <select id="reg-district" name="district" value={form.district}
                                    onChange={handleChange} disabled={!form.state}>
                                    <option value="">Select District</option>
                                    {districts.map((d) => (
                                        <option key={d} value={d}>{d}</option>
                                    ))}
                                </select>)}

                            {field("pin", "PIN Code", "✉",
                                <input id="reg-pin" name="pin" type="text" inputMode="numeric"
                                    placeholder="Enter 6 digit PIN code" value={form.pin}
                                    onChange={handleDigits(6)} />)}

                            <div className="reg-wide">
                                {field("address", "Address", "🏠",
                                    <textarea id="reg-address" name="address" rows="2"
                                        placeholder="Enter complete address" value={form.address}
                                        onChange={handleChange} />)}
                            </div>
                        </div>

                        <div className="reg-captcha">
                            <div className="reg-captcha-box">
                                <span className="reg-captcha-code" aria-label="Captcha code">{captchaCode}</span>
                                <button type="button" className="reg-refresh" onClick={refreshCaptcha}
                                    aria-label="Refresh captcha">⟳</button>
                            </div>
                            <div className="reg-captcha-input">
                                <input name="captcha" type="text" placeholder="Enter captcha"
                                    aria-label="Captcha" autoComplete="off" value={form.captcha}
                                    onChange={handleChange} />
                                {errors.captcha && <span className="auth-error">{errors.captcha}</span>}
                            </div>
                        </div>

                        <button type="submit" className="auth-btn-primary" disabled={loading}>
                            {loading ? "Registering..." : "👤+ Register"}
                        </button>

                        <p className="reg-login-line">
                            Already have an account? <Link to="/login" className="auth-link">Login</Link>
                        </p>
                    </form>
                </div>

                <aside className="auth-side">
                    <div className="auth-side-art" aria-hidden="true">💻✅</div>
                    <h2>Why Register?</h2>
                    <ul>
                        <li>File a complaint online (e-Filing)</li>
                    </ul>
                </aside>
            </div>
        </div>
    );
}

export default Register;
