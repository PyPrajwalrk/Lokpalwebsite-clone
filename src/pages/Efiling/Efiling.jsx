import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import TopBar from "../../components/TopBar/TopBar";
import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import {
    generateAcknowledgementNumber,
    saveComplaint,
} from "../../utils/acknowledgementGenerator";

import "./Efiling.css";

const SUMMARY_MAX = 500;
const DETAIL_MAX = 2000;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB per file
const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const ID_TYPES = ["Aadhaar Card", "Voter ID", "Driving Licence", "Passport", "PAN Card"];
const REASONS = [
    "Misuse of power",
    "Bribery / Corruption",
    "Disproportionate assets",
    "Abuse of official position",
    "Other",
];

const EMPTY = {
    fullName: "",
    mobile: "",
    email: "",
    idType: "",
    idNumber: "",
    address: "",
    personName: "",
    designation: "",
    department: "",
    reason: "",
    subject: "",
    summary: "",
    detail: "",
};

function formatSize(bytes) {
    return bytes < 1024 * 1024
        ? `${Math.max(1, Math.round(bytes / 1024))} KB`
        : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function Efiling() {
    const navigate = useNavigate();
    const fileInput = useRef(null);

    const [form, setForm] = useState(EMPTY);
    const [files, setFiles] = useState([]);
    const [errors, setErrors] = useState({});
    const [fileError, setFileError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
        setErrors((er) => ({ ...er, [name]: undefined }));
    };

    const handleMobile = (e) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 10);
        setForm((f) => ({ ...f, mobile: value }));
        setErrors((er) => ({ ...er, mobile: undefined }));
    };

    // ---- Files ----
    const handleFiles = (e) => {
        const picked = Array.from(e.target.files);
        const problems = [];
        const accepted = [];

        picked.forEach((file) => {
            if (!ALLOWED_TYPES.includes(file.type)) {
                problems.push(`${file.name}: only PDF, JPG, JPEG or PNG allowed.`);
            } else if (file.size > MAX_FILE_SIZE) {
                problems.push(`${file.name}: larger than 5 MB.`);
            } else if (files.some((f) => f.name === file.name && f.size === file.size)) {
                problems.push(`${file.name}: already added.`);
            } else {
                accepted.push(file);
            }
        });

        setFiles((prev) => [...prev, ...accepted]);
        setFileError(problems.join(" "));
        e.target.value = ""; // allows choosing the same file again later
    };

    const removeFile = (index) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
        setFileError("");
    };

    // ---- Validation ----
    const validate = () => {
        const e = {};
        if (!form.fullName.trim()) e.fullName = "Full name is required.";
        if (!form.mobile) e.mobile = "Mobile number is required.";
        else if (!/^[6-9]\d{9}$/.test(form.mobile))
            e.mobile = "Enter a valid 10 digit Indian mobile number.";
        if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
            e.email = "Enter a valid email address.";
        if (!form.idType) e.idType = "Select an ID proof type.";
        if (!form.idNumber.trim()) e.idNumber = "ID proof number is required.";
        if (!form.address.trim()) e.address = "Address is required.";

        if (!form.personName.trim()) e.personName = "Name of the government person is required.";
        if (!form.designation.trim()) e.designation = "Post / designation is required.";
        if (!form.department.trim()) e.department = "Department / office is required.";
        if (!form.reason) e.reason = "Select a reason for the complaint.";

        if (!form.subject.trim()) e.subject = "Complaint subject is required.";
        if (!form.summary.trim()) e.summary = "Complaint summary is required.";
        else if (form.summary.length > SUMMARY_MAX)
            e.summary = `Summary can be at most ${SUMMARY_MAX} characters.`;
        if (!form.detail.trim()) e.detail = "Detailed allegation is required.";
        else if (form.detail.length > DETAIL_MAX)
            e.detail = `Allegation can be at most ${DETAIL_MAX} characters.`;
        return e;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();

        const e = validate();
        setErrors(e);

        if (Object.keys(e).length > 0) {
            // Bring the first invalid field into view
            const first = document.querySelector(".ef-invalid");
            first?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        setSubmitting(true);

        // Valid: only now is a number issued
        const ackNo = generateAcknowledgementNumber();
        const submittedAt = new Date().toISOString();

        const complaint = {
            ...form,
            ackNo,
            submittedAt,
            documents: files.map((f) => ({ name: f.name, size: f.size })),
        };
        saveComplaint(complaint);

        navigate("/efiling/acknowledgement", { state: { complaint } });
    };

    const handleReset = () => {
        setForm(EMPTY);
        setFiles([]);
        setErrors({});
        setFileError("");
    };

    // Field wrapper: icon + label + control + error
    const row = (name, label, icon, control, required = false) => (
        <div className={`ef-field ${errors[name] ? "ef-invalid" : ""}`}>
            <span className="ef-icon" aria-hidden="true">{icon}</span>
            <div className="ef-field-main">
                <label htmlFor={`ef-${name}`}>
                    {label} {required && <span className="req">*</span>}
                </label>
                {control}
                {errors[name] && <span className="ef-error">{errors[name]}</span>}
            </div>
        </div>
    );

    const input = (name, placeholder, extra = {}) => (
        <input
            id={`ef-${name}`}
            name={name}
            type="text"
            placeholder={placeholder}
            value={form[name]}
            onChange={handleChange}
            {...extra}
        />
    );

    return (
        <>
            <TopBar />
            <Header />
            <Navbar />

            <div className="ef-breadcrumb">
                <div className="ef-container">
                    <Link to="/">Home</Link>
                    <span className="ef-sep">›</span>
                    <span>e-Filing</span>
                    <span className="ef-sep">›</span>
                    <strong>File Complaint</strong>
                </div>
            </div>

            <main className="efiling-page">
                <div className="ef-container">
                    <div className="ef-title">
                        <h1>e-Filing – File a Complaint</h1>
                        <p>
                            Submit a complaint of corruption against a public servant under
                            the jurisdiction of the Lokpal of India.
                        </p>
                    </div>

                    <div className="ef-layout">
                        <form className="ef-form" onSubmit={handleSubmit} noValidate>
                            {/* 1 */}
                            <section className="ef-section">
                                <h2>👤 1. Complainant Details</h2>
                                <div className="ef-body ef-grid">
                                    {row("fullName", "Full Name", "👤",
                                        input("fullName", "Enter your full name", { autoComplete: "name" }), true)}
                                    {row("mobile", "Mobile Number", "📞",
                                        input("mobile", "Enter 10 digit mobile number", {
                                            type: "tel", inputMode: "numeric", autoComplete: "tel",
                                            onChange: handleMobile,
                                        }), true)}
                                    {row("email", "Email", "✉",
                                        input("email", "Enter email address", { type: "email", autoComplete: "email" }))}
                                    {row("idType", "ID Proof Type", "🏷",
                                        <select id="ef-idType" name="idType" value={form.idType} onChange={handleChange}>
                                            <option value="">Select ID Proof</option>
                                            {ID_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                                        </select>, true)}
                                    {row("idNumber", "ID Proof Number", "🪪",
                                        input("idNumber", "Enter ID proof number"), true)}
                                    <div className="ef-wide">
                                        {row("address", "Address", "🏠",
                                            <textarea id="ef-address" name="address" rows="3"
                                                placeholder="Enter your complete address"
                                                value={form.address} onChange={handleChange} />, true)}
                                    </div>
                                </div>
                            </section>

                            {/* 2 */}
                            <section className="ef-section">
                                <h2>👥 2. Complaint Against Government Person</h2>
                                <div className="ef-body ef-grid">
                                    {row("personName", "Name of Government Person", "👤",
                                        input("personName", "Enter name of the person"), true)}
                                    {row("designation", "Post / Designation", "💼",
                                        input("designation", "Enter post / designation"), true)}
                                    {row("department", "Department / Office", "🏢",
                                        input("department", "Enter department / office"), true)}
                                    {row("reason", "Reason for Complaint", "☰",
                                        <select id="ef-reason" name="reason" value={form.reason} onChange={handleChange}>
                                            <option value="">Select reason for complaint</option>
                                            {REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
                                        </select>, true)}
                                </div>
                            </section>

                            {/* 3 */}
                            <section className="ef-section">
                                <h2>📄 3. Complaint Details</h2>
                                <div className="ef-body">
                                    {row("subject", "Complaint Subject", "📄",
                                        input("subject", "Enter brief subject (e.g. Misuse of power, Bribery, etc.)"), true)}
                                    {row("summary", "Complaint Summary", "✎",
                                        <>
                                            <textarea id="ef-summary" name="summary" rows="3"
                                                maxLength={SUMMARY_MAX}
                                                placeholder="Briefly describe your complaint (up to 500 characters)"
                                                value={form.summary} onChange={handleChange} />
                                            <span className="ef-counter">{form.summary.length} / {SUMMARY_MAX}</span>
                                        </>, true)}
                                    {row("detail", "Detailed Allegation / Complaint", "☷",
                                        <>
                                            <textarea id="ef-detail" name="detail" rows="6"
                                                maxLength={DETAIL_MAX}
                                                placeholder="Enter complete details of the allegation (up to 2000 characters)"
                                                value={form.detail} onChange={handleChange} />
                                            <span className="ef-counter">{form.detail.length} / {DETAIL_MAX}</span>
                                        </>, true)}
                                </div>
                            </section>

                            {/* 4 */}
                            <section className="ef-section">
                                <h2>📎 4. Supporting Documents (Optional)</h2>
                                <div className="ef-body">
                                    <div className="ef-upload">
                                        <span className="ef-icon" aria-hidden="true">☁</span>
                                        <div className="ef-upload-main">
                                            <input
                                                ref={fileInput}
                                                id="ef-files"
                                                type="file"
                                                multiple
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                onChange={handleFiles}
                                                aria-label="Supporting documents"
                                            />
                                            <span className="ef-hint">
                                                Allowed: PDF, JPG, PNG | Max size: 5 MB each (multiple files allowed)
                                            </span>
                                        </div>
                                    </div>
                                    {fileError && <span className="ef-error">{fileError}</span>}
                                    {files.length > 0 && (
                                        <ul className="ef-files">
                                            {files.map((f, i) => (
                                                <li key={`${f.name}-${f.size}`}>
                                                    <span>📎 {f.name} <em>({formatSize(f.size)})</em></span>
                                                    <button type="button" onClick={() => removeFile(i)}
                                                        aria-label={`Remove ${f.name}`}>✕</button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </section>

                            <div className="ef-actions">
                                <button type="button" className="ef-btn-outline" onClick={handleReset}>
                                    ⟳ Reset Form
                                </button>
                                <button type="submit" className="ef-btn-primary" disabled={submitting}>
                                    {submitting ? "Submitting..." : "➤ Submit Complaint"}
                                </button>
                            </div>
                        </form>

                        <aside className="ef-side">
                            <div className="ef-card">
                                <h3>📋 Complaint Filing Process</h3>
                                <ol className="ef-steps">
                                    <li><strong>Fill Complainant Details</strong><span>Provide your personal and contact information.</span></li>
                                    <li><strong>Provide Official Details</strong><span>Enter details of the public servant.</span></li>
                                    <li><strong>Write Your Complaint</strong><span>Give a clear and specific description.</span></li>
                                    <li><strong>Upload Documents (Optional)</strong><span>Attach relevant supporting documents.</span></li>
                                    <li><strong>Submit Complaint</strong><span>Get an Acknowledgement Number after submission.</span></li>
                                </ol>
                            </div>

                            <div className="ef-card">
                                <h3>ⓘ Important Information</h3>
                                <ul className="ef-ticks">
                                    <li>File complaints only for matters under the jurisdiction of the Lokpal of India.</li>
                                    <li>Provide accurate and true information.</li>
                                    <li>Attach relevant documents, if available.</li>
                                    <li>False or frivolous complaints may attract legal consequences.</li>
                                </ul>
                            </div>

                            <div className="ef-card">
                                <h3>📞 Helpline</h3>
                                <p>For any assistance related to e-Filing, contact the Complaint Section:</p>
                                <p className="ef-phone">📞 011-26125013</p>
                                <p><strong>Mon – Fri :</strong> 09:30 AM – 06:00 PM<br />(Except Government Holidays)</p>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default Efiling;
