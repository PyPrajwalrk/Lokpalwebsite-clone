import { Link } from "react-router-dom";
import "./Footer.css";

// Static value for now. Replace with a real count when a backend exists.
const VISITOR_COUNT = 39003;

const utilityLinks = [
    "Website Policies",
    "Help",
    "Feedback",
    "Accessibility Statement",
    "Disclaimer",
    "Sitemap",
    "Contact Us"
];

function Footer() {

    const digits = String(VISITOR_COUNT).padStart(6, "0").split("");

    return (
        <footer className="footer">

            {/* Top utility links */}
            <nav className="footer-utility" aria-label="Footer links">

                {utilityLinks.map((item) => (
                    <span key={item}>{item}</span>
                ))}

            </nav>


            <div className="footer-container">

                {/* About */}
                <div className="footer-column">

                    <h3>Lokpal of India</h3>

                    <p className="footer-contact">

                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                        </svg>

                        <span>
                            Lokpal of India<br />
                            6, Vasant Kunj Institutional Area<br />
                            New Delhi - 110070
                        </span>

                    </p>

                    <p className="footer-contact">

                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
                        </svg>

                        <span>
                            Phone: 011-26134640<br />
                            Complaint Section: 011-26125013
                        </span>

                    </p>

                </div>


                {/* Quick Links */}
                <div className="footer-column">

                    <h3>Quick Links</h3>

                    <ul className="footer-links">

                        <li><Link to="/">Home</Link></li>

                        <li>
                            <Link to="/about">
                                About Us
                            </Link>
                        </li>

                        <li>
                            <Link to="/efiling">
                                e-Filing
                            </Link>
                        </li>

                        <li>
                            <Link to="/complaint/lodge">
                                Complaint Corner
                            </Link>
                        </li>

                        {/* Orders intentionally not linked */}
                        <li><span>Orders</span></li>

                    </ul>

                </div>


                {/* Useful Links */}
                <div className="footer-column">

                    <h3>Useful Links</h3>

                    <ul className="footer-links">

                        {/* Not implemented yet */}
                        <li><span>Acts & Rules</span></li>

                        <li><span>RTI</span></li>

                        <li>
                            <span>
                                Circulars / Notifications
                            </span>
                        </li>

                        <li>
                            <span>
                                Contact Us
                            </span>
                        </li>

                        <li>
                            <a href="#top">
                                Accessibility
                            </a>
                        </li>

                    </ul>

                </div>

            </div>


            {/* Ownership */}

            <div className="footer-owner">

                <p>Content owned, updated and maintained by Lokpal of India.</p>

                <p className="footer-copy">
                    © 2026 Lokpal of India. All Rights Reserved.
                </p>

            </div>


            {/* Bottom */}

            <div className="footer-bottom">

                <div className="footer-updated">

                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 10h14v10H5zm2 2v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zM7 16v2h2v-2zm4 0v2h2v-2z" />
                    </svg>

                    <p>
                        <strong>Last Updated:</strong> 07 October 2026
                    </p>

                </div>

                <div className="footer-visitors">

                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 5C6.5 5 2.7 9.2 1 12c1.7 2.8 5.5 7 11 7s9.3-4.2 11-7c-1.7-2.8-5.5-7-11-7zm0 11.5A4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
                    </svg>

                    <span>Visitor Count:</span>

                    <span className="visitor-digits" aria-label={VISITOR_COUNT}>
                        {digits.map((digit, index) => (
                            <b key={index}>{digit}</b>
                        ))}
                    </span>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
