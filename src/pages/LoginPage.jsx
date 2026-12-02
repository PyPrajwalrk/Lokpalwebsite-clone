import TopBar from "../components/TopBar/TopBar";
import Header from "../components/Header/Header";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Login from "../components/Auth/Login";

function LoginPage() {
    return (
        <>
            <TopBar />
            <Header />
            <Navbar />

            <div className="auth-breadcrumb">
                <div className="auth-container">
                    <span>Home</span>
                    <span className="auth-sep">›</span>
                    <strong>Login</strong>
                </div>
            </div>

            <main className="auth-page">
                <div className="auth-container">
                    <Login />
                </div>
            </main>

            <Footer />
        </>
    );
}

export default LoginPage;
