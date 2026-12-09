import { FiSearch, FiChevronDown } from "react-icons/fi";
import './Destinationfilterbar.css'

function DestinationFilterBar({
    searchTerm,
    onSearchChange,
    activeCategory,
    onCategoryChange,
    categories,
}) {
    return (
        <div className="destination-filter-bar">

            <div className="destination-filter-bar__select-wrap">
                <select
                    value={activeCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    aria-label="Filter by category"
                >
                    <option value="all">All categories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
                <FiChevronDown aria-hidden="true" className="destination-filter-bar__select-icon" />
            </div>


            <label className="destination-filter-bar__search">
                <FiSearch aria-hidden="true" className="destination-filter-bar__search-icon" />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search destinations..."
                    aria-label="Search destinations"
                />
            </label>


        </div>
    );
}

export default DestinationFilterBar;