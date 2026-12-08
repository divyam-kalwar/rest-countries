import React from 'react'

const CountryCard = ({country}) => {
  return (
    <div>
        <img 
            src={country.flags.png} 
            alt={country.flags.alt}
            className='w-full h-48 object-cover'
        />
        <section className='m-2'>
            <p className='text-lg font-bold my-4'>{country.name.common}</p>
            <p>Population:{` ${country.population.toLocaleString()}`}</p>
            <p>Region:{` ${country.region}`}</p>
            <p>Capital:{` ${country.capital.length === 0 ? "-" : country.capital.join(", ")}`}</p>
        </section>
    </div>
  )
}

export default CountryCard
