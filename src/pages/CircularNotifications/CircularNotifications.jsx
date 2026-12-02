
import { useMemo, useState } from "react";

import TopBar from "../../components/TopBar/TopBar";
import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./CircularNotifications.css";

// Temporary test PDF (src/assets folder)
import dummyPdf from "../../assets/dumy.pdf";

// =====================================================
// MANUALLY ADD YOUR REAL NOTIFICATION DATA HERE
// =====================================================
// id       : unique number
// subject  : notification title
// date     : issued date
// category : Judicial / Administrative / Administrative/Judicial
// link     : imported PDF file
//
// PDF files can be placed inside src/assets
// Import each PDF at the top of this file.
//
// Example:
// import circular1 from "../../assets/circular1.pdf";
//
// Then inside NOTIFICATIONS:
const NOTIFICATIONS = [
  {
    id: 1,
    subject: "Dummy Notification 01 - Circular Testing",
    date: "25/11/2026",
    category: "Judicial",
    link: dummyPdf,
  },
  {
    id: 2,
    subject: "Dummy Notification 02 - Office Order",
    date: "24/11/2026",
    category: "Administrative",
    link: dummyPdf,
  },
  {
    id: 3,
    subject: "Dummy Notification 03 - Government Notice",
    date: "23/11/2026",
    category: "Administrative/Judicial",
    link: dummyPdf,
  },
  {
    id: 4,
    subject: "Dummy Notification 04 - Circular",
    date: "22/11/2026",
    category: "Judicial",
    link: dummyPdf,
  },
  {
    id: 5,
    subject: "Dummy Notification 05 - Appointment Order",
    date: "21/11/2026",
    category: "Administrative",
    link: dummyPdf,
  },
  {
    id: 6,
    subject: "Dummy Notification 06 - Rules Update",
    date: "20/11/2026",
    category: "Administrative/Judicial",
    link: dummyPdf,
  },
  {
    id: 7,
    subject: "Dummy Notification 07 - Department Notice",
    date: "19/11/2026",
    category: "Administrative",
    link: dummyPdf,
  },
  {
    id: 8,
    subject: "Dummy Notification 08 - Official Circular",
    date: "18/11/2026",
    category: "Judicial",
    link: dummyPdf,
  },
  {
    id: 9,
    subject: "Dummy Notification 09 - Revised Guidelines",
    date: "17/11/2026",
    category: "Administrative",
    link: dummyPdf,
  },
  {
    id: 10,
    subject: "Dummy Notification 10 - Gazette Notification",
    date: "16/11/2026",
    category: "Administrative/Judicial",
    link: dummyPdf,
  },
  {
    id: 11,
    subject: "Dummy Notification 11 - Latest Office Notice",
    date: "15/11/2026",
    category: "Judicial",
    link: dummyPdf,
  },
];

const FILTERS = [
  { value: "both", label: "Subject / Issued on Date (Both)" },
  { value: "subject", label: "Subject" },
  { value: "date", label: "Issued On (Date)" },
];

function CircularNotifications() {
  const [filterBy, setFilterBy] = useState("both");
  const [query, setQuery] = useState("");

  const [applied, setApplied] = useState({
    filterBy: "both",
    query: "",
  });

  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  // ================= SEARCH + FILTER =================

  const results = useMemo(() => {
    const q = applied.query.trim().toLowerCase();

    if (!q) return NOTIFICATIONS;

    return NOTIFICATIONS.filter((n) => {
      const inSubject = (n.subject || "").toLowerCase().includes(q);
      const inDate = (n.date || "").toLowerCase().includes(q);
      const inCategory = (n.category || "").toLowerCase().includes(q);

      if (applied.filterBy === "subject") {
        return inSubject;
      }

      if (applied.filterBy === "date") {
        return inDate;
      }

      return inSubject || inDate || inCategory;
    });
  }, [applied]);

  // ================= PAGINATION =================

  const totalPages = Math.max(
    1,
    Math.ceil(results.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const start = (currentPage - 1) * pageSize;

  const rows = results.slice(start, start + pageSize);

  // ================= SEARCH HANDLER =================

  const handleSearch = (e) => {
    e.preventDefault();

    setApplied({
      filterBy,
      query,
    });

    setPage(1);
  };

  // ================= RESET SEARCH =================

  const handleReset = () => {
    setQuery("");
    setFilterBy("both");

    setApplied({
      filterBy: "both",
      query: "",
    });

    setPage(1);
  };

  // ================= PAGE SIZE HANDLER =================

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  // ================= PREVIOUS PAGE =================

  const handlePrevious = () => {
    setPage((prev) => Math.max(1, prev - 1));
  };

  // ================= NEXT PAGE =================

  const handleNext = () => {
    setPage((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <>
      <TopBar />
      <Header />
      <Navbar />

      {/* BREADCRUMB */}
      <div className="cn-breadcrumb">
        <div className="cn-container">
          <span>Home</span>
          <span className="cn-sep">›</span>
          <span>Circulars / Notifications</span>
        </div>
      </div>

      <main className="cn-page">
        <div className="cn-container">

          {/* PAGE HEADING */}
          <section className="cn-heading">
            <div
              className="cn-heading-icon"
              aria-hidden="true"
            >
              📄
            </div>

            <h1>Circulars / Notifications</h1>
          </section>

          {/* SEARCH + FILTER */}
          <form
            className="cn-filter"
            onSubmit={handleSearch}
          >
            <label
              className="cn-filter-label"
              htmlFor="cn-filter-by"
            >
              Filter By
            </label>

            <select
              id="cn-filter-by"
              className="cn-select"
              value={filterBy}
              onChange={(e) => {
                setFilterBy(e.target.value);
                setPage(1);
              }}
            >
              {FILTERS.map((f) => (
                <option
                  key={f.value}
                  value={f.value}
                >
                  {f.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              className="cn-search"
              placeholder="Search by subject, keyword..."
              aria-label="Search notifications"
              value={query}
              onChange={(e) => {
                const value = e.target.value;
                setQuery(value);

                // Clearing the search box automatically resets the list
                if (value.trim() === "") {
                  setApplied({ filterBy, query: "" });
                  setPage(1);
                }
              }}
            />

            <button
              type="submit"
              className="cn-btn-primary"
            >
              Search
            </button>

            <button
              type="button"
              className="cn-btn-ghost"
              onClick={handleReset}
            >
              Reset
            </button>
          </form>

          {/* NOTIFICATION TABLE */}
          <div className="cn-table-wrap">
            <table className="cn-table">
              <thead>
                <tr>
                  <th className="cn-col-sno">S.No.</th>
                  <th>Subject</th>
                  <th className="cn-col-date">
                    Issued On (Date)
                  </th>
                  <th className="cn-col-cat">
                    Subject Related To
                  </th>
                </tr>
              </thead>

              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="cn-empty"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  rows.map((n, i) => (
                    <tr key={n.id}>
                      <td className="cn-col-sno">
                        {start + i + 1}
                      </td>

                      <td>
                        {n.link ? (
                          <a
                            className="cn-doc"
                            href={n.link}
                            target="_blank"
                            rel="noopener noreferrer"
                                  >
                                    <span
                                      className="cn-pdf"
                                      aria-hidden="true"
                                    >
                                      PDF
                                    </span>

                                    <span>
                                      {n.subject}
                                    </span>
                                  </a>
                                ) : (
                                  <span className="cn-doc">
                                    {n.subject}
                                  </span>
                                )}
                              </td>

                              <td>{n.date}</td>

                              <td>{n.category}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* SHOW ENTRIES + PAGINATION */}
                  <div className="cn-footer-bar">

                    {/* SHOW ENTRIES */}
                    <label className="cn-show">
                      Show

                      <select
                        className="cn-select cn-select-small"
                        value={pageSize}
                        onChange={handlePageSizeChange}
                      >
                        {[10, 20, 50, 100].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>

                      entries
                    </label>

                    {/* PAGINATION */}
                    <div className="cn-pager">
                      <span>
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        type="button"
                        className="cn-btn-ghost"
                        disabled={currentPage <= 1}
                        onClick={handlePrevious}
                      >
                        Previous
                      </button>

                      <button
                        type="button"
                        className="cn-btn-primary"
                        disabled={currentPage >= totalPages}
                        onClick={handleNext}
                      >
                        Next
                      </button>
                    </div>
                  </div>

                </div>
              </main>

              <Footer />
            </>
          );
        }

        export default CircularNotifications;
