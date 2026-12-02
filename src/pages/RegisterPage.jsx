import TopBar from "../components/TopBar/TopBar";
import Header from "../components/Header/Header";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Register from "../components/Auth/Register";

import "../components/Auth/Login.css"; // shared auth styles

function RegisterPage() {
    return (
        <>
            <TopBar />
            <Header />
            <Navbar />

            <div className="auth-breadcrumb">
                <div className="auth-container">
                    <span>Home</span>
                    <span className="auth-sep">›</span>
                    <strong>Register</strong>
                </div>
            </div>

            <main className="auth-page">
                <div className="auth-container">
                    <Register />
                </div>
            </main>

            <Footer />
        </>
    );
}

export default RegisterPage;
