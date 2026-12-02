// =====================================================================
// FRONTEND DEMO acknowledgement numbers - NOT an official sequence.
// The counter lives in localStorage (per browser). When a backend
// exists, replace generateAcknowledgementNumber() with an API call
// that returns the server-issued number.
// =====================================================================

const COUNTER_PREFIX = "lokpal_ack_counter_";
const COMPLAINTS_KEY = "lokpal_demo_complaints";

// 1 -> "01", 9 -> "09", 10 -> "10", 125 -> "125"
export function formatAckNumber(sequence, year) {
    return `${String(sequence).padStart(2, "0")}/${year}`;
}

// Next number that WOULD be issued (does not change the counter)
export function peekAcknowledgementNumber(year = new Date().getFullYear()) {
    return formatAckNumber(readCounter(year) + 1, year);
}

// Issues the next number and saves the counter. Call only after the
// complaint has passed validation, so failed submits never use a number.
export function generateAcknowledgementNumber(year = new Date().getFullYear()) {
    const next = readCounter(year) + 1;
    try {
        localStorage.setItem(COUNTER_PREFIX + year, String(next));
    } catch {
        /* storage blocked: number is still returned, just not persisted */
    }
    return formatAckNumber(next, year);
}

function readCounter(year) {
    try {
        const n = parseInt(localStorage.getItem(COUNTER_PREFIX + year), 10);
        return Number.isFinite(n) && n > 0 ? n : 0;
    } catch {
        return 0;
    }
}

// ---- Saved complaints (demo) -----------------------------------------

export function saveComplaint(complaint) {
    try {
        const all = JSON.parse(localStorage.getItem(COMPLAINTS_KEY) || "[]");
        all.push(complaint);
        localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(all));
    } catch {
        /* ignore storage errors in the demo */
    }
}

export function findComplaint(ackNo) {
    try {
        const all = JSON.parse(localStorage.getItem(COMPLAINTS_KEY) || "[]");
        return all.find((c) => c.ackNo === ackNo) || null;
    } catch {
        return null;
    }
}
