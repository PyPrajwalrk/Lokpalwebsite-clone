import { useState } from "react";
import "./HowToFileComplaint.css";

// Available video languages. Add more entries here when more videos exist.
const videos = {
    en: {
        label: "English",
        src: "/video/LOKPAL_Final_14_Jan2024-.mp4"
    }
};

function HowToFileComplaint() {

    const [language, setLanguage] = useState("en");

    return (
        <section className="how-to-file">

            <div className="how-to-file-header">

                <h2>How to File Complaint</h2>

                <select
                    className="video-language"
                    aria-label="Video language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    {Object.entries(videos).map(([code, video]) => (
                        <option key={code} value={code}>
                            Language: {video.label}
                        </option>
                    ))}
                </select>

            </div>

            <div className="how-to-file-body">

                <video
                    key={language}
                    controls
                    width="100%"
                    preload="metadata"
                    playsInline
                >
                    <source
                        src={videos[language].src}
                        type="video/mp4"
                    />
                    Your browser does not support the video tag.
                </video>

                <p className="how-to-file-caption">
                    Watch this step-by-step video on filing a complaint with
                    the Lokpal.
                </p>

            </div>

        </section>
    );
}

export default HowToFileComplaint;
