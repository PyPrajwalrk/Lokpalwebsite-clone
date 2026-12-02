import { Link } from "react-router-dom";
import "./ComplaintSection.css";

// White line icons shown inside the navy circles
const icons = {
    lodge: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <rect x="11" y="9" width="26" height="33" rx="3" />
            <path d="M18 9V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
            <path d="m16 20 2 2 4-4M16 28l2 2 4-4M16 36l2 2 4-4" />
            <path d="M26 20h7M26 28h7M26 36h7" />
        </svg>
    ),
    status: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 42H12a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h15l9 9v8" />
            <path d="M27 6v9h9" />
            <path d="M16 20h8M16 27h6M16 34h6" />
            <circle cx="33" cy="33" r="6" />
            <path d="m37.5 37.5 5 5" />
        </svg>
    ),
    format: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M12 6h17l9 9v27H12z" />
            <path d="M29 6v9h9" />
            <path d="M16 22h13M24 30v9M20 35l4 4 4-4" />
        </svg>
    ),
    info: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="17" />
            <path d="M24 22v11" />
            <circle cx="24" cy="15.5" r="1" />
        </svg>
    )
};

const complaints = [
    {
        title: "Lodge Online Complaint",
        text: "File your complaint online through the e-Filing portal.",
        button: "File Now",
        to: "/complaint/lodge",
        icon: icons.lodge,
        accent: "orange"
    },
    {
        title: "Case Status of Complaint",
        text: "Check the current status using your complaint number.",
        button: "Check Status",
        to: "/complaint/status",
        icon: icons.status,
        accent: "navy"
    },
    {
        title: "Format for Filing Complaint by Post / By Hand",
        text: "Download the prescribed Form-I (PDF).",
        button: "Download",
        to: "/complaint/format",
        icon: icons.format,
        accent: "navy"
    },
    {
        title: "Important Instructions to Lodge a Complaint",
        text: "Read the guidelines before filing.",
        button: "Read",
        to: "/complaint/instruction",
        icon: icons.info,
        accent: "green"
    }
];

function ComplaintSection() {

    return (
        <section className="complaint-section">

            <div className="complaint-heading">
                <h2>Complaint</h2><br></br>
                {/* <p className="complaint-hindi">शिकायत</p> */}
                <span className="complaint-bar"></span>
            </div>

            <div className="complaint-list">
                {complaints.map((complaint) => (
                    <div
                        className={`complaint-card accent-${complaint.accent}`}
                        key={complaint.title}
                    >

                        <div className="complaint-icon">
                            {complaint.icon}
                        </div>

                        <h3>{complaint.title}</h3>

                        <p className="complaint-text">{complaint.text}</p>

                        <Link to={complaint.to} className="complaint-btn">
                            {complaint.button} <span aria-hidden="true">»</span>
                        </Link>

                    </div>
                ))}
            </div>

        </section>
    );
}

export default ComplaintSection;








