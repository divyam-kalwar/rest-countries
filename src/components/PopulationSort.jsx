import React from 'react'

const PopulationSort = ({sortPopulation, setSortPopulation}) => {
    return (
        <div>
            <select
                value={sortPopulation}
                onChange={(e) => setSortPopulation(e.target.value)}
            >
                <option value=""> Default: Sort by Population </option>
                <option value="asc"> Ascending: Low to High </option>
                <option value="desc"> Descending: High to Low </option>
            </select>
        </div>
    )
}

export default PopulationSort
