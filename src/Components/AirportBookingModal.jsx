"use client";

import { useState, useEffect, useRef } from "react";
import {
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaClock,
    FaUserFriends,
    FaTimes,
    FaGlobe,
    FaWhatsapp,
    FaPlaneArrival,
    FaPlaneDeparture
} from "react-icons/fa";
import { useTheme } from "./Themecontent";
import { vehicleTypes } from "../data/vehicletype";
import "./AirportBookingModal.css";

// Active WhatsApp number
const WHATSAPP_NUMBER = "94741011704";

// Exact Default Airport Location requested by user
export const AIRPORT_DEFAULT_LOCATION =
    "Bandaranaike International Airport (CMB), Airport and Aviation Services (Sri Lanka) (Private) Limited, Canada Friendship Rd, Katunayake, Sri Lanka";

function formatTime12H(time24) {
    if (!time24) return "";
    const [hoursStr, minutesStr] = time24.split(":");
    let hours = parseInt(hoursStr, 10);
    const minutes = minutesStr;
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
}

export default function AirportBookingModal({ isOpen, onClose, initialDestination }) {
    if (!isOpen) return null;

    return (
        <AirportBookingModalForm
            key={initialDestination ?? "default"}
            onClose={onClose}
            initialDestination={initialDestination ?? ""}
        />
    );
}

function AirportBookingModalForm({ onClose, initialDestination }) {
    const { theme } = useTheme();

    // Transfer Type: 'arrivals' | 'dropoff'
    const [transferType, setTransferType] = useState("arrivals");

    // Location States
    const [pickup, setPickup] = useState(AIRPORT_DEFAULT_LOCATION);
    const [dropoff, setDropoff] = useState(initialDestination);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [passengers, setPassengers] = useState("1 Passenger");
    const [selectedVehicle, setSelectedVehicle] = useState("Ask for best option");
    const [errors, setErrors] = useState({});

    // Autocomplete states
    const [pickupSuggestions, setPickupSuggestions] = useState([]);
    const [dropoffSuggestions, setDropoffSuggestions] = useState([]);
    const [apiLoaded, setApiLoaded] = useState(false);

    const isSelectingPickup = useRef(true);
    const isSelectingDropoff = useRef(Boolean(initialDestination));

    // Switch handler for the top two-slider option
    const handleSwitchType = (newType) => {
        if (newType === transferType) return;
        setTransferType(newType);
        setErrors({});
        setPickupSuggestions([]);
        setDropoffSuggestions([]);

        if (newType === "arrivals") {
            const currentRouteLocation =
                pickup !== AIRPORT_DEFAULT_LOCATION ? pickup : "";
            isSelectingPickup.current = true;
            isSelectingDropoff.current = Boolean(currentRouteLocation);
            setPickup(AIRPORT_DEFAULT_LOCATION);
            setDropoff(currentRouteLocation);
        } else {
            const currentRouteLocation =
                dropoff !== AIRPORT_DEFAULT_LOCATION ? dropoff : "";
            isSelectingPickup.current = Boolean(currentRouteLocation);
            isSelectingDropoff.current = true;
            setPickup(currentRouteLocation);
            setDropoff(AIRPORT_DEFAULT_LOCATION);
        }
    };

    // Dynamically load Google Maps Places API script
    useEffect(() => {
        if (typeof window === "undefined") return;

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
            if (apiKey) {
                script = document.createElement("script");
                script.id = "google-maps-script";
                script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
                script.async = true;
                script.defer = true;
                document.head.appendChild(script);
            }
        }

        if (script) {
            script.addEventListener("load", handleLoad);
            if (script.complete || (script.readyState && script.readyState === "complete")) {
                handleLoad();
            }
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
                    componentRestrictions: { country: "lk" },
                    types: ["geocode", "establishment"]
                },
                (predictions, status) => {
                    if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
                        callback(predictions);
                    } else {
                        callback([]);
                    }
                }
            );
        } catch (e) {
            callback([]);
        }
    };

    // Debounced autocomplete predictions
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

    const handleBackdropClick = (e) => {
        if (e.target.className === "airport-modal-overlay") {
            onClose();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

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

        // Construct WhatsApp Message with Transfer Type
        const formattedTime = formatTime12H(time);
        const typeLabel = transferType === "arrivals" ? "Arrivals (Airport to Hotel)" : "Drop off (Hotel to Airport)";

        const message = `*Airport Transfer Booking - ${typeLabel}*
Pick Up location - ${pickup}
Drop Off Location- ${dropoff}
Date – ${date}
Time – ${formattedTime}
Passengers – ${passengers}
Vehicle type - ${selectedVehicle}`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        window.open(whatsappUrl, "_blank");
        onClose();
    };

    return (
        <div className="airport-modal-overlay" onClick={handleBackdropClick} role="dialog" aria-modal="true">
            <div className="airport-modal-card">
                <button className="airport-modal-close" onClick={onClose} aria-label="Close modal">
                    <FaTimes />
                </button>

                <div className="airport-modal-header">
                    <h3 className="airport-modal-title">Airport Transfer Booking</h3>
                    <p className="airport-modal-subtitle">Private Chauffeur Service across Sri Lanka</p>

                    {/* Top Slider Switch for Arrivals / Drop off */}
                    <div className="airport-modal-slider-box">
                        <div className={`airport-modal-slider-track ${transferType === "dropoff" ? "airport-modal-slider-track--dropoff" : "airport-modal-slider-track--arrivals"}`}>
                            <div className="airport-modal-slider-thumb" aria-hidden="true" />
                            <button
                                type="button"
                                className={`airport-modal-slider-option ${transferType === "arrivals" ? "airport-modal-slider-option--active" : ""}`}
                                onClick={() => handleSwitchType("arrivals")}
                                role="tab"
                                aria-selected={transferType === "arrivals"}
                            >
                                <FaPlaneArrival className="airport-modal-slider-icon" />
                                <span>Arrivals</span>
                            </button>
                            <button
                                type="button"
                                className={`airport-modal-slider-option ${transferType === "dropoff" ? "airport-modal-slider-option--active" : ""}`}
                                onClick={() => handleSwitchType("dropoff")}
                                role="tab"
                                aria-selected={transferType === "dropoff"}
                            >
                                <FaPlaneDeparture className="airport-modal-slider-icon" />
                                <span>Drop off</span>
                            </button>
                        </div>

                        <div className="airport-modal-route-indicator">
                            {transferType === "arrivals" ? (
                                <span>
                                    <strong>Airport Pickup (CMB)</strong> → Transfer to Hotel / Destination
                                </span>
                            ) : (
                                <span>
                                    Hotel / Origin Location → <strong>Airport Drop-off (CMB)</strong>
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="airport-modal-form">
                    {/* Pick-up Location */}
                    <div className="airport-input-group">
                        <span className="airport-input-icon">
                            <FaMapMarkerAlt />
                        </span>
                        <div className="airport-input-wrapper">
                            <div className="airport-input-header">
                                <label className="airport-input-label">Pick-up Location</label>
                                {pickup === AIRPORT_DEFAULT_LOCATION}
                            </div>
                            <input
                                type="text"
                                className={`airport-input-field ${errors.pickup ? "airport-input-field--error" : ""}`}
                                placeholder={transferType === "arrivals" ? "Bandaranaike International Airport (CMB)" : "Enter Pick-up Hotel / Address"}
                                value={pickup}
                                onChange={(e) => setPickup(e.target.value)}
                            />
                        </div>
                        {pickupSuggestions.length > 0 && (
                            <ul className="airport-autocomplete-dropdown" onClick={(e) => e.stopPropagation()}>
                                {pickupSuggestions.map((suggestion) => (
                                    <li
                                        key={suggestion.place_id}
                                        className="airport-autocomplete-item"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            isSelectingPickup.current = true;
                                            setPickup(suggestion.description);
                                            setPickupSuggestions([]);
                                        }}
                                    >
                                        <span className="airport-suggestion-icon">📍</span>
                                        <span className="airport-suggestion-text">{suggestion.description}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Drop-off Location */}
                    <div className="airport-input-group">
                        <span className="airport-input-icon">
                            <FaMapMarkerAlt />
                        </span>
                        <div className="airport-input-wrapper">
                            <div className="airport-input-header">
                                <label className="airport-input-label">Drop-off Location</label>
                                {dropoff === AIRPORT_DEFAULT_LOCATION}
                            </div>
                            <input
                                type="text"
                                className={`airport-input-field ${errors.dropoff ? "airport-input-field--error" : ""}`}
                                placeholder={transferType === "dropoff" ? "Bandaranaike International Airport (CMB)" : "Enter Hotel / Destination in Sri Lanka"}
                                value={dropoff}
                                onChange={(e) => setDropoff(e.target.value)}
                            />
                        </div>
                        {dropoffSuggestions.length > 0 && (
                            <ul className="airport-autocomplete-dropdown" onClick={(e) => e.stopPropagation()}>
                                {dropoffSuggestions.map((suggestion) => (
                                    <li
                                        key={suggestion.place_id}
                                        className="airport-autocomplete-item"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            isSelectingDropoff.current = true;
                                            setDropoff(suggestion.description);
                                            setDropoffSuggestions([]);
                                        }}
                                    >
                                        <span className="airport-suggestion-icon">📍</span>
                                        <span className="airport-suggestion-text">{suggestion.description}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Date and Time Row */}
                    <div className="airport-modal-row">
                        <div className="airport-input-group airport-input-group--half">
                            <div className="airport-input-wrapper-small">
                                <label className="airport-input-label-small">DATE</label>
                                <div className="airport-input-with-icon">
                                    <input
                                        type="date"
                                        className={`airport-input-field airport-input-field--date ${errors.date ? "airport-input-field--error" : ""}`}
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        onClick={(e) => {
                                            try {
                                                e.target.showPicker?.();
                                            } catch (err) {}
                                        }}
                                    />
                                    <FaCalendarAlt className="airport-field-inline-icon" />
                                </div>
                            </div>
                        </div>

                        <div className="airport-input-group airport-input-group--half">
                            <div className="airport-input-wrapper-small">
                                <label className="airport-input-label-small">TIME</label>
                                <div className="airport-input-with-icon">
                                    <input
                                        type="time"
                                        className={`airport-input-field airport-input-field--time ${errors.time ? "airport-input-field--error" : ""}`}
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                        onClick={(e) => {
                                            try {
                                                e.target.showPicker?.();
                                            } catch (err) {}
                                        }}
                                    />
                                    <FaClock className="airport-field-inline-icon" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Passengers */}
                    <div className="airport-input-group">
                        <span className="airport-input-icon">
                            <FaUserFriends />
                        </span>
                        <div className="airport-input-wrapper-small">
                            <label className="airport-input-label">Passengers</label>
                            <div className="airport-select-wrapper">
                                <select
                                    className="airport-select-field"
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
                    <div className="airport-vehicle-selection">
                        <label className="airport-input-label">Select Vehicle Type</label>
                        <div className="airport-vehicles-grid">
                            <div
                                className={`airport-vehicle-tile ${selectedVehicle === "Ask for best option" ? "airport-vehicle-tile--selected" : ""}`}
                                onClick={() => setSelectedVehicle("Ask for best option")}
                            >
                                <div className="airport-vehicle-icon-placeholder">
                                    <FaGlobe />
                                </div>
                                <span className="airport-vehicle-name">Ask for best option</span>
                            </div>
                            {vehicleTypes.map((vehicle) => {
                                const isSelected = selectedVehicle === vehicle.name;
                                const currentImg = theme === "dark" ? vehicle.image.dark : vehicle.image.light;
                                return (
                                    <div
                                        key={vehicle.id}
                                        className={`airport-vehicle-tile ${isSelected ? "airport-vehicle-tile--selected" : ""}`}
                                        onClick={() => setSelectedVehicle(vehicle.name)}
                                    >
                                        <div className="airport-vehicle-image-wrapper">
                                            <img src={currentImg} alt={vehicle.name} className="airport-vehicle-img" />
                                        </div>
                                        <div>
                                            <span className="airport-vehicle-name">{vehicle.name}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="airport-modal-submit">
                        <FaWhatsapp className="airport-modal-submit-icon" />
                        <span>GET INSTANT QUOTE</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
