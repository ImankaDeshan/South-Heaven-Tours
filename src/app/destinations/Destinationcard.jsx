import { memo } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./Destinationcard.css";

function DestinationCard({ location, index = 0 }) {
    const detailHref = `/destinations/${location.slug}`;

    return (
        <ScrollReveal
            tag="li"
            className="destination-card"
            variant="fade-up"
            delay={(index % 3) * 100}
            duration={800}
        >
            <Link href={detailHref} className="destination-card__image-link" tabIndex={-1}>
                <img
                    src={location.image}
                    alt={location.name}
                    className="destination-card__image"
                    loading="lazy"
                    decoding="async"
                />
            </Link>

            <div className="destination-card__body">
                <h3 className="destination-card__name">{location.name}</h3>
                <p className="destination-card__excerpt">{location.excerpt}</p>
                <Link href={detailHref} className="destination-card__explore">
                    Explore more <FiArrowRight aria-hidden="true" />
                </Link>
            </div>
        </ScrollReveal>
    );
}

// Card list can be re-filtered frequently; memoize so unaffected cards don't re-render.
export default memo(DestinationCard);