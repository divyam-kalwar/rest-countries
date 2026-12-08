import { useState, useContext} from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import RegionFilter from '../components/RegionFilter';
import CountryList from '../components/CountryList';
import SubregionFilter from '../components/SubregionFilter';
import PopulationSort from '../components/PopulationSort';
import AreaSort from '../components/AreaSort';
import { CountryContext } from '../context/CountryContext';

const HomePage = () => {
    const {countries, loading, error} = useContext(CountryContext);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('');
    const [selectedSubregion, setSelectedSubregion] = useState('');
    const [sortPopulation, setSortPopulation] = useState('');
    const [sortArea, setSortArea] = useState('');

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(searchQuery.toLowerCase()) && 
    (!selectedRegion || country.region.toLowerCase() === selectedRegion.toLowerCase()) && 
    (!selectedSubregion || country.subregion === selectedSubregion)
  );

  const availableSubregions = [
    ...new Set(
        countries.filter((country) => country.region.toLowerCase() === selectedRegion.toLowerCase())
        .map((country) => (country.subregion))
        .filter(Boolean)
    )
  ];

  const sortedCountries = [...filteredCountries].sort((a, b) => {
    if ( sortPopulation=== 'asc') {
        return a.population - b.population;
    }

    if (sortPopulation === 'desc') {
        return b.population - a.population;
    }

    return 0;
  });

  const sortedArea = [...filteredCountries].sort((a, b) => {
    if (sortArea === 'asc') {
        return a.area - b.area;
    }

    if (sortArea === 'desc') {
        return b.area - a.area;
    }

    return 0;
  });
    
    return (
        <>
            <div>
                <Header />

                <SearchBar 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery}
                />

                <RegionFilter 
                selectedRegion={selectedRegion} 
                setSelectedRegion={(region) => 
                    {
                    setSelectedRegion(region);
                    setSelectedSubregion('');
                    }
                }
                />

                {selectedRegion && (
                    <SubregionFilter
                        selectedSubregion={selectedSubregion}
                        setSelectedSubregion={setSelectedSubregion}
                        availableSubregions={availableSubregions}
                    />
                )}

                <PopulationSort 
                sortPopulation={sortPopulation}
                setSortPopulation={(value) => {
                    setSortPopulation(value);
                    setSortArea('');
                }}
                />

                <AreaSort
                sortArea={sortArea}
                setSortArea={(value) => {
                    setSortArea(value);
                    setSortPopulation('');
                }}
                />

                {loading ? (
                    // Show loading message
                    <p>Loading...</p>
                ) : error ? (
                    // Show error message
                    <p>{error}</p>
                ) : (
                    // Show CountryList
                    <CountryList countries={sortArea ? sortedArea : sortedCountries}/>
                )}
            </div>
        </>
    )
}

export default HomePage
