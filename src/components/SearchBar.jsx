import { FaSearch } from "react-icons/fa";

const SearchBar = ({searchQuery, setSearchQuery}) => {
    
    return (
        <div className="relative w-full max-w-md">
            <FaSearch className="absolute top-5 left-4"/>
            <input 
                type='text' 
                placeholder='Search for country...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full h-14 pl-14 pr-4 text-sm rounded-md shadow-md outline-none
                bg-white text-gray-900 placeholder-input-gray
                dark:bg-dark-blue dark:text-white dark:placeholder-white'
            >
            
            </input>
        </div>
    )
}

export default SearchBar
