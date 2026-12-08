import React from 'react'

const SubregionFilter = ({selectedSubregion, setSelectedSubregion, availableSubregions}) => {
    return (
        <div>
            <select
                value={selectedSubregion}
                onChange={(e) => setSelectedSubregion(e.target.value)}
                disabled={!availableSubregions.length}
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