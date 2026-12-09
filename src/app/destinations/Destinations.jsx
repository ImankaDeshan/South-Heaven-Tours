"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Navbar from "../../Components/Navbar";
import DestinationFilterBar from "./Destinationfilterbar.jsx";
import DestinationCard from "./Destinationcard.jsx";
import { locations, categories } from "../../data/Locations.js";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./Destinations.css";


function Destinations() {
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");

    // Defers the expensive filter/re-render until typing pauses, keeping the input responsive.
    const deferredSearchTerm = useDeferredValue(searchTerm);

    const filteredLocations = useMemo(() => {
        const query = deferredSearchTerm.trim().toLowerCase();

        return locations.filter((location) => {
            const matchesCategory =
                activeCategory === "all" || location.categories.includes(activeCategory);
            const matchesSearch =
                query.length === 0 || location.name.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });
    }, [deferredSearchTerm, activeCategory]);

    return (
        <>
            <Navbar />
            <section className="destinations-page">

                <div className="destinations-page__inner">

                    <ScrollReveal tag="header" className="destinations-page__header" variant="fade-up" duration={800}>
                        <h1 className="destinations-page__heading">
                            Discover Sri Lanka's Most Breathtaking Destinations
                        </h1>
                        <p className="destinations-page__subheading">
                            From pristine beaches and lush highlands to ancient heritage sites and
                            thrilling wildlife safaris, discover unforgettable experiences across the
                            Pearl of the Indian Ocean.
                        </p>
                    </ScrollReveal>


                    {/* <div className="page-header">
                        <img src={Header} alt="Header" className="page-header__img" />
                    </div> */}

                    <ScrollReveal variant="fade-up" delay={150} duration={800}>
                        <DestinationFilterBar
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                            activeCategory={activeCategory}
                            onCategoryChange={setActiveCategory}
                            categories={categories}
                        />
                    </ScrollReveal>

                    {filteredLocations.length > 0 ? (
                        <ul className="destinations-page__grid">
                            {filteredLocations.map((location, index) => (
                                <DestinationCard key={location.slug} location={location} index={index} />
                            ))}
                        </ul>
                    ) : (
                        <p className="destinations-page__empty">
                            No destinations match your search just yet. Try a different keyword or
                            category.
                        </p>
                    )}
                </div>
            </section>
        </>
    );
}

export default Destinations;