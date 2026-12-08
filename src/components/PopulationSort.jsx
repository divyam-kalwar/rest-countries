import React from 'react'

const PopulationSort = ({sortPopulation, setSortPopulation}) => {
    return (
        <div className="mx-auto w-[90%] lg:mx-0 lg:w-56">
            <select
                value={sortPopulation}
                onChange={(e) => setSortPopulation(e.target.value)}
                className="w-full h-14 px-2 text-sm rounded-md shadow-md outline-none cursor-pointer
                bg-white text-input-gray
                dark:bg-dark-blue dark:text-white
                dark:border dark:border-dark-blue"
            >
                <option value=""> Default: Sort by Population </option>
                <option value="asc"> Ascending: Low to High </option>
                <option value="desc"> Descending: High to Low </option>
            </select>
        </div>
    )
}

export default PopulationSort
