import React from 'react'
import CountryCard from './CountryCard'
import { v4 as uuid4 } from 'uuid'

const CountryList = ({countries}) => {
  return (
    <div>
      {countries.map((country) => (
        <CountryCard key={uuid4()} country={country}/>
      ))}
    </div>
  )
}

export default CountryList
