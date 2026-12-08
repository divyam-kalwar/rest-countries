import React from 'react'
import CountryCard from './CountryCard';

const CountryList = ({countries}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 p-4 lg:px-8">
      {countries.map((country) => (
        <CountryCard key={country.cca3} country={country}/>
      ))}
    </div>
  )
}

export default CountryList
