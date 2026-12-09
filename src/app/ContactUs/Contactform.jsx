"use client";

import { useState } from "react";
import { FiUser, FiMail, FiPhone, FiBookOpen, FiMessageSquare, FiSend, FiCheckCircle } from "react-icons/fi";
import ScrollReveal from "../../Components/ScrollReveal.jsx";
import "./Contactform.css";

const INITIAL_FORM_STATE = {
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

function ContactForm() {
    const [formData, setFormData] = useState(INITIAL_FORM_STATE);
    const [status, setStatus] = useState("idle"); // idle | submitting | sent

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("submitting");
        setTimeout(() => {
            setStatus("sent");
            setFormData(INITIAL_FORM_STATE);
        }, 1000);
    };

    const handleReset = () => {
        setStatus("idle");
    };

    return (
        <div className="contact-form">
            {status === "sent" ? (
                <div className="contact-form__success">
                    <div className="contact-form__success-icon">
                        <FiCheckCircle aria-hidden="true" />
                    </div>
                    <h2 className="contact-form__heading contact-form__heading--success">Message Sent!</h2>
                    <p className="contact-form__subheading contact-form__subheading--success">
                        Thank you for reaching out to South Heaven Tours. Our team will review your message
                        and respond to you as soon as possible (usually within a few hours).
                    </p>
                    <button onClick={handleReset} className="contact-form__reset-btn">
                        Send Another Message
                    </button>
                </div>
            ) : (
                <>
                    <ScrollReveal variant="fade-up" duration={700}>
                        <h2 className="contact-form__heading">Send Us a Message</h2>
                        <p className="contact-form__subheading">
                            Have a question or need help planning your trip? Fill out the form below,
                            and we'll get back to you as soon as possible.
                        </p>
                    </ScrollReveal>

                    <form className="contact-form__fields" onSubmit={handleSubmit}>
                        <ScrollReveal className="contact-form__group" variant="fade-up" delay={50} duration={600}>
                            <span className="contact-form__field-icon">
                                <FiUser aria-hidden="true" />
                            </span>
                            <input
                                type="text"
                                placeholder="Enter Your Full Name"
                                value={formData.fullName}
                                onChange={handleChange("fullName")}
                                required
                            />
                        </ScrollReveal>

                        <ScrollReveal className="contact-form__group" variant="fade-up" delay={100} duration={600}>
                            <span className="contact-form__field-icon">
                                <FiMail aria-hidden="true" />
                            </span>
                            <input
                                type="email"
                                placeholder="Enter Your Email Address"
                                value={formData.email}
                                onChange={handleChange("email")}
                                required
                            />
                        </ScrollReveal>

                        <ScrollReveal className="contact-form__group" variant="fade-up" delay={150} duration={600}>
                            <span className="contact-form__field-icon">
                                <FiPhone aria-hidden="true" />
                            </span>
                            <input
                                type="tel"
                                placeholder="Enter Your Phone Number / WhatsApp"
                                value={formData.phone}
                                onChange={handleChange("phone")}
                            />
                        </ScrollReveal>

                        <ScrollReveal className="contact-form__group" variant="fade-up" delay={200} duration={600}>
                            <span className="contact-form__field-icon">
                                <FiBookOpen aria-hidden="true" />
                            </span>
                            <input
                                type="text"
                                placeholder="Enter the Subject"
                                value={formData.subject}
                                onChange={handleChange("subject")}
                            />
                        </ScrollReveal>

                        <ScrollReveal className="contact-form__group contact-form__group--textarea" variant="fade-up" delay={250} duration={600}>
                            <span className="contact-form__field-icon">
                                <FiMessageSquare aria-hidden="true" />
                            </span>
                            <textarea
                                placeholder="Enter Your Message"
                                value={formData.message}
                                onChange={handleChange("message")}
                                rows={4}
                                required
                            />
                        </ScrollReveal>

                        <ScrollReveal
                            tag="button"
                            type="submit"
                            className="contact-form__submit"
                            disabled={status === "submitting"}
                            variant="fade-up"
                            delay={300}
                            duration={600}
                        >
                            {status === "submitting" ? (
                                <>
                                    <span className="contact-form__spinner"></span>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <FiSend aria-hidden="true" /> Send Message
                                </>
                            )}
                        </ScrollReveal>
                    </form>
                </>
            )}
        </div>
    );
}

export default ContactForm;