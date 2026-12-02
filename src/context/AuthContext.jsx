/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

// =====================================================================
// FRONTEND DEMO AUTHENTICATION - NOT SECURE.
// Users and the session live in the browser's localStorage and
// passwords are stored as plain text. This exists only so the website
// can be demonstrated. Replace the three functions below (register,
// login, logout) with real backend API calls for production.
// =====================================================================

const USERS_KEY = "lokpal_demo_users";
const SESSION_KEY = "lokpal_demo_session";

const AuthContext = createContext(null);

function readJSON(storage, key, fallback) {
    try {
        const raw = storage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function loadSession() {
    // "Remember me" sessions live in localStorage, others in sessionStorage
    return (
        readJSON(localStorage, SESSION_KEY, null) ||
        readJSON(sessionStorage, SESSION_KEY, null)
    );
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function AuthProvider({ children }) {
    const [user, setUser] = useState(loadSession);

    // Create an account. Resolves with { ok, message }.
    const register = async (data) => {
        await wait(600); // simulates a network call

        const users = readJSON(localStorage, USERS_KEY, []);
        const email = data.email.trim().toLowerCase();

        if (users.some((u) => u.email === email)) {
            return { ok: false, message: "An account with this email already exists." };
        }
        if (users.some((u) => u.mobile === data.mobile)) {
            return { ok: false, message: "An account with this mobile number already exists." };
        }

        users.push({ ...data, email });
        try {
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        } catch {
            return { ok: false, message: "Could not save the account in this browser." };
        }
        return { ok: true, message: "Registration successful." };
    };

    // Sign in with email or mobile number. Resolves with { ok, message }.
    const login = async (identifier, password, remember) => {
        await wait(600);

        const id = identifier.trim().toLowerCase();
        const users = readJSON(localStorage, USERS_KEY, []);
        const found = users.find(
            (u) => (u.email === id || u.mobile === id) && u.password === password
        );

        if (!found) {
            return { ok: false, message: "Invalid User ID / Email or password." };
        }

        const session = { name: found.fullName, email: found.email };
        try {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(SESSION_KEY);
            (remember ? localStorage : sessionStorage).setItem(
                SESSION_KEY,
                JSON.stringify(session)
            );
        } catch {
            /* storage blocked: session lasts until the page is closed */
        }
        setUser(session);
        return { ok: true, message: "Login successful." };
    };

    const logout = () => {
        try {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(SESSION_KEY);
        } catch {
            /* ignore */
        }
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, isLoggedIn: !!user, register, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}
