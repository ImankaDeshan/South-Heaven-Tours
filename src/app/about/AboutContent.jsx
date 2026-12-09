"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaCompass,
    FaCarSide,
    FaHeart,
    FaShieldAlt,
    FaMapMarkerAlt,
    FaWhatsapp,
    FaRoute,
    FaClock,
    FaCheckCircle,
} from "react-icons/fa";
import Navbar from "../../Components/Navbar";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import BookingModal from "../../Components/BookingModal.jsx";
import "./About.css";

const STORY_IMAGE = "/images/About/about-story.jpg";
const HOSPITALITY_IMAGE = "/images/About/about-hospitality.jpg";
const SRI_LANKA_MAP = "/images/Sri Lanka.png";
const WHATSAPP_NUMBER = "94741011704";

const HIGHLIGHTS = [
    { value: "100%", label: "Private & Tailored Tours" },
    { value: "24/7", label: "Direct WhatsApp Support" },
    { value: "Island-Wide", label: "Airport to Hill Country" },
];

const CORE_PILLARS = [
    {
        icon: FaCompass,
        title: "Rooted in Local Knowledge",
        description:
            "Based in Ahangama along Sri Lanka's southern coast, we share authentic routes, hidden viewpoints, and genuine local insight beyond standard tourist stops.",
    },
    {
        icon: FaHeart,
        title: "Built Around Your Pace",
        description:
            "Every trip is flexible. Whether you want a sunrise climb at Sigiriya, a slow coastal drive, or extra time in Ella, your itinerary adapts to you.",
    },
    {
        icon: FaCarSide,
        title: "Comfortable Modern Fleet",
        description:
            "From economy cars and sedans to luxury SUVs and spacious vans, every vehicle is clean, air-conditioned, and matched to your group size and luggage.",
    },
    {
        icon: FaShieldAlt,
        title: "Trusted Chauffeur-Guides",
        description:
            "Travel with experienced, courteous, English-speaking drivers who prioritize your safety, punctuality, and peace of mind from arrival to departure.",
    },
];

const JOURNEY_STEPS = [
    {
        step: "01",
        title: "Share Your Plans",
        description:
            "Tell us your arrival dates, preferred destinations, or travel style through our booking form or WhatsApp.",
    },
    {
        step: "02",
        title: "Receive a Custom Plan",
        description:
            "We recommend the right vehicle and craft a clear, flexible route with transparent local pricing.",
    },
    {
        step: "03",
        title: "Travel Effortlessly",
        description:
            "Meet your dedicated driver at the airport or hotel and enjoy Sri Lanka at your own comfortable pace.",
    },
];

export default function AboutContent() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <>
            <Navbar />
            <main className="about-page">
                <div
                    className="about-page__bg-map"
                    style={{ backgroundImage: `url(${SRI_LANKA_MAP})` }}
                    aria-hidden="true"
                />

                <div className="about-page__inner">
                    {/* Page Header */}
                    <ScrollReveal
                        tag="header"
                        className="about-page__header"
                        variant="fade-up"
                        duration={800}
                    >
                        <p className="about-page__eyebrow">About South Heaven Tours</p>
                        <h1 className="about-page__heading">
                            Your Local Partner for Unforgettable Sri Lankan Journeys
                        </h1>
                        <p className="about-page__subheading">
                            From seamless airport pickups in Colombo to scenic hill country escapes,
                            wildlife safaris, and sun-soaked southern beaches, South Heaven Tours
                            creates private travel experiences shaped around you.
                        </p>
                    </ScrollReveal>

                    {/* Section 1: Our Story */}
                    <section className="about-story" aria-labelledby="about-story-heading">
                        <ScrollReveal
                            className="about-story__media-col"
                            variant="fade-right"
                            duration={850}
                        >
                            <div className="about-story__image-frame">
                                <Image
                                    src={STORY_IMAGE}
                                    alt="Private touring van along Sri Lanka's southern coast - South Heaven Tours"
                                    fill
                                    priority
                                    sizes="(max-width: 900px) 100vw, 50vw"
                                    className="about-story__image"
                                />
                                <div className="about-story__location-badge">
                                    <FaMapMarkerAlt aria-hidden="true" />
                                    <span>Ahangama, Southern Sri Lanka</span>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal
                            className="about-story__content-col"
                            variant="fade-left"
                            delay={120}
                            duration={850}
                        >
                            <p className="about-section__eyebrow">Our Story</p>
                            <h2 id="about-story-heading" className="about-section__heading">
                                Warm Sri Lankan Hospitality,{" "}
                                <span>Built Around Every Traveler</span>
                            </h2>
                            <p className="about-story__text">
                                South Heaven Tours began in the coastal town of Ahangama with a
                                simple goal: to help visitors experience Sri Lanka not as rushed
                                tourists, but as welcome guests. We believe the best memories happen
                                when reliable transport meets genuine local warmth.
                            </p>
                            <p className="about-story__text">
                                Whether you are arriving at Bandaranaike International Airport for a
                                week-long island circuit, planning a spontaneous day trip from the
                                south coast, or booking a point-to-point private taxi, our team takes
                                care of every mile so you can focus on the journey.
                            </p>

                            <div className="about-story__stats">
                                {HIGHLIGHTS.map((item) => (
                                    <div key={item.label} className="about-stat">
                                        <span className="about-stat__value">{item.value}</span>
                                        <span className="about-stat__label">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </section>

                    {/* Section 2: Mission & Promise */}
                    <section className="about-mission" aria-label="Our mission and promise">
                        <ScrollReveal
                            className="about-mission__card"
                            variant="fade-up"
                            duration={800}
                        >
                            <span className="about-mission__tag">Our Mission</span>
                            <h2 className="about-mission__title">
                                Travel Without Stress or Rigid Schedules
                            </h2>
                            <p className="about-mission__text">
                                We design private transfers, day excursions, and multi-day tours
                                that adapt to your pace, preferences, and budget—delivering comfort,
                                safety, and authentic discovery across every province of Sri Lanka.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal
                            className="about-mission__card"
                            variant="fade-up"
                            delay={120}
                            duration={800}
                        >
                            <span className="about-mission__tag">Our Promise</span>
                            <h2 className="about-mission__title">
                                Honest Service From First Hello to Final Drop-Off
                            </h2>
                            <p className="about-mission__text">
                                Clear communication, punctual pickups, well-maintained vehicles,
                                and local drivers who go the extra mile—with real-time assistance
                                whenever you need it via WhatsApp or email.
                            </p>
                        </ScrollReveal>
                    </section>

                    {/* Section 3: What Sets Us Apart + Demo Image 2 */}
                    <section className="about-values" aria-labelledby="about-values-heading">
                        <ScrollReveal
                            className="about-values__content-col"
                            variant="fade-right"
                            duration={850}
                        >
                            <p className="about-section__eyebrow">Why Travel With Us</p>
                            <h2 id="about-values-heading" className="about-section__heading">
                                Thoughtful Details That <span>Make Every Mile Better</span>
                            </h2>

                            <div className="about-values__list">
                                {CORE_PILLARS.map((pillar) => {
                                    const Icon = pillar.icon;
                                    return (
                                        <div key={pillar.title} className="about-value-item">
                                            <span
                                                className="about-value-item__icon"
                                                aria-hidden="true"
                                            >
                                                <Icon />
                                            </span>
                                            <div>
                                                <h3 className="about-value-item__title">
                                                    {pillar.title}
                                                </h3>
                                                <p className="about-value-item__desc">
                                                    {pillar.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </ScrollReveal>

                        <ScrollReveal
                            className="about-values__media-col"
                            variant="fade-left"
                            delay={120}
                            duration={850}
                        >
                            <div className="about-values__image-frame">
                                <Image
                                    src={HOSPITALITY_IMAGE}
                                    alt="Travelers enjoying scenic Sri Lankan hill country with South Heaven Tours"
                                    fill
                                    sizes="(max-width: 900px) 100vw, 48vw"
                                    className="about-values__image"
                                />
                            </div>
                            <div className="about-values__caption-card">
                                <FaCheckCircle
                                    className="about-values__caption-icon"
                                    aria-hidden="true"
                                />
                                <div>
                                    <p className="about-values__caption-title">
                                        Chauffeur-Driven Comfort
                                    </p>
                                    <p className="about-values__caption-sub">
                                        Air-conditioned cars, SUVs &amp; vans tailored to your group
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </section>

                    {/* Section 4: How It Works */}
                    <section className="about-process" aria-labelledby="about-process-heading">
                        <ScrollReveal
                            className="about-process__header"
                            variant="fade-up"
                            duration={800}
                        >
                            <p className="about-section__eyebrow">Simple Process</p>
                            <h2 id="about-process-heading" className="about-section__heading">
                                How Your Journey <span>Comes Together</span>
                            </h2>
                        </ScrollReveal>

                        <div className="about-process__grid">
                            {JOURNEY_STEPS.map((item, idx) => (
                                <ScrollReveal
                                    key={item.step}
                                    variant="fade-up"
                                    delay={idx * 100}
                                    duration={800}
                                    className="about-process__card"
                                >
                                    <span className="about-process__step">{item.step}</span>
                                    <h3 className="about-process__title">{item.title}</h3>
                                    <p className="about-process__desc">{item.description}</p>
                                </ScrollReveal>
                            ))}
                        </div>
                    </section>

                    {/* Section 5: Bottom CTA Banner */}
                    <ScrollReveal
                        className="about-cta"
                        variant="fade-up"
                        duration={850}
                    >
                        <div className="about-cta__content">
                            <p className="about-cta__eyebrow">
                                <FaClock aria-hidden="true" />
                                <span>Ready When You Are</span>
                            </p>
                            <h2 className="about-cta__heading">
                                Let&apos;s Plan Your Sri Lanka Story Together
                            </h2>
                            <p className="about-cta__text">
                                Need an airport transfer, a custom multi-day tour, or quick advice on
                                routes and vehicles? Reach out and our local team will respond
                                promptly.
                            </p>
                        </div>

                        <div className="about-cta__actions">
                            <button
                                type="button"
                                className="about-cta__btn about-cta__btn--primary"
                                onClick={() => setIsBookingOpen(true)}
                            >
                                <FaRoute aria-hidden="true" />
                                <span>Plan Your Journey</span>
                            </button>

                            <a
                                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-cta__btn about-cta__btn--whatsapp"
                            >
                                <FaWhatsapp aria-hidden="true" />
                                <span>Chat on WhatsApp</span>
                            </a>

                            <Link
                                href="/vehicles"
                                className="about-cta__btn about-cta__btn--secondary"
                            >
                                <FaCarSide aria-hidden="true" />
                                <span>Explore Our Fleet</span>
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </main>

            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
            />
        </>
    );
}
