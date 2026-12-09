"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./ServiceCategories.css";

const SERVICE_CATEGORIES = [
    {
        id: "airport-transfers",
        lines: ["Airport Transfers"],
        image: "/images/Hero/Service/Airport Transfers.png",
        alt: "Airport Transfers in Sri Lanka - South Heaven Tours",
        href: "/airport-transfers",
    },
    {
        id: "day-tour",
        lines: ["Day tour"],
        image: "/images/Hero/Service/Day Tour.png",
        alt: "Day Tours across Sri Lanka - South Heaven Tours",
        href: "/services",
    },
    {
        id: "taxi-service",
        lines: ["Taxi Service"],
        image: "/images/Hero/Service/Taxi Service.png",
        alt: "Private Taxi Service in Sri Lanka - South Heaven Tours",
        href: "/services",
    },
    {
        id: "multi-day-tours",
        lines: ["Multi-day", "Tours"],
        image: "/images/Hero/Service/Multiday Tours.png",
        alt: "Multi-day Tours in Sri Lanka - South Heaven Tours",
        href: "/services",
    },
];

export default function ServiceCategories() {
    return (
        <section
            className="service-categories"
            aria-labelledby="service-categories-heading"
        >
            <div className="service-categories__inner">
                <ScrollReveal
                    className="service-categories__header"
                    variant="fade-up"
                    duration={800}
                >
                    <p className="service-categories__eyebrow">What We Give</p>
                    <h2
                        id="service-categories-heading"
                        className="service-categories__heading"
                    >
                        Most popular{" "}
                        <span className="service-categories__heading-bold">
                            Categories
                        </span>
                    </h2>
                </ScrollReveal>

                <div className="service-categories__grid">
                    {SERVICE_CATEGORIES.map((category, index) => (
                        <ScrollReveal
                            key={category.id}
                            variant="fade-up"
                            delay={index * 100}
                            duration={800}
                            className="service-categories__item"
                        >
                            <Link
                                href={category.href}
                                className="service-categories__card"
                                aria-label={category.lines.join(" ")}
                            >
                                <Image
                                    src={category.image}
                                    alt={category.alt}
                                    width={397}
                                    height={175}
                                    loading="eager"
                                    sizes="(max-width: 559px) 100vw, (max-width: 1023px) 50vw, 25vw"
                                    className="service-categories__image"
                                />
                                <span
                                    className="service-categories__overlay"
                                    aria-hidden="true"
                                />
                                <span className="service-categories__title">
                                    {category.lines.map((line, lineIdx) => (
                                        <span key={lineIdx}>{line}</span>
                                    ))}
                                </span>
                            </Link>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
