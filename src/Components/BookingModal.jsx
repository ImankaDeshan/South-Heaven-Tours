"use client";

import { useState, useEffect, useRef } from "react";
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaUserFriends, FaTimes, FaGlobe, FaWhatsapp } from "react-icons/fa";
import { useTheme } from "./Themecontent";
import { vehicleTypes } from "../data/vehicletype";
import "./BookingModal.css";

// Use the active whatsapp number from the site
const WHATSAPP_NUMBER = "94741011704";

function formatTime12H(time24) {
    if (!time24) return "";
    const [hoursStr, minutesStr] = time24.split(":");
    let hours = parseInt(hoursStr, 10);
    const minutes = minutesStr;
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    return `${hours}:${minutes} ${ampm}`;
}

function BookingModal({ isOpen, onClose }) {
    const { theme } = useTheme();
    const [pickup, setPickup] = useState("");
    const [dropoff, setDropoff] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [passengers, setPassengers] = useState("1 Passenger");
    const [selectedVehicle, setSelectedVehicle] = useState("Ask for best option");
    const [errors, setErrors] = useState({});

    const [pickupSuggestions, setPickupSuggestions] = useState([]);
    const [dropoffSuggestions, setDropoffSuggestions] = useState([]);
    const [apiLoaded, setApiLoaded] = useState(false);

    const isSelectingPickup = useRef(false);
    const isSelectingDropoff = useRef(false);

    // Dynamically load Google Maps Places API script with robust load state tracking
    useEffect(() => {
        if (typeof window === "undefined") return;

        // If already loaded
        if (window.google && window.google.maps && window.google.maps.places) {
            setApiLoaded(true);
            return;
        }

        const handleLoad = () => {
            let attempts = 0;
            const checkPlaces = setInterval(() => {
                attempts++;
                if (window.google && window.google.maps && window.google.maps.places) {
                    setApiLoaded(true);
                    clearInterval(checkPlaces);
                } else if (attempts > 50) {
                    clearInterval(checkPlaces);
                }
            }, 100);
        };

        let script = document.getElementById("google-maps-script");
        if (!script) {
            const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
            if (!apiKey) {
                console.error("Google Maps API Key is missing in environment variables!");
                return;
            }

            script = document.createElement("script");
            script.id = "google-maps-script";
            script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
            script.async = true;
            script.defer = true;
            script.onerror = (err) => {
                console.error("Google Maps script failed to load:", err);
            };
            document.head.appendChild(script);
        }

        script.addEventListener("load", handleLoad);

        // Fallback in case script was already appended but load event was missed
        if (script.complete || (script.readyState && script.readyState === "complete")) {
            handleLoad();
        }

        return () => {
            if (script) {
                script.removeEventListener("load", handleLoad);
            }
        };
    }, []);

    const fetchPredictions = (inputVal, callback) => {
        if (!inputVal.trim() || typeof window === "undefined" || !window.google || !window.google.maps || !window.google.maps.places) {
            callback([]);
            return;
        }

        try {
            const service = new window.google.maps.places.AutocompleteService();
            service.getPlacePredictions(
                {
                    input: inputVal,
                    componentRestrictions: { country: "lk" }, // restrict suggestions to Sri Lanka
                    types: ["geocode", "establishment"]
                },
                (predictions, status) => {
                    if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
                        callback(predictions);
                    } else {
                        console.warn("Google Places Autocomplete prediction status:", status);
                        callback([]);
                    }
                }
            );
        } catch (e) {
            console.error("Google Places prediction error:", e);
            callback([]);
        }
    };

    // Debounced autocomplete predictions with apiLoaded dependencies
    useEffect(() => {
        if (isSelectingPickup.current) {
            isSelectingPickup.current = false;
            return;
        }
        if (!apiLoaded) return;

        const delayDebounceFn = setTimeout(() => {
            fetchPredictions(pickup, setPickupSuggestions);
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [pickup, apiLoaded]);

    useEffect(() => {
        if (isSelectingDropoff.current) {
            isSelectingDropoff.current = false;
            return;
        }
        if (!apiLoaded) return;

        const delayDebounceFn = setTimeout(() => {
            fetchPredictions(dropoff, setDropoffSuggestions);
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [dropoff, apiLoaded]);

    // Hide dropdowns when clicking outside
    useEffect(() => {
        const handleOutsideClick = () => {
            setPickupSuggestions([]);
            setDropoffSuggestions([]);
        };
        document.addEventListener("click", handleOutsideClick);
        return () => document.removeEventListener("click", handleOutsideClick);
    }, []);

    if (!isOpen) return null;

    const handleBackdropClick = (e) => {
        if (e.target.className === "booking-modal-overlay") {
            onClose();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple validation
        const newErrors = {};
        if (!pickup.trim()) newErrors.pickup = "Pick-up location is required";
        if (!dropoff.trim()) newErrors.dropoff = "Drop-off location is required";
        if (!date) newErrors.date = "Date is required";
        if (!time) newErrors.time = "Time is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        // Construct WhatsApp Message
        const formattedTime = formatTime12H(time);
        const message = `Pick Up location - ${pickup}
Drop Off Location- ${dropoff}
Date – ${date}
Time – ${formattedTime}
Passengers – ${passengers}
Vehicle type - ${selectedVehicle}`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        // Open WhatsApp link
        window.open(whatsappUrl, "_blank");
        onClose();
    };

    return (
        <div className="booking-modal-overlay" onClick={handleBackdropClick} role="dialog" aria-modal="true">
            <div className="booking-modal-card">
                <button className="booking-modal-close" onClick={onClose} aria-label="Close modal">
                    <FaTimes />
                </button>

                <form onSubmit={handleSubmit} className="booking-modal-form">
                    {/* Pick-up Location */}
                    <div className="booking-input-group">
                        <span className="booking-input-icon">
                            <FaMapMarkerAlt />
                        </span>
                        <div className="booking-input-wrapper">
                            <label className="booking-input-label">Pick-up Location</label>
                            <input
                                type="text"
                                className={`booking-input-field ${errors.pickup ? "booking-input-field--error" : ""}`}
                                placeholder="Enter Pick-up Location"
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                            />
                        </div>
                        {pickupSuggestions.length > 0 && (
                            <ul className="booking-autocomplete-dropdown" onClick={(e) => e.stopPropagation()}>
                                {pickupSuggestions.map((suggestion) => (
                                    <li
                                        key={suggestion.place_id}
                                        className="booking-autocomplete-item"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            isSelectingPickup.current = true;
                                            setPickup(suggestion.description);
                                            setPickupSuggestions([]);
                                        }}
                                    >
                                        <span className="booking-suggestion-icon">📍</span>
                                        <span className="booking-suggestion-text">{suggestion.description}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Drop-off Location */}
                    <div className="booking-input-group">
                        <span className="booking-input-icon">
                            <FaMapMarkerAlt />
                        </span>
                        <div className="booking-input-wrapper">
                            <label className="booking-input-label">Drop-off Location</label>
                            <input
                                type="text"
                                className={`booking-input-field ${errors.dropoff ? "booking-input-field--error" : ""}`}
                                placeholder="Enter Drop-off Location"
                                value={dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                            />
                        </div>
                        {dropoffSuggestions.length > 0 && (
                            <ul className="booking-autocomplete-dropdown" onClick={(e) => e.stopPropagation()}>
                                {dropoffSuggestions.map((suggestion) => (
                                    <li
                                        key={suggestion.place_id}
                                        className="booking-autocomplete-item"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            isSelectingDropoff.current = true;
                                            setDropoff(suggestion.description);
                                            setDropoffSuggestions([]);
                                        }}
                                    >
                                        <span className="booking-suggestion-icon">📍</span>
                                        <span className="booking-suggestion-text">{suggestion.description}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Date and Time Row */}
                    <div className="booking-modal-row">
                        <div className="booking-input-group booking-input-group--half">
                            <div className="booking-input-wrapper-small">
                                <label className="booking-input-label-small">DATE</label>
                                <div className="booking-input-with-icon">
                                    <input
                                        type="date"
                                        className={`booking-input-field booking-input-field--date ${errors.date ? "booking-input-field--error" : ""}`}
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        onClick={(e) => {
                                            try {
                                                e.target.showPicker?.();
                                            } catch (err) {}
                                        }}
                                    />
                                    <FaCalendarAlt className="field-inline-icon" />
                                </div>
                            </div>
                        </div>

                        <div className="booking-input-group booking-input-group--half">
                            <div className="booking-input-wrapper-small">
                                <label className="booking-input-label-small">TIME</label>
                                <div className="booking-input-with-icon">
                                    <input
                                        type="time"
                                        className={`booking-input-field booking-input-field--time ${errors.time ? "booking-input-field--error" : ""}`}
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                        onClick={(e) => {
                                            try {
                                                e.target.showPicker?.();
                                            } catch (err) {}
                                        }}
                                    />
                                    <FaClock className="field-inline-icon" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Passengers */}
                    <div className="booking-input-group">
                        <span className="booking-input-icon">
                            <FaUserFriends />
                        </span>
                        <div className="booking-input-wrapper-small">
                            <label className="booking-input-label">Passengers</label>
                            <div className="booking-select-wrapper">
                                <select
                                    className="booking-select-field"
                                    value={passengers}
                                    onChange={(e) => setPassengers(e.target.value)}
                                >
                                    <option value="1 Passenger">1 Passenger</option>
                                    <option value="2 Passengers">2 Passengers</option>
                                    <option value="3 Passengers">3 Passengers</option>
                                    <option value="4 Passengers">4 Passengers</option>
                                    <option value="5 Passengers">5 Passengers</option>
                                    <option value="6 Passengers">6 Passengers</option>
                                    <option value="7+ Passengers">7+ Passengers</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Vehicle Selection Option */}
                    <div className="booking-vehicle-selection">
                        <label className="booking-input-label">Select Vehicle Type</label>
                        <div className="booking-vehicles-grid">
                            <div
                                className={`booking-vehicle-tile ${selectedVehicle === "Ask for best option" ? "booking-vehicle-tile--selected" : ""}`}
                                onClick={() => setSelectedVehicle("Ask for best option")}
                            >
                                <div className="booking-vehicle-icon-placeholder">
                                    <FaGlobe />
                                </div>
                                <span className="booking-vehicle-name">Ask for best option</span>
                            </div>
                            {vehicleTypes.map((vehicle) => {
                                const isSelected = selectedVehicle === vehicle.name;
                                const currentImg = theme === "dark" ? vehicle.image.dark : vehicle.image.light;
                                return (
                                    <div key={vehicle.id}
                                        className={`booking-vehicle-tile ${isSelected ? "booking-vehicle-tile--selected" : ""}`}
                                        onClick={() => setSelectedVehicle(vehicle.name)}>
                                        <div className="vehicle-image">
                                            <img src={currentImg} alt={vehicle.name} className="booking-vehicle-img" />

                                        </div>
                                        <div>

                                            <span className="booking-vehicle-name">{vehicle.name}</span>

                                        </div>
                                    </div>



                                );
                            })}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="booking-modal-submit">
                        <FaWhatsapp className="booking-modal-submit-icon" />
                        GET INSTANT QUOTE
                    </button>

                    {/* Footer text */}
                    {/* <p className="booking-modal-footer-note">
                        Free cancellation up to 24 hours before pick-up
                    </p>
                    <div className="booking-modal-footer-subnote">
                        <FaGlobe className="globe-footer-icon" />
                        <span>Used By International Travelers Across Sri Lanka</span>
                    </div> */}
                </form>
            </div >
        </div >
    );
}

export default BookingModal;
