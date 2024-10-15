
import React from 'react';

const SearchInput = ({ value, onChange }) => {
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Search activities..."
                value={value}
                onChange={onChange}
                className="search-input"
            />
        </div>
    );
};

export default SearchInput;