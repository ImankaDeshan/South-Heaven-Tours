"use client";

import Link from "next/link";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const WHATSAPP_NUMBER = "94741011704";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-column brand-column">
            <h3 className="footer-logo">
              South Heaven <span className="logo-accent">Tours</span>
            </h3>
            <p className="footer-tagline">
              Journey beyond the ordinary and experience Sri Lanka's breathtaking landscapes, vibrant culture, wild adventures, and hidden gems with a travel experience shaped around you.
            </p>
            <div className="footer-socials">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="social-icon whatsapp-btn" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook-btn" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram-btn" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column links-column">
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/destinations">Destinations</Link>
              </li>
              <li>
                <Link href="/vehicles">Our Fleet</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div className="footer-column links-column">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/reviews">Reviews</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-column contact-column">
            <h4 className="footer-heading">Get in Touch</h4>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>Ahangama, Sri Lanka</span>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <a href="tel:+94741011704">+94 74 101 1704</a>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:info@southheaventours.com">info@southheaventours.com</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} South Heaven Tours. All rights reserved.
          </p>
          <p className="developer-tag">
            Designed for unforgettable journeys in Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  );
}
