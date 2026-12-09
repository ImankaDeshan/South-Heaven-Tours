"use client";

import { useState, useEffect } from "react";
import { 
    FaCompass, 
    FaHeart, 
    FaCarSide, 
    FaShieldAlt, 
    FaRoute, 
    FaWhatsapp 
} from "react-icons/fa";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./WhyChooseUs.css";

const WHY_CHOOSE_US_ITEMS = [
    {
        title: "Local Expertise",
        description: "Discover Sri Lanka through local knowledge and authentic experiences.",
        icon: FaCompass,
    },
    {
        title: "Made for You",
        description: "Flexible journeys designed around your plans, not a fixed itinerary.",
        icon: FaHeart,
    },
    {
        title: "Private & Comfortable",
        description: "Travel privately in a comfortable chauffeur-driven vehicle.",
        icon: FaCarSide,
    },
    {
        title: "Travel With Confidence",
        description: "Reliable service and experienced drivers throughout your journey.",
        icon: FaShieldAlt,
    },
    {
        title: "Flexible Journeys",
        description: "From quick day trips to island-wide adventures, travel at your own pace.",
        icon: FaRoute,
    },
    {
        title: "Easy to Reach",
        description: "Get quick assistance whenever you need it through WhatsApp.",
        icon: FaWhatsapp,
    },
];

export default function WhyChooseUs() {
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (!e.target.closest(".why-choose-us__card")) {
                setActiveIndex(null);
            }
        };

        document.addEventListener("click", handleOutsideClick);
        document.addEventListener("touchstart", handleOutsideClick);

        return () => {
            document.removeEventListener("click", handleOutsideClick);
            document.removeEventListener("touchstart", handleOutsideClick);
        };
    }, []);

    const handleToggle = (index) => {
        setActiveIndex(prev => prev === index ? null : index);
    };

    return (
        <section className="why-choose-us" aria-labelledby="why-choose-us-heading">
            <div className="why-choose-us__inner">
                <ScrollReveal className="why-choose-us__header" variant="fade-up" duration={800}>
                    <span className="why-choose-us__eyebrow">Why Choose Us</span>
                    <h2 id="why-choose-us-heading" className="why-choose-us__heading">
                        Travel Sri Lanka With Confidence
                    </h2>
                </ScrollReveal>

                <div className="why-choose-us__grid">
                    {WHY_CHOOSE_US_ITEMS.map((item, index) => {
                        const IconComponent = item.icon;
                        return (
                            <ScrollReveal
                                key={index}
                                variant="fade-up"
                                delay={index * 100}
                                duration={800}
                            >
                                <div
                                    className={`why-choose-us__card ${activeIndex === index ? "active" : ""}`}
                                    onClick={() => handleToggle(index)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            handleToggle(index);
                                        }
                                    }}
                                    tabIndex={0}
                                    role="button"
                                    aria-haspopup="true"
                                    aria-expanded={activeIndex === index}
                                >
                                    <div className="why-choose-us__icon-wrap">
                                        <IconComponent aria-hidden="true" />
                                    </div>
                                    <h3 className="why-choose-us__card-title">{item.title}</h3>
                                    
                                    <div className="why-choose-us__bubble" role="tooltip">
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
