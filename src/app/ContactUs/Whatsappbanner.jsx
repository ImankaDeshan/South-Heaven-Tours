import { FaWhatsapp, FaRegClock } from "react-icons/fa";
import { HiOutlineStatusOnline } from "react-icons/hi";
import "./Whatsappbanner.css";

const WHATSAPP_NUMBER = "94768902256"; // TODO: confirm final business WhatsApp number
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

function WhatsAppBanner() {
    return (
        <div className="whatsapp-banner">
            <div className="whatsapp-banner__left">
                <span className="whatsapp-banner__icon">
                    <FaWhatsapp aria-hidden="true" />
                </span>
                <div>
                    <h2 className="whatsapp-banner__heading">Let's Plan Your Journey Together</h2>
                    <p className="whatsapp-banner__text">
                        Have a question about our tours or vehicle rentals? Send us a message on
                        WhatsApp, and our team will be happy to assist you. We typically respond
                        within a few minutes during business hours.
                    </p>
                </div>
            </div>

            <div className="whatsapp-banner__right">
                <p className="whatsapp-banner__label">Connect With Us On WhatsApp</p>
                <div className="whatsapp-banner__stats">
                    <span className="whatsapp-banner__stat">
                        <FaRegClock aria-hidden="true" />
                        ~ 5 min <br /> Response
                    </span>
                    <span className="whatsapp-banner__stat">
                        <HiOutlineStatusOnline aria-hidden="true" />
                        24/7 <br /> Available
                    </span>
                </div>
                <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-banner__cta"
                >
                    <FaWhatsapp aria-hidden="true" /> Chat on Whatsapp
                </a>
            </div>
        </div>
    );
}

export default WhatsAppBanner;