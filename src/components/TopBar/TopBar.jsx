import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./TopBar.css";

// Indian flag: saffron, white, green with a navy 24-spoke Ashoka Chakra
function IndianFlag() {
    const spokes = Array.from({ length: 24 }, (_, i) => i * 15);

    return (
        <svg
            className="flag"
            viewBox="0 0 36 24"
            aria-hidden="true"
            focusable="false"
        >
            <rect width="36" height="8" y="0" fill="#FF9933" />
            <rect width="36" height="8" y="8" fill="#FFFFFF" />
            <rect width="36" height="8" y="16" fill="#138808" />
            <g transform="translate(18 12)" stroke="#000080" fill="none">
                <circle r="3.4" strokeWidth="0.5" />
                {spokes.map((angle) => (
                    <line
                        key={angle}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="-3.4"
                        strokeWidth="0.25"
                        transform={`rotate(${angle})`}
                    />
                ))}
            </g>
        </svg>
    );
}

function TopBar() {
    const { user, isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const setTextSize = (size) => {
        document.documentElement.style.fontSize = size;
    };

    const [reading, setReading] = useState(false);
    const sessionRef = useRef(0);

    const stopReading = () => {
        sessionRef.current += 1; // invalidates callbacks of the old session
        window.speechSynthesis.cancel();
        setReading(false);
    };

    // Stop speaking if the user leaves the page / component unmounts
    useEffect(() => {
        return () => {
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    // Screen Reader Access: reads the page content aloud (Web Speech API)
    const toggleScreenReader = () => {
        if (!("speechSynthesis" in window)) {
            alert("Screen reader is not supported in this browser.");
            return;
        }

        if (reading) {
            stopReading();
            return;
        }

        // Page text without the top bar itself
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll(".top-bar, script, style, video").forEach((el) => el.remove());

        const text = clone.textContent.replace(/\s+/g, " ").trim();

        if (!text) return;

        // Chrome stops long utterances, so speak in small chunks
        const chunks = text.match(/[^.!?]+[.!?]*\s*/g) || [text];

        window.speechSynthesis.cancel();
        sessionRef.current += 1;
        const session = sessionRef.current;

        chunks.forEach((chunk, index) => {
            const utterance = new SpeechSynthesisUtterance(chunk.slice(0, 200));
            utterance.lang = "en-IN";

            if (index === chunks.length - 1) {
                utterance.onend = () => {
                    if (sessionRef.current === session) setReading(false);
                };
            }

            utterance.onerror = () => {
                if (sessionRef.current === session) setReading(false);
            };

            window.speechSynthesis.speak(utterance);
        });

        setReading(true);
    };

    return (
        <div className="top-bar">

            <div className="left">
                <IndianFlag />

                <span className="gov-hindi">भारत सरकार</span>

                <span className="sep"></span>

                <span className="gov-english">Government of India</span>

                <span className="sep"></span>

                <a className="skip-link" href="#main-content">
                    Skip to Main Content
                </a>
            </div>

            <div className="right">
                <button
                    type="button"
                    className="screen-reader"
                    aria-pressed={reading}
                    onClick={toggleScreenReader}
                >
                    {reading ? "Stop Reading" : "Screen Reader Access"}
                </button>

                <span className="sep"></span>

                <div className="text-size" role="group" aria-label="Text size">
                    <button onClick={() => setTextSize("14px")}>A-</button>
                    <button onClick={() => setTextSize("16px")}>A</button>
                    <button onClick={() => setTextSize("18px")}>A+</button>
                    <button
                        className="contrast"
                        aria-label="High contrast"
                        onClick={() => document.body.classList.toggle("high-contrast")}
                    >
                        A
                    </button>
                </div>

                <select className="language" defaultValue="en" aria-label="Language">
                    <option value="en">English</option>
                </select>

                {isLoggedIn ? (
                    <>
                        <span className="user-name" title={user.email}>
                            Hi, {user.name.split(" ")[0]}
                        </span>
                        <button className="login-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <button className="login-btn" onClick={() => navigate("/login")}>
                        Login
                    </button>
                )}
            </div>

        </div>
    );
}

export default TopBar;
