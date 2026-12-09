import './Herolocationslider.css';

function HeroLocationSlider({ locations, activeIndex, onSelect }) {
    return (
        <ul className="hero-slider" role="listbox" aria-label="Featured destinations">
            {locations.map((location, index) => {
                const isActive = index === activeIndex;
                return (
                    <li className="hero-slider__item" key={location.id}>
                        <button
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            className={`hero-slider__card${isActive ? " hero-slider__card--active" : ""}`}
                            style={{ backgroundImage: `url(${location.image})` }}
                            onClick={() => onSelect(index)}
                        >
                            <span className="hero-slider__card-overlay" />
                            <span className="hero-slider__card-name">{location.name}</span>
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}

export default HeroLocationSlider;