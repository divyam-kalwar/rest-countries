import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RegionFilter from './components/RegionFilter';
import CountryList from './components/CountryList';
import { ApiError, apiRequest } from './utils/apiHandler';

const App = () => {
  
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
  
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

  return (
    <>
      <div>
        <Header />
        <SearchBar />
        <RegionFilter />
        {loading ? (
            // Show loading message
            <p>Loading...</p>
        ) : error ? (
            // Show error message
            <p>{error}</p>
        ) : (
            // Show CountryList
            <CountryList countries={countries}/>
        )}
      </div>
    </>
  )
}

export default App
