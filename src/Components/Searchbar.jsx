// import React from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import "../Styles/SearchBar.css";

function SearchBar({
  value,
  onChange,
  placeholder = "Search transactions, customers..."
}) {
  return (
    <div className="searchbar-container">
      <div className="searchbar-input-wrapper">

        <FaSearch className="searchbar-icon" />

        <input
          type="text"
          className="searchbar-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />

        {value && (
          <button
            className="searchbar-clear"
            type="button"
            onClick={() => onChange({ target: { value: "" } })}
            aria-label="Clear search"
          >
            <FaTimes />
          </button>
        )}

      </div>
    </div>
  );
}

export default SearchBar;