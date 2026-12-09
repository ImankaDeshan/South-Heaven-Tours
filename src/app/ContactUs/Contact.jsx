"use client";

import Navbar from "../../Components/Navbar";
import ContactForm from "./Contactform.jsx";
import ContactDetails from "./Contactdetails.jsx";
import WhatsAppBanner from "./Whatsappbanner.jsx";

import ScrollReveal from "../../Components/ScrollReveal.jsx";
import './Contact.css'

const sriLankaMap = "/images/Sri Lanka.png";

function Contact() {
    return (
        <>
            <Navbar />
            <section className="contact-page">
                <div className="contact-page__inner">
                    <ScrollReveal tag="header" className="contact-page__header" variant="fade-up" duration={800}>
                        <h1 className="contact-page__heading">
                            Let's Make Your Sri Lanka Journey Unforgettable
                        </h1>
                        <p className="contact-page__subheading">
                            Whether you're planning a relaxing beach getaway, an exciting wildlife
                            safari, a scenic hill country escape, or simply need a reliable vehicle
                            with a professional driver, our team is here to help. Get in touch with
                            us today, and let's create an unforgettable travel experience together.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal variant="fade-up" delay={150} duration={800}>
                        <WhatsAppBanner />
                    </ScrollReveal>

                    <div className="contact-page__grid">
                        <ContactForm />
                        <ContactDetails />
                    </div>

                    <div
                        className="contact-page__bg-map"
                        style={{ backgroundImage: `url(${sriLankaMap})` }}
                        aria-hidden="true"
                    />
                </div>
            </section>
        </>
    );
}

export default Contact;