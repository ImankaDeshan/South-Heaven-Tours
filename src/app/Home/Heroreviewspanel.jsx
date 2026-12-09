import './Heroreviewspanel.css'

// Static UI blueprint only. Swap the placeholder values for real data
// once the Google Places/Reviews API is wired up.
const PLACEHOLDER_RATING = 4.9;
const PLACEHOLDER_REVIEW_COUNT = 128;
const PLACEHOLDER_AVATAR_INITIALS = ["A", "S", "M", "R"];

function HeroReviewsPanel() {
    return (
        <div className="hero-reviews" aria-label="Google reviews (coming soon)">
            <div className="hero-reviews__header">
                <span className="hero-reviews__badge" aria-hidden="true">G</span>
                <span className="hero-reviews__label">Google Reviews</span>
            </div>

            <div className="hero-reviews__stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="hero-reviews__star">★</span>
                ))}
            </div>

            <p className="hero-reviews__meta">
                {PLACEHOLDER_RATING} · {PLACEHOLDER_REVIEW_COUNT} reviews
            </p>

            <div className="hero-reviews__avatars">
                {PLACEHOLDER_AVATAR_INITIALS.map((initial, i) => (
                    <span key={initial} className="hero-reviews__avatar" style={{ zIndex: PLACEHOLDER_AVATAR_INITIALS.length - i }}>
                        {initial}
                    </span>
                ))}
                <span className="hero-reviews__avatar hero-reviews__avatar--more">+32</span>
            </div>
        </div>
    );
}

export default HeroReviewsPanel;