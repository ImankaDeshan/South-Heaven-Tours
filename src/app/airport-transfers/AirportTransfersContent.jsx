"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaPlane,
    FaPlaneArrival,
    FaPlaneDeparture,
    FaUserTie,
    FaShieldAlt,
    FaMapMarkerAlt,
    FaWhatsapp,
    FaUsers,
    FaSuitcase,
    FaCheckCircle,
    FaArrowRight,
    FaClock,
} from "react-icons/fa";
import { Ri24HoursLine } from "react-icons/ri";
import { BsArrowRightCircle } from "react-icons/bs";
import Navbar from "../../Components/Navbar";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import AirportBookingModal from "../../Components/AirportBookingModal.jsx";
import { useTheme } from "../../Components/Themecontent";
import { vehicleTypes } from "../../data/vehicletype.js";
import "./AirportTransfers.css";

const AIRPORT_HERO_IMAGE = "/images/Hero/Airport.png";
const SRI_LANKA_MAP = "/images/Sri Lanka.png";
const WHATSAPP_NUMBER = "94741011704";

const TRANSFER_HIGHLIGHTS = [
    {
        icon: FaPlane,
        title: "Real-Time Flight Monitoring",
        description:
            "We track your flight status automatically so your driver is waiting at arrivals even if your flight lands early or faces delays.",
    },
    {
        icon: Ri24HoursLine,
        title: "24/7 Pickup & Drop-Off",
        description:
            "Late-night landings or early-morning departures—our drivers operate around the clock every day of the year.",
    },
    {
        icon: FaUserTie,
        title: "Experienced Local Drivers",
        description:
            "Travel with courteous, English-speaking chauffeurs who assist with luggage and know every expressway and coastal route.",
    },
    {
        icon: FaShieldAlt,
        title: "Transparent Fixed Pricing",
        description:
            "Clear upfront rates with no surprise surcharges, clean air-conditioned vehicles, and direct support on WhatsApp.",
    },
];

const TRANSFER_MODES = [
    {
        icon: FaPlaneArrival,
        tag: "Arrivals",
        title: "Airport Pickup (CMB / HRI)",
        points: [
            "Meet & greet at the arrivals paging area with your name board",
            "Complimentary waiting buffer while you clear customs and collect bags",
            "Direct private drive via Southern or Central Expressway to your hotel",
        ],
    },
    {
        icon: FaPlaneDeparture,
        tag: "Departures",
        title: "Airport Drop-Off",
        points: [
            "Punctual pickup right from your hotel, villa, or guesthouse",
            "Smart departure timing planned around traffic and check-in windows",
            "Spacious luggage capacity for surfboards, suitcases, and family gear",
        ],
    },
];

const POPULAR_ROUTES = [
    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Ahangama",
        duration: "Approx. 2 hrs 30 mins",
        routeNote: "Via Southern Expressway",
    },

    {
        from: "Bandaranaike International Airport (CMB)",
        short: "Airport -> Weligama",
        to: "Airport -> Weligama",
        duration: "Approx. 2 hrs 30 mins",
        routeNote: "Via Southern Expressway",
    },

    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Mirissa",
        duration: "Approx. 2 hrs 30 mins",
        routeNote: "Via Southern Expressway",
    },

    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Hirikeitya",
        duration: "Approx. 2 hrs 30 mins",
        routeNote: "Via Southern Expressway",
    },

    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Galle",
        duration: "Approx. 2 hrs 15 mins",
        routeNote: "Via Southern Expressway",
    },

    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Unawatuna",
        duration: "Approx. 2 hrs 15 mins",
        routeNote: "Via Southern Expressway",
    },

    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Colombo City",
        duration: "Approx. 45 mins",
        routeNote: "Via Katunayake Expressway",
    },
    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Kandy",
        duration: "Approx. 3 hrs 30 mins",
        routeNote: "Scenic Hill Country Route",
    },
    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Ella",
        duration: "Approx. 5 hrs 30 mins",
        routeNote: "Southern or Highland Route",
    },
    {
        from: "Bandaranaike International Airport (CMB)",
        to: "Airport -> Sigiriya & Dambulla",
        duration: "Approx. 3 hrs 45 mins",
        routeNote: "Cultural Triangle Direct",
    },
];

function getRouteDestination(routeTo) {
    const cleanName = routeTo.replace(/^Airport\s*->\s*/i, "").trim();
    return cleanName ? `${cleanName}, Sri Lanka` : "";
}

export default function AirportTransfersContent() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [selectedDestination, setSelectedDestination] = useState("");
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    const handleOpenBooking = (destination = "") => {
        setSelectedDestination(destination);
        setIsBookingOpen(true);
    };

    return (
        <>
            <Navbar />
            <main className="airport-page">
                <div
                    className="airport-page__bg-map"
                    style={{ backgroundImage: `url(${SRI_LANKA_MAP})` }}
                    aria-hidden="true"
                />

                <div className="airport-page__inner">
                    {/* Hero Section */}
                    <section className="airport-hero" aria-labelledby="airport-page-heading">
                        <ScrollReveal
                            className="airport-hero__content"
                            variant="fade-right"
                            duration={800}
                        >
                            <p className="airport-page__eyebrow">
                                Airport Transfers · Sri Lanka
                            </p>
                            <h1 id="airport-page-heading" className="airport-page__heading">
                                Seamless Airport Pickups &amp; Drop-Offs{" "}
                                <span>Across Sri Lanka</span>
                            </h1>
                            <p className="airport-page__subheading">
                                Start and end your Sri Lankan holiday with zero stress. South Heaven
                                Tours provides private, air-conditioned transfers between
                                Bandaranaike International Airport (CMB), Mattala Airport (HRI), and
                                every destination across the island.
                            </p>

                            <div className="airport-hero__badges">
                                <span className="airport-hero__badge">
                                    <FaCheckCircle aria-hidden="true" />
                                    <span>Flight Tracking Included</span>
                                </span>
                                <span className="airport-hero__badge">
                                    <FaCheckCircle aria-hidden="true" />
                                    <span>24/7 Door-to-Door Service</span>
                                </span>
                                <span className="airport-hero__badge">
                                    <FaCheckCircle aria-hidden="true" />
                                    <span>Private Chauffeur-Driven Vehicles</span>
                                </span>
                            </div>

                            <div className="airport-hero__actions">
                                <button
                                    type="button"
                                    className="airport-page__btn airport-page__btn--primary"
                                    onClick={() => handleOpenBooking("")}
                                >
                                    <span>Book Airport Transfer</span>
                                    <BsArrowRightCircle aria-hidden="true" />
                                </button>

                                <a
                                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="airport-page__btn airport-page__btn--whatsapp"
                                >
                                    <FaWhatsapp aria-hidden="true" />
                                    <span>Quick Quote on WhatsApp</span>
                                </a>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal
                            className="airport-hero__media"
                            variant="fade-left"
                            delay={120}
                            duration={850}
                        >
                            <div className="airport-hero__image-card">
                                <Image
                                    src={AIRPORT_HERO_IMAGE}
                                    alt="Seamless Airport Transfers in Sri Lanka - South Heaven Tours"
                                    fill
                                    priority
                                    sizes="(max-width: 900px) 100vw, 48vw"
                                    className="airport-hero__image"
                                />
                                <div className="airport-hero__location-pill">
                                    <FaMapMarkerAlt aria-hidden="true" />
                                    <span>CMB Katunayake · Island-Wide Transfers</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    </section>

                    {/* Arrivals & Departures */}
                    <section
                        className="airport-modes"
                        aria-labelledby="airport-modes-heading"
                    >
                        <ScrollReveal
                            className="airport-section__header"
                            variant="fade-up"
                            duration={800}
                        >
                            <p className="airport-page__eyebrow">How We Serve You</p>
                            <h2 id="airport-modes-heading" className="airport-section__heading">
                                Tailored for Both <span>Arrivals &amp; Departures</span>
                            </h2>
                        </ScrollReveal>

                        <div className="airport-modes__grid">
                            {TRANSFER_MODES.map((mode, idx) => {
                                const Icon = mode.icon;
                                return (
                                    <ScrollReveal
                                        key={mode.tag}
                                        variant="fade-up"
                                        delay={idx * 100}
                                        duration={800}
                                        className="airport-mode-card"
                                    >
                                        <div className="airport-mode-card__top">
                                            <span
                                                className="airport-mode-card__icon"
                                                aria-hidden="true"
                                            >
                                                <Icon />
                                            </span>
                                            <div>
                                                <span className="airport-mode-card__tag">
                                                    {mode.tag}
                                                </span>
                                                <h3 className="airport-mode-card__title">
                                                    {mode.title}
                                                </h3>
                                            </div>
                                        </div>

                                        <ul className="airport-mode-card__list">
                                            {mode.points.map((point) => (
                                                <li key={point}>
                                                    <FaCheckCircle aria-hidden="true" />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </section>

                    {/* Why Book With Us */}
                    <section
                        className="airport-benefits"
                        aria-labelledby="airport-benefits-heading"
                    >
                        <ScrollReveal
                            className="airport-section__header"
                            variant="fade-up"
                            duration={800}
                        >
                            <p className="airport-page__eyebrow">Travel With Peace of Mind</p>
                            <h2
                                id="airport-benefits-heading"
                                className="airport-section__heading"
                            >
                                Included With Every <span>Airport Transfer</span>
                            </h2>
                        </ScrollReveal>

                        <div className="airport-benefits__grid">
                            {TRANSFER_HIGHLIGHTS.map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <ScrollReveal
                                        key={item.title}
                                        variant="fade-up"
                                        delay={idx * 80}
                                        duration={800}
                                        className="airport-benefit-card"
                                    >
                                        <span
                                            className="airport-benefit-card__icon"
                                            aria-hidden="true"
                                        >
                                            <Icon />
                                        </span>
                                        <h3 className="airport-benefit-card__title">
                                            {item.title}
                                        </h3>
                                        <p className="airport-benefit-card__desc">
                                            {item.description}
                                        </p>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </section>

                    {/* Popular Routes */}
                    <section
                        className="airport-routes"
                        aria-labelledby="airport-routes-heading"
                    >
                        <ScrollReveal
                            className="airport-section__header"
                            variant="fade-up"
                            duration={800}
                        >
                            <p className="airport-page__eyebrow">Popular Destinations</p>
                            <h2 id="airport-routes-heading" className="airport-section__heading">
                                Direct Airport Routes <span>From Colombo (CMB)</span>
                            </h2>
                        </ScrollReveal>

                        <div className="airport-routes__grid">
                            {POPULAR_ROUTES.map((route, idx) => (
                                <ScrollReveal
                                    key={route.to}
                                    variant="fade-up"
                                    delay={idx * 70}
                                    duration={750}
                                    className="airport-route-card"
                                >
                                    <div className="airport-route-card__top">
                                        <span className="airport-route-card__from">
                                            {route.from}
                                        </span>
                                        <h3 className="airport-route-card__to">{route.to}</h3>
                                    </div>

                                    <div className="airport-route-card__meta">
                                        <span>
                                            <FaClock aria-hidden="true" />
                                            {route.duration}
                                        </span>
                                        <span>{route.routeNote}</span>
                                    </div>

                                    <button
                                        type="button"
                                        className="airport-route-card__btn"
                                        onClick={() => handleOpenBooking(getRouteDestination(route.to))}
                                    >
                                        <span>Book Transfer</span>
                                        <FaArrowRight aria-hidden="true" />
                                    </button>
                                </ScrollReveal>
                            ))}
                        </div>
                    </section>

                    {/* Vehicle Fleet Strip */}
                    <section
                        className="airport-fleet"
                        aria-labelledby="airport-fleet-heading"
                    >
                        <ScrollReveal
                            className="airport-fleet__header"
                            variant="fade-up"
                            duration={800}
                        >
                            <div>
                                <p className="airport-page__eyebrow">Choose Your Ride</p>
                                <h2
                                    id="airport-fleet-heading"
                                    className="airport-section__heading"
                                >
                                    Comfortable Vehicles for <span>Any Group &amp; Luggage</span>
                                </h2>
                            </div>

                            <Link href="/vehicles" className="airport-fleet__all-link">
                                <span>View Full Fleet</span>
                                <FaArrowRight aria-hidden="true" />
                            </Link>
                        </ScrollReveal>

                        <div className="airport-fleet__grid">
                            {vehicleTypes.map((vehicle, idx) => {
                                const imgSrc = isDark
                                    ? vehicle.image.dark
                                    : vehicle.image.light;

                                return (
                                    <ScrollReveal
                                        key={vehicle.id}
                                        variant="fade-up"
                                        delay={idx * 70}
                                        duration={750}
                                        className="airport-fleet__item"
                                    >
                                        <Link
                                            href={`/vehicles#${vehicle.id}`}
                                            className="airport-fleet__card"
                                        >
                                            <div className="airport-fleet__media">
                                                <Image
                                                    src={imgSrc}
                                                    alt={vehicle.name}
                                                    fill
                                                    sizes="(max-width: 639px) 220px, 20vw"
                                                    className="airport-fleet__image"
                                                />
                                            </div>
                                            <div className="airport-fleet__body">
                                                <h3 className="airport-fleet__name">
                                                    {vehicle.name}
                                                </h3>
                                                <div className="airport-fleet__specs">
                                                    <span>
                                                        <FaUsers aria-hidden="true" />
                                                        {vehicle.persons}
                                                    </span>
                                                    <span>
                                                        <FaSuitcase aria-hidden="true" />
                                                        {vehicle.luggage} Bags
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    </section>

                    {/* Bottom CTA Banner */}
                    <ScrollReveal className="airport-cta" variant="fade-up" duration={850}>
                        <div className="airport-cta__content">
                            <p className="airport-cta__eyebrow">
                                <FaPlane aria-hidden="true" />
                                <span>24/7 Airport Pickup &amp; Drop-Off</span>
                            </p>
                            <h2 className="airport-cta__heading">
                                Land Relaxed. Leave the Drive to Us.
                            </h2>
                            <p className="airport-cta__text">
                                Reserve your private airport transfer in seconds or message us
                                directly on WhatsApp for custom drop-off stops and multi-city plans.
                            </p>
                        </div>

                        <div className="airport-cta__actions">
                            <button
                                type="button"
                                className="airport-page__btn airport-page__btn--accent"
                                onClick={() => handleOpenBooking("")}
                            >
                                <span>Book Now</span>
                                <BsArrowRightCircle aria-hidden="true" />
                            </button>

                            <Link
                                href="/contact"
                                className="airport-page__btn airport-page__btn--outline-light"
                            >
                                <span>Contact Us</span>
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </main>

            <AirportBookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                initialDestination={selectedDestination}
            />
        </>
    );
}
