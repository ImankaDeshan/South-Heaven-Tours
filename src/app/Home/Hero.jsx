"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { locationHome } from "../../data/Locationhome";
import HeroLocationSlider from "./Herolocationslider.jsx";
import HeroReviewsPanel from "./Heroreviewspanel.jsx";
import { useTheme } from "../../Components/Themecontent";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import BookingModal from "../../Components/BookingModal.jsx";
import "./Hero.css";

const Cut1 = "/images/Hero/Cut-dark.png";
const Cut2 = "/images/Hero/Cut-light.png";


const SLIDE_INTERVAL_MS = 5000;

function Hero() {
    const { theme } = useTheme();
    const [activeIndex, setActiveIndex] = useState(0);
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    // Two stacked background layers so we can cross-fade instead of
    // hard-cutting between images (background-image can't be transitioned directly).
    const [layers, setLayers] = useState(() => [
        { image: locationHome[0].image, visible: true },
        { image: locationHome[0].image, visible: false },
    ]);
    const timerRef = useRef(null);

    // Cross-fade to the active location's image whenever it changes.
    useEffect(() => {
        setLayers((prev) => {
            const visibleSlot = prev[0].visible ? 0 : 1;
            const hiddenSlot = visibleSlot === 0 ? 1 : 0;
            const updated = [...prev];
            updated[hiddenSlot] = { image: locationHome[activeIndex].image, visible: true };
            updated[visibleSlot] = { ...updated[visibleSlot], visible: false };
            return updated;
        });
    }, [activeIndex]);

    const restartAutoplay = () => {
        clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % locationHome.length);
        }, SLIDE_INTERVAL_MS);
    };

    useEffect(() => {
        restartAutoplay();
        return () => clearInterval(timerRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSelectLocation = (index) => {
        setActiveIndex(index);
        restartAutoplay();
    };

    return (
        <section className="hero" aria-label="South Heaven Tours introduction">
            <div className="hero__bg-layers" aria-hidden="true">
                {layers.map((layer, i) => (
                    <div
                        key={i}
                        className={`hero__bg-layer ${layer.visible ? "hero__bg-layer--visible" : ""}`}
                        style={{ backgroundImage: `url(${layer.image})` }}
                    />
                ))}
            </div>
            <div className="hero__overlay" />
            <div className="hero-cut">
                <img src={theme === "dark" ? Cut1 : Cut2} alt="" className="cut" />
            </div>

            <ScrollReveal className="hero__content" variant="fade-up" duration={1000}>
                <p className="hero__eyebrow">South Heaven Tours — Ahangama, Sri Lanka</p>
                <h1 className="hero__heading">From the First Mile to the Last Sunset, Let Sri Lanka Become Your Story</h1>
                <p className="hero__subheading">
                    Journey beyond the ordinary and experience Sri Lanka's breathtaking landscapes, vibrant culture, wild adventures, and hidden gems with a travel experience shaped around you.
                </p>
                <div className="hero__actions">
                    <button 
                        type="button" 
                        onClick={() => setIsBookingOpen(true)} 
                        className="hero__btn hero__btn--primary"
                    >
                        Instant Booking
                    </button>
                    <Link href="/destinations" className="hero__btn hero__btn--secondary">
                        Explore More
                    </Link>
                </div>
            </ScrollReveal>

            <div className="hero__bottom-row">
                <ScrollReveal variant="fade-right" delay={200} duration={1000}>
                    <HeroReviewsPanel className='hero-reviews-panel' />
                </ScrollReveal>
                <ScrollReveal variant="fade-left" delay={400} duration={1000}>
                    <HeroLocationSlider className="hero__location-slider"
                        locations={locationHome}
                        activeIndex={activeIndex}
                        onSelect={handleSelectLocation}
                    />
                </ScrollReveal>
            </div>

            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </section>
    );
}

export default Hero;