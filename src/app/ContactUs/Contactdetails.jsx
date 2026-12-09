import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaTripadvisor } from "react-icons/fa";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./Contactdetails.css";

const CONTACT_EMAIL = "southheaventours@gmail.com";
const CONTACT_PHONE_DISPLAY = "+94 76 890 2256";
const CONTACT_PHONE_LINK = "+94768902256";
const CONTACT_ADDRESS = "No. 45, Galle Road, Hikkaduwa, Sri Lanka";
const CONTACT_HOURS = "Daily: 8:00 AM - 10:00 PM (IST)";

const socialLinks = [
    { label: "Instagram", href: "https://instagram.com", icon: FaInstagram, className: "social-icon--instagram" },
    { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF, className: "social-icon--facebook" },
    { label: "Tripadvisor", href: "https://tripadvisor.com", icon: FaTripadvisor, className: "social-icon--tripadvisor" },
];

function ContactDetails() {
    return (
        <div className="contact-details">
            <ScrollReveal variant="fade-up" duration={700}>
                <h2 className="contact-details__heading">Get In Touch</h2>
                <p className="contact-details__intro">
                    We're here to assist you with your travels. Reach out to us via any of the channels below.
                </p>
            </ScrollReveal>

            <div className="contact-details__cards">
                <ScrollReveal className="contact-details__card" variant="fade-up" delay={0} duration={600}>
                    <span className="contact-details__icon">
                        <FiMail aria-hidden="true" />
                    </span>
                    <div className="contact-details__content">
                        <p className="contact-details__label">Email Address</p>
                        <a className="contact-details__value" href={`mailto:${CONTACT_EMAIL}`}>
                            {CONTACT_EMAIL}
                        </a>
                    </div>
                </ScrollReveal>

                <ScrollReveal className="contact-details__card" variant="fade-up" delay={100} duration={600}>
                    <span className="contact-details__icon">
                        <FiPhone aria-hidden="true" />
                    </span>
                    <div className="contact-details__content">
                        <p className="contact-details__label">Phone & WhatsApp</p>
                        <a className="contact-details__value" href={`tel:${CONTACT_PHONE_LINK}`}>
                            {CONTACT_PHONE_DISPLAY}
                        </a>
                    </div>
                </ScrollReveal>

                <ScrollReveal className="contact-details__card" variant="fade-up" delay={200} duration={600}>
                    <span className="contact-details__icon">
                        <FiMapPin aria-hidden="true" />
                    </span>
                    <div className="contact-details__content">
                        <p className="contact-details__label">Main Office</p>
                        <span className="contact-details__value">
                            {CONTACT_ADDRESS}
                        </span>
                    </div>
                </ScrollReveal>

                <ScrollReveal className="contact-details__card" variant="fade-up" delay={300} duration={600}>
                    <span className="contact-details__icon">
                        <FiClock aria-hidden="true" />
                    </span>
                    <div className="contact-details__content">
                        <p className="contact-details__label">Business Hours</p>
                        <span className="contact-details__value">
                            {CONTACT_HOURS}
                        </span>
                    </div>
                </ScrollReveal>
            </div>

            <ScrollReveal className="contact-details__social-section" variant="fade-up" delay={400} duration={800}>
                <h3 className="contact-details__social-heading">Follow Us</h3>
                <div className="contact-details__social-list">
                    {socialLinks.map(({ label, href, icon: Icon, className }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className={`social-icon ${className}`}
                        >
                            <Icon aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </ScrollReveal>
        </div>
    );
}

export default ContactDetails;