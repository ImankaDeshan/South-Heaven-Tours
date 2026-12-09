"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaPlane, FaUserTie } from "react-icons/fa";
import { Ri24HoursLine } from "react-icons/ri";
import { BsArrowRightCircle } from "react-icons/bs";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import AirportBookingModal from "../../Components/AirportBookingModal.jsx";
import "./AirportTransfer.css";

const AIRPORT_IMAGE = "/images/Hero/Airport.png";

export default function AirportTransfer() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <section
            className="airport-transfer"
            aria-labelledby="airport-transfer-heading"
        >
            <div className="airport-transfer__inner">
                <ScrollReveal className="transfer-inner" variant="fade-up" duration={900}>
                    <div className="airport-transfer__card">
                        {/* Background Photographic Layer */}
                        <div className="airport-transfer__media" aria-hidden="true">
                            <Image
                                src={AIRPORT_IMAGE}
                                alt="Seamless Airport Transfers in Sri Lanka - South Heaven Tours"
                                fill
                                priority={false}
                                className="airport-transfer__image"
                                sizes="(max-width: 768px) 100vw, (max-width: 1240px) 100vw, 1240px"
                            />
                            <div className="airport-transfer__gradient-mask" />
                        </div>

                        {/* Foreground Content */}
                        <div className="airport-transfer__flex">
                            <div className="airport-transfer__content">
                                <h2 id="airport-transfer-heading" className="airport-transfer__heading">
                                    <span className="airport-transfer__heading-light">Seamless</span>{" "}
                                    <span className="airport-transfer__heading-bold">Airport Transfers</span>
                                    <span className="airport-transfer__heading-sub">Across Sri Lanka</span>
                                </h2>

                                <p className="airport-transfer__subtitle">
                                    Arrive in <strong>Sri Lanka</strong>, Travel with Peace of Mind.
                                </p>

                                {/* 3 Key Features */}
                                <div className="airport-transfer__features" role="list">
                                    {/* Feature 1: Flight Monitoring */}
                                    <div className="airport-transfer__feature" role="listitem">
                                        <div className="airport-transfer__icon-circle" aria-hidden="true">
                                            <FaPlane className="airport-transfer__plane-icon" />
                                        </div>
                                        <span className="airport-transfer__feature-label">
                                            Flight
                                            <br />
                                            Monitoring
                                        </span>
                                    </div>

                                    {/* Feature 2: 24/7 Available */}
                                    <div className="airport-transfer__feature" role="listitem">
                                        <div className="airport-transfer__icon-circle" aria-hidden="true">
                                            <Ri24HoursLine className="airport-transfer__feature-svg" />
                                        </div>
                                        <span className="airport-transfer__feature-label">
                                            24/7
                                            <br />
                                            Available
                                        </span>
                                    </div>

                                    {/* Feature 3: Experienced Drivers */}
                                    <div className="airport-transfer__feature" role="listitem">
                                        <div className="airport-transfer__icon-circle" aria-hidden="true">
                                            <FaUserTie className="airport-transfer__driver-icon" />
                                        </div>
                                        <span className="airport-transfer__feature-label">
                                            Experienced
                                            <br />
                                            Drivers
                                        </span>
                                    </div>
                                </div>

                                {/* CTA Actions */}
                                <div className="airport-transfer__actions">
                                    <button
                                        type="button"
                                        className="airport-transfer__btn"
                                        onClick={() => setIsBookingOpen(true)}
                                        aria-label="Book your airport transfer now"
                                    >
                                        <span>Book Now</span>
                                        <BsArrowRightCircle className="airport-transfer__btn-arrow" aria-hidden="true" />
                                    </button>

                                    <Link
                                        href="/airport-transfers"
                                        className="airport-transfer__btn airport-transfer__btn--secondary"
                                        aria-label="View more details about airport transfers"
                                    >
                                        <span>View More</span>
                                        <BsArrowRightCircle className="airport-transfer__btn-arrow" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            {/* Dedicated Airport Booking Modal with Arrivals / Drop off slider */}
            <AirportBookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
            />
        </section>
    );
}
