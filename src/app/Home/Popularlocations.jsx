"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { locations } from "../../data/Locations.js";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./Popularlocations.css";

// Truncate helper
function truncate(text, maxLength) {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}…`;
}

// Fallback image (you can use a local placeholder)
const PLACEHOLDER_IMAGE = "https://via.placeholder.com/400x300?text=No+Image";

function PopularLocations() {
    const trackRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    // Dynamic scroll step: width of first card + gap (if available)
    const getScrollStep = useCallback(() => {
        const track = trackRef.current;
        if (!track) return 320; // fallback
        const firstItem = track.querySelector(".popular-locations__item");
        if (!firstItem) return 320;
        const style = getComputedStyle(firstItem);
        const gap = parseFloat(style.marginRight) || 0;
        return firstItem.offsetWidth + gap;
    }, []);

    const updateArrowState = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const threshold = 2; // for floating point precision
        setCanScrollLeft(track.scrollLeft > threshold);
        setCanScrollRight(
            track.scrollLeft + track.clientWidth < track.scrollWidth - threshold
        );
    }, []);

    useEffect(() => {
        // Initial check after layout
        const timer = setTimeout(updateArrowState, 100);
        const track = trackRef.current;
        track?.addEventListener("scroll", updateArrowState, { passive: true });
        window.addEventListener("resize", updateArrowState);
        return () => {
            clearTimeout(timer);
            track?.removeEventListener("scroll", updateArrowState);
            window.removeEventListener("resize", updateArrowState);
        };
    }, [updateArrowState]);

    const scrollByStep = (direction) => {
        const step = getScrollStep();
        trackRef.current?.scrollBy({
            left: direction * step,
            behavior: "smooth",
        });
    };

    // If no locations, show a message
    if (!locations || locations.length === 0) {
        return (
            <section className="popular-locations">
                <p>No destinations available at the moment.</p>
            </section>
        );
    }

    return (
        <section className="popular-locations" aria-labelledby="popular-locations-heading">
            <div className="popular-locations__inner">
                <ScrollReveal className="popular-locations__header" variant="fade-up" duration={800}>
                    <h2 id="popular-locations-heading" className="popular-locations__heading">
                        Popular <span>destinations</span>
                    </h2>

                    <div className="popular-locations__nav-buttons">
                        <button
                            type="button"
                            className="popular-locations__arrow-btn"
                            aria-label="Previous destinations"
                            onClick={() => scrollByStep(-1)}
                            disabled={!canScrollLeft}
                        >
                            <FaArrowLeft aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="popular-locations__arrow-btn"
                            aria-label="Next destinations"
                            onClick={() => scrollByStep(1)}
                            disabled={!canScrollRight}
                        >
                            <FaArrowRight aria-hidden="true" />
                        </button>
                    </div>
                </ScrollReveal>

                <ul className="popular-locations__track" ref={trackRef}>
                    {locations.map((location, index) => (
                        <ScrollReveal
                            tag="li"
                            className="popular-locations__item"
                            key={location.slug}
                            variant="fade-up"
                            delay={index * 100}
                            duration={800}
                        >
                            <Link
                                href={`/destinations/${location.slug}`}
                                className="location-card"
                                aria-label={`View ${location.name}`}
                            >
                                <div className="location-card__image-wrap">
                                    <img
                                        src={location.image || PLACEHOLDER_IMAGE}
                                        alt={location.name}
                                        className="location-card__image"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.src = PLACEHOLDER_IMAGE;
                                        }}
                                    />
                                </div>
                                <div className="location-card__body">
                                    <h3 className="location-card__name">{location.name}</h3>
                                    <p className="location-card__excerpt">
                                        {truncate(location.description, 90)}
                                    </p>
                                    <span className="location-card__cta">Explore &rarr;</span>
                                </div>
                            </Link>
                        </ScrollReveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default PopularLocations;