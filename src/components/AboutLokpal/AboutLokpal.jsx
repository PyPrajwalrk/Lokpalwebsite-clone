import "./AboutLokpal.css";

const facts = [
    { label: "Act", value: "Lokpal and Lokayuktas Act, 2013" },
    { label: "Came into force", value: "16 January 2014" },
    { label: "Amended", value: "2016" },
    { label: "Composition", value: "Chairperson + up to 8 Members" }
];

function AboutLokpal() {
    return (
        <section className="about-lokpal">

            <h2>About Lokpal</h2>

            <div className="about-content">

                <p>
                    The Lokpal and Lokayuktas Bill, 2011 was passed by the
                    Parliament on 17th December 2013. The Bill received the
                    Hon’ble President's assent on 1st January 2014 and was
                    notified on the same day as the Lokpal and Lokayuktas
                    Act, 2013 (No.01 of 2014).
                </p>

                <p>
                    The Act came into force on 16th January, 2014 and has
                    been amended once in 2016 since its notification.
                </p>

                <dl className="about-facts">
                    {facts.map((fact) => (
                        <div className="about-fact" key={fact.label}>
                            <dt>{fact.label}</dt>
                            <dd>{fact.value}</dd>
                        </div>
                    ))}
                </dl>

                <button>Read More</button>

            </div>

        </section>
    );
}

export default AboutLokpal;
