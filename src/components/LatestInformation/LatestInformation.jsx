import { useState } from "react";
import "./LatestInformation.css";

const tabs = ["News", "Notification", "Vacancy Circular"];

const data = {
    "News": [
        {
            date: "30 Sep 2026",
            title: "Lokpal of India Conducts an awareness programme"
        },
        {
            date: "28 Sep 2026",
            title: "Lokpal of India releases latest information"
        },
        {
            date: "25 Sep 2026",
            title: "Important update from Lokpal of India"
        }
    ],
    "Notification": [
        {
            date: "29 Sep 2026",
            title: "Important notification regarding Lokpal activities"
        },
        {
            date: "26 Sep 2026",
            title: "Notification regarding administrative matters"
        },
        {
            date: "20 Sep 2026",
            title: "Latest notification issued by Lokpal of India"
        }
    ],
    "Vacancy Circular": [
        {
            date: "27 Sep 2026",
            title: "Inviting applications for Consultant posts"
        },
        {
            date: "22 Sep 2026",
            title: "Recruitment information regarding various posts"
        },
        {
            date: "18 Sep 2026",
            title: "Vacancy notification issued by Lokpal of India"
        }
    ]
};

function LatestInformation() {

    const [activeTab, setActiveTab] = useState("News");

    return (
        <section className="latest-information">

            <h2>Latest Information</h2>

            <div className="latest-tabs" role="tablist">

                {tabs.map((tab) => (
                    <button
                        key={tab}
                        role="tab"
                        aria-selected={activeTab === tab}
                        className={activeTab === tab ? "active" : ""}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}

            </div>


            <div className="latest-list">

                {data[activeTab].map((item) => (
                    <div className="news-item" key={`${item.date}-${item.title}`}>

                        <span className="news-date">
                            {item.date}
                        </span>

                        <span className="news-title">
                            {item.title}
                        </span>

                    </div>
                ))}

            </div>


            <div className="latest-buttons">

                <button className="view-more">View More</button>

                <button className="archive">Archive</button>

            </div>

        </section>
    );
}

export default LatestInformation;
