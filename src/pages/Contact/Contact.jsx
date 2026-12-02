import TopBar from "../../components/TopBar/TopBar";
import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./Contact.css";

const MAP_LINK =
    "https://www.google.com/maps/search/?api=1&query=Lokpal+of+India+Vasant+Kunj+New+Delhi";

function Contact() {
    return (
        <>
            <TopBar />
            <Header />
            <Navbar />

            <div className="contact-breadcrumb">
                <div className="contact-container">
                    <span>Home</span>
                    <span className="contact-sep">›</span>
                    <span>Contact Us</span>
                </div>
            </div>

            <main className="contact-page">
                <div className="contact-container">
                    <section className="contact-heading">
                        <h1>Contact Us</h1>
                        <p>
                            Get in touch with Lokpal of India for any query,
                            assistance or grievance related to complaints.
                        </p>
                    </section>

                    <section className="contact-cards">
                        <article className="contact-card card-office">
                            <div className="contact-icon" aria-hidden="true">📍</div>
                            <div>
                                <h3>Lokpal Office</h3>
                                <p>
                                    6, Vasant Kunj Institutional Area,
                                    <br />
                                    Phase II, New Delhi – 110070, India
                                </p>
                            </div>
                        </article>

                        <article className="contact-card card-phone">
                            <div className="contact-icon" aria-hidden="true">📞</div>
                            <div>
                                <h3>Help Desk / Complaint Section</h3>
                                <p>011-26125013</p>
                            </div>
                        </article>

                        <article className="contact-card card-mail">
                            <div className="contact-icon" aria-hidden="true">✉️</div>
                            <div>
                                <h3>Email (General Queries)</h3>
                                <p>contact@lokpal.nic.in</p>
                            </div>
                        </article>
                    </section>

                    <section className="contact-map" aria-label="Location of Lokpal of India">
                        <span className="map-road map-road-1" aria-hidden="true" />
                        <span className="map-road map-road-2" aria-hidden="true" />
                        <span className="map-park" aria-hidden="true" />
                        <span className="map-label" style={{ left: "52%", top: "14%" }}>VASANT VIHAR</span>
                        <span className="map-label" style={{ left: "40%", top: "52%" }}>MAHIPALPUR</span>
                        <span className="map-label" style={{ left: "68%", top: "48%" }}>VASANT KUNJ</span>
                        <span className="map-label" style={{ left: "62%", top: "78%" }}>SAKET</span>
                        <div className="map-pin" aria-hidden="true">
                            <span className="map-pin-dot" />
                            <span className="map-pin-text">Lokpal of India</span>
                        </div>
                        <div className="map-info">
                            <h4>Lokpal of India</h4>
                            <p>
                                6, Vasant Kunj Institutional Area,
                                <br />
                                New Delhi – 110070
                            </p>
                            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                                Open in Maps ↗
                            </a>
                        </div>
                    </section>

                    <section className="contact-other">
                        <h2>Other Ways to Reach Us</h2>
                        <div className="other-item">
                            <span aria-hidden="true">🖨️</span>
                            <div>
                                <strong>Fax</strong>
                                <p>011-26125014</p>
                            </div>
                        </div>
                        <div className="other-item">
                            <span aria-hidden="true">🕘</span>
                            <div>
                                <strong>Office Timings</strong>
                                <p>
                                    Monday – Friday
                                    <br />
                                    (9:30 AM – 6:00 PM)
                                </p>
                            </div>
                        </div>
                        <div className="other-item">
                            <span aria-hidden="true">📅</span>
                            <div>
                                <strong>Closed On</strong>
                                <p>
                                    Saturdays, Sundays
                                    <br />&amp; Gazetted Holidays
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default Contact;
