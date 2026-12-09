import Navbar from "../../../Components/Navbar";
import { locations } from "../../../data/Locations.js";
import { redirect } from "next/navigation";
import Link from "next/link";
import "./Destinationdetail.css";

export default async function DestinationDetailPage({ params }) {
    const { slug } = await params;
    const location = locations.find((item) => item.slug === slug);

    if (!location) {
        redirect("/");
    }

    return (
        <>
            <Navbar />
            <article className="destination-detail">
                <div
                    className="destination-detail__hero"
                    style={{ backgroundImage: `url(${location.image})` }}
                >
                    <div className="destination-detail__hero-overlay" />
                    <div className="destination-detail__hero-content">
                        <Link href="/" className="destination-detail__back">
                            &larr; Back to destinations
                        </Link>
                        <h1>{location.name}</h1>
                    </div>
                </div>

                <div className="destination-detail__body">
                    <p>{location.description}</p>
                </div>
            </article>
        </>
    );
}
