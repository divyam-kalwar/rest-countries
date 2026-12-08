
import React from 'react';

const RegionFilter = ({ selectedRegion, setSelectedRegion }) => {
    return (
        <div className="w-full lg:w-64">
            <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full h-14 px-4 text-sm rounded-md shadow-md outline-none cursor-pointer
                bg-white text-gray-900
                dark:bg-dark-blue dark:text-white
                dark:border dark:border-dark-blue"
            >
                <option value="">Filter by Region</option>
                <option value="africa">Africa</option>
                <option value="americas">Americas</option>
                <option value="asia">Asia</option>
                <option value="europe">Europe</option>
                <option value="oceania">Oceania</option>
            </select>
        </div>
    );
};

export default RegionFilter;
