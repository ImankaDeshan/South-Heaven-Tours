"use client";

import Image from "next/image";
import Link from "next/link";
import { FaUsers, FaSuitcase, FaArrowRight } from "react-icons/fa";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import { useTheme } from "../../Components/Themecontent";
import { vehicleTypes } from "../../data/vehicletype.js";
import "./VehiclesSection.css";

export default function VehiclesSection() {
    const { theme, mounted } = useTheme();
    const isDark = mounted && theme === "dark";

    return (
        <section
            className="home-vehicles"
            aria-labelledby="home-vehicles-heading"
        >
            <div className="home-vehicles__inner">
                <ScrollReveal
                    className="home-vehicles__header"
                    variant="fade-up"
                    duration={800}
                >
                    <div className="home-vehicles__title-group">
                        <p className="home-vehicles__eyebrow">Our Fleet</p>
                        <h2
                            id="home-vehicles-heading"
                            className="home-vehicles__heading"
                        >
                            Vehicles for <span>Every Journey</span>
                        </h2>
                    </div>

                    <Link href="/vehicles" className="home-vehicles__view-all">
                        <span>View Full Fleet</span>
                        <FaArrowRight aria-hidden="true" />
                    </Link>
                </ScrollReveal>

                <div className="home-vehicles__grid">
                    {vehicleTypes.map((vehicle, index) => {
                        const imgSrc = isDark
                            ? vehicle.image.dark
                            : vehicle.image.light;

                        return (
                            <ScrollReveal
                                key={vehicle.id}
                                variant="fade-up"
                                delay={index * 80}
                                duration={750}
                                className="home-vehicles__item"
                            >
                                <Link
                                    href={`/vehicles#${vehicle.id}`}
                                    className="home-vehicles__card"
                                    aria-label={`${vehicle.name}, ${vehicle.persons} persons, ${vehicle.luggage} suitcases`}
                                >
                                    <div className="home-vehicles__media">
                                        <Image
                                            src={imgSrc}
                                            alt={vehicle.name}
                                            fill
                                            sizes="(max-width: 639px) 220px, (max-width: 1023px) 220px, 20vw"
                                            className="home-vehicles__image"
                                        />
                                    </div>

                                    <div className="home-vehicles__body">
                                        <h3 className="home-vehicles__name">
                                            {vehicle.name}
                                        </h3>

                                        <div className="home-vehicles__specs">
                                            <span className="home-vehicles__spec">
                                                <FaUsers aria-hidden="true" />
                                                <span>{vehicle.persons}</span>
                                            </span>
                                            <span className="home-vehicles__spec">
                                                <FaSuitcase aria-hidden="true" />
                                                <span>{vehicle.luggage} Bags</span>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
