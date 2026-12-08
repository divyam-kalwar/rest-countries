import React from 'react'

const AreaSort = ({sortArea, setSortArea}) => {
    return (
        <div>
            <select
                value={sortArea}
                onChange={(e) => setSortArea(e.target.value)}
            >
                <option value=""> Default: Sort by Area </option>
                <option value="asc"> Ascending: Low to High </option>
                <option value="desc"> Descending: High to Low </option>
            </select>
        </div>
    )
}

export default AreaSort
