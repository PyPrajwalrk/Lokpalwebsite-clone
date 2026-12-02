import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

import Slide_1 from "../../assets/slider-new-1.webp";
import Slide_2 from "../../assets/slider-new-2.webp";
import Slide_3 from "../../assets/slider-new-first.webp";
import Slide_4 from "../../assets/123.png";

// Every picture is shown whole (object-fit: contain) across the full width,
// over a soft blurred copy of itself, so nothing is cropped or stretched.
// `fill: true` (the 16:9 building picture) fills the whole area instead.
const slides = [
    { src: Slide_1, alt: "Lokpal Chairperson addressing the gathering" },
    { src: Slide_2, alt: "Celebration of 80th Independence Day on 15th August 2026" },
    { src: Slide_3, alt: "Lokpal of India - Empower Citizens, Expose Corruption" },
    { src: Slide_4, alt: "Lokpal of India office building", fill: true },
];

const SLIDE_INTERVAL = 5000; // 5 seconds

function Hero() {

    const [currentSlide, setCurrentSlide] = useState(0);
    const [paused, setPaused] = useState(false);

    // Auto rotate every 5 seconds and loop from the last slide to the first.
    // The timer restarts after every slide change (also manual clicks), does
    // not run while the mouse is over the hero, and is cleared on cleanup.
    useEffect(() => {
        if (paused) return;

        const timer = setTimeout(() => {
            setCurrentSlide((current) => (current + 1) % slides.length);
        }, SLIDE_INTERVAL);

        return () => clearTimeout(timer);
    }, [currentSlide, paused]);

    const nextSlide = () => {
        setCurrentSlide((currentSlide + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((currentSlide - 1 + slides.length) % slides.length);
    };

    return (
        <section
            className="hero"
            aria-roledescription="carousel"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >

            {/* Right side (67.5%): images with smooth cross-fade */}
            <div className="hero-slides">
                {slides.map((slide, index) => (
                    <div
                        key={slide.src}
                        className={`hero-slide ${slide.fill ? "hero-slide--fill" : ""} ${index === currentSlide ? "active" : ""}`}
                        aria-hidden={index !== currentSlide}
                    >
                        {!slide.fill && <img src={slide.src} alt="" className="hero-slide-bg" />}
                        <img src={slide.src} alt={slide.alt} className="hero-slide-img" />
                    </div>
                ))}
            </div>

            {/* Left side (32.5%): static content, never changes with the slides */}
            <div className="hero-panel">

                <div className="hero-content">

                    <span className="hero-accent"></span>

                    <p className="hero-eyebrow">LOKPAL OF INDIA</p>

                    <h2 className="hero-title">
                        Empower Citizens,
                        <br />
                        Expose Corruption
                    </h2>

                    <p className="hero-hindi">
                        नागरिक सशक्तिकरण, भ्रष्टाचार उजागरकरण
                    </p>

                    <p className="hero-text">
                        File a complaint of corruption against public servants
                        online, by post or by hand.
                    </p>

                    <Link to="/complaint/lodge" className="hero-btn">
                        Lodge Complaint Online
                        <span aria-hidden="true"> →</span>
                    </Link>

                </div>

            </div>

            <button
                className="prev-btn"
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 5 8 12l7 7" />
                </svg>
            </button>

            <button
                className="next-btn"
                onClick={nextSlide}
                aria-label="Next slide"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 5 7 7-7 7" />
                </svg>
            </button>

            <div className="hero-dots">
                {slides.map((slide, index) => (
                    <button
                        key={slide.src}
                        className={`hero-dot ${index === currentSlide ? "active" : ""}`}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={index === currentSlide}
                    ></button>
                ))}
            </div>

        </section>
    );
}

export default Hero;
