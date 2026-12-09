"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { FaCompass, FaRoute, FaCarSide } from "react-icons/fa";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import BookingModal from "../../Components/BookingModal.jsx";
import "./PlanTrip.css";

const COUPLE_IMAGE = "/images/Hero/Touristcouple.png";

export default function PlanTrip() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <section className="plan-trip" aria-labelledby="plan-trip-title">
            <div className="plan-trip__inner">
                {/* Left: Graphic image */}
                <div className="plan-trip__media-col">
                    <ScrollReveal variant="fade-right" duration={900}>
                        <div className="plan-trip__image-wrapper">
                            <Image
                                src={COUPLE_IMAGE}
                                alt="Couple exploring Sri Lanka with South Heaven Tours"
                                width={670}
                                height={768}
                                className="plan-trip__image"
                                loading="lazy"
                            />
                        </div>
                    </ScrollReveal>
                </div>

                {/* Right: Text content & CTA buttons */}
                <div className="plan-trip__content-col">
                    <ScrollReveal variant="fade-left" duration={900} delay={150}>
                        <div className="plan-trip__eyebrow">
                            <FaCompass className="plan-trip__eyebrow-icon" aria-hidden="true" />
                            <span>Plan Your Journey</span>
                        </div>

                        <h2 id="plan-trip-title" className="plan-trip__title">
                            <span className="plan-trip__title-bold">Your Sri Lanka Story</span>{" "}
                            <span className="plan-trip__title-light">Starts Here</span>
                        </h2>

                        <p className="plan-trip__description">
                            From the sun-kissed shores of the South to the misty mountains of the hill country, 
                            from ancient wonders and wild landscapes to vibrant local life and unforgettable sunsets, 
                            discover the heart of Sri Lanka through a journey built around you. your destinations, 
                            your pace, your moments, and the memories you’ll take home.
                        </p>

                        <div className="plan-trip__actions">
                            <button
                                type="button"
                                className="plan-trip__btn plan-trip__btn--primary"
                                onClick={() => setIsBookingOpen(true)}
                                aria-label="Plan your journey now"
                            >
                                <FaRoute className="plan-trip__btn-icon" aria-hidden="true" />
                                <span>Plan Your Journey</span>
                            </button>

                            <Link
                                href="/vehicles"
                                className="plan-trip__btn plan-trip__btn--secondary"
                                aria-label="Explore our fleet of vehicles"
                            >
                                <FaCarSide className="plan-trip__btn-icon" aria-hidden="true" />
                                <span>Explore our Vehicles</span>
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </div>

            {/* Booking Modal */}
            <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        </section>
    );
}
