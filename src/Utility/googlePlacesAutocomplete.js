/**
 * Shared Google Maps Places Autocomplete helper with safe script loading
 * and an automatic Sri Lanka locations fallback when the Google Maps key
 * is missing, blocked on the deployment domain, or fails to respond.
 */

const SRI_LANKA_FALLBACK_PLACES = [
    "Bandaranaike International Airport (CMB), Katunayake, Sri Lanka",
    "Mattala Rajapaksa International Airport (HRI), Hambantota, Sri Lanka",
    "Ratmalana Airport (RML), Colombo, Sri Lanka",
    "Ahangama, Southern Province, Sri Lanka",
    "Weligama, Southern Province, Sri Lanka",
    "Mirissa, Southern Province, Sri Lanka",
    "Midigama, Southern Province, Sri Lanka",
    "Kabalana, Ahangama, Sri Lanka",
    "Galle, Southern Province, Sri Lanka",
    "Galle Fort, Galle, Sri Lanka",
    "Unawatuna, Southern Province, Sri Lanka",
    "Thalpe, Galle, Sri Lanka",
    "Hikkaduwa, Southern Province, Sri Lanka",
    "Bentota, Southern Province, Sri Lanka",
    "Beruwala, Western Province, Sri Lanka",
    "Ahungalla, Southern Province, Sri Lanka",
    "Kosgoda, Southern Province, Sri Lanka",
    "Matara, Southern Province, Sri Lanka",
    "Hiriketiya Beach, Dikwella, Sri Lanka",
    "Dikwella, Southern Province, Sri Lanka",
    "Tangalle, Southern Province, Sri Lanka",
    "Hambantota, Southern Province, Sri Lanka",
    "Yala National Park, Tissamaharama, Sri Lanka",
    "Tissamaharama, Southern Province, Sri Lanka",
    "Udawalawe National Park, Sri Lanka",
    "Colombo, Western Province, Sri Lanka",
    "Colombo Fort, Colombo, Sri Lanka",
    "Mount Lavinia, Colombo, Sri Lanka",
    "Negombo, Western Province, Sri Lanka",
    "Kalpitiya, North Western Province, Sri Lanka",
    "Kandy, Central Province, Sri Lanka",
    "Peradeniya, Kandy, Sri Lanka",
    "Ella, Uva Province, Sri Lanka",
    "Nine Arches Bridge, Ella, Sri Lanka",
    "Haputale, Uva Province, Sri Lanka",
    "Bandarawela, Uva Province, Sri Lanka",
    "Nuwara Eliya, Central Province, Sri Lanka",
    "Nanu Oya, Nuwara Eliya, Sri Lanka",
    "Hatton, Central Province, Sri Lanka",
    "Adams Peak (Sri Pada), Nallathanniya, Sri Lanka",
    "Sigiriya, Central Province, Sri Lanka",
    "Dambulla, Central Province, Sri Lanka",
    "Habarana, North Central Province, Sri Lanka",
    "Anuradhapura, North Central Province, Sri Lanka",
    "Polonnaruwa, North Central Province, Sri Lanka",
    "Pinnawala Elephant Orphanage, Kegalle, Sri Lanka",
    "Kitulgala, Sabaragamuwa Province, Sri Lanka",
    "Sinharaja Forest Reserve, Deniyaya, Sri Lanka",
    "Arugam Bay, Eastern Province, Sri Lanka",
    "Pottuvil, Eastern Province, Sri Lanka",
    "Pasikudah, Eastern Province, Sri Lanka",
    "Batticaloa, Eastern Province, Sri Lanka",
    "Trincomalee, Eastern Province, Sri Lanka",
    "Nilaveli, Trincomalee, Sri Lanka",
    "Jaffna, Northern Province, Sri Lanka",
];

let mapsLoadPromise = null;
let googleAuthFailed = false;

function hasPlacesApi() {
    return Boolean(
        typeof window !== "undefined" &&
            window.google &&
            window.google.maps &&
            window.google.maps.places &&
            window.google.maps.places.AutocompleteService
    );
}

function installAuthFailureListener() {
    if (typeof window === "undefined" || window.__shtAuthFailureHooked) return;
    window.__shtAuthFailureHooked = true;
    const previousHandler = window.gm_authFailure;
    window.gm_authFailure = () => {
        googleAuthFailed = true;
        console.warn(
            "Google Maps authentication failed (check Vercel NEXT_PUBLIC_GOOGLE_MAPS_API_KEY and HTTP referrer restrictions). Falling back to built-in Sri Lanka locations."
        );
        if (typeof previousHandler === "function") {
            previousHandler();
        }
    };
}

export function loadGoogleMapsPlaces() {
    if (typeof window === "undefined") return Promise.resolve(false);
    if (googleAuthFailed) return Promise.resolve(false);
    if (hasPlacesApi()) return Promise.resolve(true);

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
        return Promise.resolve(false);
    }

    if (mapsLoadPromise) return mapsLoadPromise;

    installAuthFailureListener();

    mapsLoadPromise = new Promise((resolve) => {
        let settled = false;
        const finish = (ok) => {
            if (settled) return;
            settled = true;
            if (!ok) {
                mapsLoadPromise = null;
            }
            resolve(ok && !googleAuthFailed);
        };

        const waitForPlacesLibrary = async () => {
            if (hasPlacesApi()) {
                finish(true);
                return;
            }

            if (window.google?.maps?.importLibrary) {
                try {
                    await window.google.maps.importLibrary("places");
                    if (hasPlacesApi()) {
                        finish(true);
                        return;
                    }
                } catch {
                    // Fall through to polling / fallback
                }
            }

            let attempts = 0;
            const checkPlaces = setInterval(() => {
                attempts += 1;
                if (googleAuthFailed) {
                    clearInterval(checkPlaces);
                    finish(false);
                } else if (hasPlacesApi()) {
                    clearInterval(checkPlaces);
                    finish(true);
                } else if (attempts >= 50) {
                    clearInterval(checkPlaces);
                    finish(false);
                }
            }, 100);
        };

        let script = document.getElementById("google-maps-script");
        if (!script) {
            script = document.createElement("script");
            script.id = "google-maps-script";
            script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places`;
            script.async = true;
            script.defer = true;
            script.addEventListener("load", waitForPlacesLibrary, { once: true });
            script.addEventListener(
                "error",
                () => {
                    console.warn("Google Maps script failed to load. Using built-in Sri Lanka locations.");
                    finish(false);
                },
                { once: true }
            );
            document.head.appendChild(script);
        } else {
            script.addEventListener("load", waitForPlacesLibrary, { once: true });
            script.addEventListener("error", () => finish(false), { once: true });
            // Handle the case where the existing script already loaded before listener attachment
            waitForPlacesLibrary();
        }
    });

    return mapsLoadPromise;
}

export function getFallbackSriLankaSuggestions(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    const terms = normalized.split(/\s+/).filter(Boolean);
    return SRI_LANKA_FALLBACK_PLACES.filter((place) => {
        const lower = place.toLowerCase();
        return terms.every((term) => lower.includes(term));
    })
        .slice(0, 6)
        .map((description, index) => ({
            place_id: `fallback-${index}-${description}`,
            description,
        }));
}

export async function getLocationSuggestions(query) {
    const trimmed = query?.trim() ?? "";
    if (!trimmed) return [];

    const ready = await loadGoogleMapsPlaces();
    if (!ready || googleAuthFailed || !hasPlacesApi()) {
        return getFallbackSriLankaSuggestions(trimmed);
    }

    return new Promise((resolve) => {
        try {
            const service = new window.google.maps.places.AutocompleteService();
            service.getPlacePredictions(
                {
                    input: trimmed,
                    componentRestrictions: { country: "lk" },
                    types: ["geocode", "establishment"],
                },
                (predictions, status) => {
                    if (
                        !googleAuthFailed &&
                        status === window.google.maps.places.PlacesServiceStatus.OK &&
                        Array.isArray(predictions) &&
                        predictions.length > 0
                    ) {
                        resolve(predictions);
                        return;
                    }

                    if (
                        status !== window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS &&
                        status !== window.google.maps.places.PlacesServiceStatus.OK
                    ) {
                        console.warn(
                            "Google Places Autocomplete status:",
                            status,
                            "- falling back to built-in Sri Lanka locations."
                        );
                    }

                    resolve(getFallbackSriLankaSuggestions(trimmed));
                }
            );
        } catch (err) {
            console.error("Google Places prediction error:", err);
            resolve(getFallbackSriLankaSuggestions(trimmed));
        }
    });
}
