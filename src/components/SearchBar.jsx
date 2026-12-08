import React from 'react';
import { FaSearch } from "react-icons/fa";

const SearchBar = ({searchQuery, setSearchQuery}) => {
    
    return (
        <div>
            <input 
                type='text' 
                placeholder='Search for country...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
    )
}

export default SearchBar
