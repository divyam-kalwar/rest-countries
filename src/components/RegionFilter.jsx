import React from 'react'

const RegionFilter = ({selectedRegion, setSelectedRegion}) => {
  return (
    <div>
        <select 
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
        >
            <option value=''> Filter by Region </option>
            <option value="africa"> Africa </option>
            <option value="americas"> Americas </option>
            <option value="asia"> Asia </option>
            <option value="europe"> Europe </option>
            <option value="oceania"> Oceania </option>
        </select>
    </div>
  )
}

export default RegionFilter
