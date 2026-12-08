import React from 'react'

const SubregionFilter = ({selectedSubregion, setSelectedSubregion, availableSubregions}) => {
    return (
        <div className="w-full lg:w-64">
            <select
                value={selectedSubregion}
                onChange={(e) => setSelectedSubregion(e.target.value)}
                disabled={!availableSubregions.length}
                className="w-full h-14 px-4 text-sm rounded-md shadow-md outline-none cursor-pointer
                bg-white text-gray-900
                dark:bg-dark-blue dark:text-white
                dark:border dark:border-dark-blue"
            >   
                <option value="">Filter by Subregion</option>
                {availableSubregions.map((subregion) => (
                    <option key={subregion} value={subregion}> {subregion} </option>
                ))}
            </select>
            
        </div>
    )
}

export default SubregionFilter