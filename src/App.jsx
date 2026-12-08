import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RegionFilter from './components/RegionFilter';
import CountryList from './components/CountryList';
import SubregionFilter from './components/SubregionFilter';
import { ApiError, apiRequest } from './utils/apiHandler';
import PopulationSort from './components/PopulationSort';

const App = () => {
  
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('');
    const [selectedSubregion, setSelectedSubregion] = useState('');
    const [sortPopulation, setSortPopulation] = useState('');
  
  const fetchCountries = async () => {
    try{
      setLoading(true);
      setError(null);

      const country = await apiRequest(
        'https://restcountries.conventus.de/v3.1/all?fields=name,tld,currencies,capital,region,subregion,languages,borders,flags,population'
      );

      const cca3 = await apiRequest(
        'https://restcountries.conventus.de/v3.1/all?fields=cca3'
      );

      const data = country.map((item, index) => {
        return {
          ...item,
          cca3: cca3[index].cca3
        }
      });

      setCountries(data);
    } catch(e) {
      if (e instanceof ApiError){
        setError(e.message);
        console.error(e.statusCode, e.message);
      } else {
        setError('Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {fetchCountries()}, []);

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
    if (sortPopulation === 'asc') {
        return a.population - b.population;
    }

    if (sortPopulation === 'desc') {
        return b.population - a.population;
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
            setSortPopulation={setSortPopulation}
        />

        {loading ? (
            // Show loading message
            <p>Loading...</p>
        ) : error ? (
            // Show error message
            <p>{error}</p>
        ) : (
            // Show CountryList
            <CountryList countries={sortedCountries}/>
        )}
      </div>
    </>
  )
}

export default App
