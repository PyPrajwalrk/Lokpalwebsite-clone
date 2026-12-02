import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import TopBar from "../../components/TopBar/TopBar";
import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import lokpalLogo from "../../assets/lokpal_logo.webp";

import "./ComplaintAcknowledgement.css";

// Barcode-style graphic: bar widths come from the characters of the
// acknowledgement number, so each number gives a different pattern.
// (Decorative - it is not a scannable Code-128 barcode.)
function Barcode({ value }) {
    const bars = useMemo(() => {
        const text = `ACK${value}`;
        const out = [];
        let x = 0;
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            for (let b = 0; b < 6; b++) {
                const w = ((code >> b) & 1) + 1 + (b % 2);
                if (b % 2 === 0) out.push({ x, w });
                x += w;
            }
            x += 2;
        }
        return { out, width: x };
    }, [value]);

    return (
        <svg
            className="ack-barcode"
            viewBox={`0 0 ${bars.width} 60`}
            preserveAspectRatio="none"
            aria-hidden="true"
        >
            {bars.out.map((b, i) => (
                <rect key={i} x={b.x} y="0" width={b.w} height="60" fill="#111" />
            ))}
        </svg>
    );
}

function formatDateTime(iso) {
    const d = new Date(iso);
    const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    return `${date}, ${time}`;
}

function ComplaintAcknowledgement() {
    const location = useLocation();
    const navigate = useNavigate();
    const complaint = location.state?.complaint;

    const [showDetails, setShowDetails] = useState(false);

    // Lets the print CSS hide everything except the slip on this page only
    useEffect(() => {
        document.body.classList.add("printing-ack");
        return () => document.body.classList.remove("printing-ack");
    }, []);

    // Opened directly (no submitted complaint): go to the form
    if (!complaint) {
        return <Navigate to="/efiling" replace />;
    }

    const detailRows = [
        ["Complainant", complaint.fullName],
        ["Mobile", complaint.mobile],
        ["Email", complaint.email || "—"],
        ["ID Proof", `${complaint.idType} – ${complaint.idNumber}`],
        ["Address", complaint.address],
        ["Government Person", complaint.personName],
        ["Designation", complaint.designation],
        ["Department / Office", complaint.department],
        ["Reason", complaint.reason],
        ["Summary", complaint.summary],
        ["Detailed Allegation", complaint.detail],
        [
            "Documents",
            complaint.documents.length
                ? complaint.documents.map((d) => d.name).join(", ")
                : "None attached",
        ],
    ];

    return (
        <>
            <TopBar />
            <Header />
            <Navbar />

            <main className="ack-page">
                <div className="ack-wrap">
                    <h1 className="ack-success">✔ Complaint submitted successfully</h1>

                    <section className="ack-slip" aria-label="Complaint Acknowledgement">
                        <div className="ack-brand">
                            <img src={lokpalLogo} alt="Lokpal of India logo" />
                            <div className="ack-brand-text">
                                <h2>LOKPAL OF INDIA</h2>
                                <p>भारत के लोकपाल</p>
                            </div>
                        </div>

                        <div className="ack-heading"><span>Complaint Acknowledgement</span></div>

                        <dl className="ack-rows">
                            <div>
                                <dt>Acknowledgement No.</dt>
                                <dd className="ack-no">{complaint.ackNo}</dd>
                            </div>
                            <div>
                                <dt>Date &amp; Time</dt>
                                <dd>{formatDateTime(complaint.submittedAt)}</dd>
                            </div>
                            <div>
                                <dt>Subject</dt>
                                <dd>{complaint.subject}</dd>
                            </div>
                        </dl>

                        <div className="ack-stamp" aria-hidden="true">
                            <span>Acknowledgement<br />Number</span>
                        </div>

                        <div className="ack-bar">
                            <Barcode value={complaint.ackNo} />
                            <strong>ACK{complaint.ackNo}</strong>
                        </div>
                    </section>

                    <div className="ack-actions">
                        <button type="button" className="ack-btn-primary" onClick={() => window.print()}>
                            🖨 Print Acknowledgement
                        </button>
                        <button type="button" className="ack-btn-outline" onClick={() => setShowDetails((s) => !s)}>
                            {showDetails ? "Hide Complaint Details" : "View Complaint Details"}
                        </button>
                        <button type="button" className="ack-btn-outline"
                            onClick={() => navigate("/efiling", { replace: true })}>
                            + New Complaint
                        </button>
                    </div>

                    {showDetails && (
                        <section className="ack-details">
                            <h3>Complaint Details</h3>
                            <table>
                                <tbody>
                                    {detailRows.map(([label, value]) => (
                                        <tr key={label}>
                                            <th>{label}</th>
                                            <td>{value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>
                    )}

                    <p className="ack-note">
                        This is a frontend demonstration acknowledgement, not an official Lokpal record.{" "}
                        <Link to="/">Back to Home</Link>
                    </p>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default ComplaintAcknowledgement;
