import lokpalLogo from "../../assets/lokpal_logo.webp";
import ashokaEmblem from "../../assets/emblem_of_india.webp";
import "./Header.css";

function Header() {
    return (
        <div className="header">

            <div className="header-left">
                <img
                    className="header-emblem"
                    src={ashokaEmblem}
                    alt="Government of India"
                />

                <div className="header-divider"></div>

                <div className="header-title">
                    <p className="title-hindi">भारत के लोकपाल</p>
                    <h1 className="title-english">LOKPAL OF INDIA</h1>
                    <p className="title-sub">
                        Statutory body under the Lokpal and Lokayuktas Act, 2013
                    </p>
                </div>
            </div>

            <div
                className="header-right"
                role="img"
                aria-label="Lokpal of India - Empower Citizens, Expose Corruption"
                style={{ backgroundImage: `url(${lokpalLogo})` }}
            ></div>

        </div>
    );
}

export default Header;
