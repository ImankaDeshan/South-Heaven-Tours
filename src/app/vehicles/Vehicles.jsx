"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "../../Components/Navbar.jsx";

import ScrollReveal from "../../Components/ScrollReveal.jsx";
import { useTheme } from "../../Components/Themecontent";
import { vehicleTypes } from "../../data/vehicletype.js";
import {
    FaUsers,
    FaSuitcase,
    FaSnowflake,
    FaUserTie,
    FaStar,
    FaArrowRight,
    FaArrowLeft,
    FaChevronLeft,
    FaChevronRight
} from "react-icons/fa";
import './Vehicles.css'

function Vehicles() {
    const { theme } = useTheme();
    const sliderRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateScrollButtons = () => {
        if (sliderRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
            setCanScrollLeft(scrollLeft > 5);
            setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
        }
    };

    useEffect(() => {
        const track = sliderRef.current;
        if (track) {
            track.addEventListener("scroll", updateScrollButtons);
            // Run initial check
            updateScrollButtons();

            // Run again after short delays to ensure flex widths and page layouts have computed
            const timer1 = setTimeout(updateScrollButtons, 100);
            const timer2 = setTimeout(updateScrollButtons, 500);

            window.addEventListener("resize", updateScrollButtons);
            window.addEventListener("load", updateScrollButtons);

            return () => {
                track.removeEventListener("scroll", updateScrollButtons);
                window.removeEventListener("resize", updateScrollButtons);
                window.removeEventListener("load", updateScrollButtons);
                clearTimeout(timer1);
                clearTimeout(timer2);
            };
        }
    }, []);

    const scroll = (direction) => {
        if (sliderRef.current) {
            const track = sliderRef.current;
            const cards = Array.from(track.querySelectorAll(".vehicle-card"));
            if (cards.length === 0) return;

            const scrollLeft = track.scrollLeft;

            // Find the index of the first card whose start edge is visible
            let currentIndex = cards.findIndex((card) => {
                return card.offsetLeft >= scrollLeft - 10; // 10px tolerance for float precision
            });

            if (currentIndex === -1) currentIndex = 0;

            let targetIndex = currentIndex;
            if (direction === "left") {
                targetIndex = Math.max(0, currentIndex - 1);
            } else {
                targetIndex = Math.min(cards.length - 1, currentIndex + 1);
            }

            const targetCard = cards[targetIndex];
            if (targetCard) {
                track.scrollTo({
                    left: targetCard.offsetLeft,
                    behavior: "smooth"
                });
            }
        }
    };

    return (
        <>
            <Navbar />
            <section className="vehicles-page">


                <div className="vehicles-page__inner">
                    <ScrollReveal tag="header" className="vehicles-page__header" variant="fade-up" duration={800}>
                        <h1 className="vehicles-page__heading">
                            More Than a Ride — Your Comfort Companion for Every Sri Lankan Journey
                        </h1>
                        <p className="vehicles-page__subheading">
                            Travel with confidence in carefully selected vehicles designed for comfortable airport transfers,
                            scenic day trips, family holidays, and unforgettable island-wide adventures.
                        </p>
                    </ScrollReveal>

                    {/* Navigation Buttons for Carousel */}
                    <div className="vehicles-slider__controls">
                        <button
                            type="button"
                            className="vehicles-slider__btn"
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                            aria-label="Scroll left"
                        >
                            <FaArrowLeft aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="vehicles-slider__btn"
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                            aria-label="Scroll right"
                        >
                            <FaArrowRight aria-hidden="true" />
                        </button>
                    </div>

                    {/* Carousel Slider */}
                    <div className="
                    ">
                        <div className="vehicles-slider__track-wrapper">
                            <div className="vehicles-slider__track" ref={sliderRef}>
                                {vehicleTypes.map((vehicle) => {
                                    // Dynamic image selection based on theme
                                    const currentImg = theme === "dark" ? vehicle.image.dark : vehicle.image.light;

                                    return (

                                        <div key={vehicle.id} className="vehicle-card" id={vehicle.id}>
                                            <div className="card-image">
                                                <img src={currentImg} alt={vehicle.name} loading="lazy" onLoad={updateScrollButtons} />
                                            </div>

                                            <div className="vehicle-card__content">
                                                <div className="vehicle-card__top">
                                                    <h2 className="vehicle-card__name">{vehicle.name}</h2>
                                                    <div className="vehicle-card__info-item">
                                                        <span className="vehicle-card__info-icon" aria-hidden="true">
                                                            <FaUsers />
                                                        </span>
                                                        <span>{vehicle.persons} Persons</span>
                                                    </div>
                                                </div>


                                                <div className="vehicle-card__info-list">


                                                    <div className="vehicle-card__info-item">
                                                        <span className="vehicle-card__info-icon" aria-hidden="true">
                                                            <FaSuitcase />
                                                        </span>
                                                        <span>{vehicle.luggage} Standard (70L) Suitcases</span>
                                                    </div>

                                                    <div className="vehicle-card__info-item">
                                                        <span className="vehicle-card__info-icon" aria-hidden="true">
                                                            <FaSnowflake />
                                                        </span>
                                                        <span>Air Conditioned</span>
                                                    </div>

                                                    <div className="vehicle-card__info-item">
                                                        <span className="vehicle-card__info-icon" aria-hidden="true">
                                                            <FaUserTie />
                                                        </span>
                                                        <span>Professional Driver</span>
                                                    </div>
                                                </div>

                                                {/* Comfortability rating stars */}
                                                <div className="vehicle-card__comfortability">
                                                    <span>Comfortability -</span>
                                                    <div className="vehicle-card__stars" aria-label={`Rating: ${vehicle.comfortability} out of 5 stars`}>
                                                        {[1, 2, 3, 4, 5].map((starIndex) => {
                                                            const isYellow = starIndex <= vehicle.comfortability;
                                                            return (
                                                                <span
                                                                    key={starIndex}
                                                                    className={`vehicle-card__star ${isYellow ? "vehicle-card__star--yellow" : "vehicle-card__star--ash"}`}
                                                                >
                                                                    <FaStar aria-hidden="true" />
                                                                </span>
                                                            );
                                                        })}
                                                    </div>
                                                </div>

                                                {/* Best for Tags */}
                                                <div className="vehicle-card__best-for">
                                                    <span className="vehicle-card__best-for-label">Best For :-</span>
                                                    <div className="vehicle-card__best-for-tags">
                                                        {vehicle.bestFor.map((tagText, idx) => (
                                                            <span key={idx} className="vehicle-card__tag">
                                                                {tagText}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Book Now Action */}
                                            <div className="vehicle-card__actions">
                                                <button type="button" className="vehicle-card__button">
                                                    Book Now
                                                    <span className="vehicle-card__button-arrow" aria-hidden="true">
                                                        <FaArrowRight />
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Vehicles;
