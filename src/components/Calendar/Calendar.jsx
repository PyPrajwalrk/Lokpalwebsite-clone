import { useState } from "react";
import "./Calendar.css";

// Sample holiday list (verify against the official gazette before use)
const holidayMap = {
    "2026-01-26": "Republic Day",
    "2026-08-15": "Independence Day",
    "2026-10-02": "Gandhi Jayanti",
    "2026-11-08": "Diwali",
    "2026-11-24": "Guru Nanak Jayanti",
    "2026-12-25": "Christmas"
};

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

function Calendar() {

    const [currentDate, setCurrentDate] = useState(new Date());

    const month = currentDate.toLocaleDateString("default", {
        month: "long"
    });

    const monthShort = currentDate.toLocaleDateString("en-GB", {
        month: "short"
    });

    const year = currentDate.getFullYear();

    const monthKey = `${year}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`;

    const previousMonth = () => {
        setCurrentDate(
            new Date(year, currentDate.getMonth() - 1, 1)
        );
    };

    const nextMonth = () => {
        setCurrentDate(
            new Date(year, currentDate.getMonth() + 1, 1)
        );
    };

    // First day of current month
    const firstDay = new Date(
        year,
        currentDate.getMonth(),
        1
    ).getDay();

    // Total days in current month
    const totalDays = new Date(
        year,
        currentDate.getMonth() + 1,
        0
    ).getDate();

    const dates = Array.from(
        { length: totalDays },
        (_, index) => index + 1
    );

    const today = new Date();

    // Holidays of the month being shown
    const monthHolidays = Object.entries(holidayMap)
        .filter(([key]) => key.startsWith(monthKey))
        .map(([key, name]) => `${key.slice(8)} ${monthShort} – ${name}`);

    return (
        <section className="calendar">

            <h2>Calendar</h2>

            <div className="calendar-body">

                <div className="calendar-header">

                    <button onClick={previousMonth} aria-label="Previous month">
                        ‹
                    </button>

                    <h3>
                        {month} {year}
                    </h3>

                    <button onClick={nextMonth} aria-label="Next month">
                        ›
                    </button>

                </div>

                <div className="calendar-days">

                    {days.map((day) => (
                        <div key={day} title={day}>
                            {day.slice(0, 3)}
                        </div>
                    ))}

                </div>

                <div className="calendar-dates">

                    {/* Empty boxes before first date */}
                    {Array.from({ length: firstDay }).map((_, index) => (
                        <div key={`empty-${index}`} className="empty"></div>
                    ))}

                    {/* Dates */}
                    {dates.map((date) => {

                        const key = `${monthKey}-${String(date).padStart(2, "0")}`;
                        const holiday = holidayMap[key];
                        const isToday =
                            today.getFullYear() === year &&
                            today.getMonth() === currentDate.getMonth() &&
                            today.getDate() === date;

                        // Find day of week
                        const dayIndex =
                            (firstDay + date - 1) % 7;

                        // Saturday or Sunday
                        const isWeekend =
                            dayIndex === 0 || dayIndex === 6;

                        return (
                            <div
                                key={date}
                                title={holiday || undefined}
                                className={
                                    holiday ? "holiday" : isWeekend ? "weekend" : ""
                                }
                            >
                                <span className={isToday ? "date-num today" : "date-num"}>
                                    {date}
                                </span>
                            </div>
                        );

                    })}

                </div>

                <div className="calendar-legend">
                    <span><i className="legend-box holiday"></i> Holiday</span>
                    <span><i className="legend-box today"></i> Today</span>
                </div>

                <p className="calendar-holidays">
                    <strong>Holidays this month:</strong>{" "}
                    {monthHolidays.length > 0
                        ? monthHolidays.join("  |  ")
                        : "None listed"}
                </p>

            </div>

        </section>
    );
}

export default Calendar;
