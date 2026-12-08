import React from 'react'

const CountryCard = ({country}) => {
  return (
    <div className="rounded-lg overflow-hidden shadow-md 
                bg-white text-light-text 
                dark:bg-dark-blue dark:text-white">
        <img 
            src={country.flags.png} 
            alt={country.flags.alt}
            className='w-full h-40 object-cover'
        />
        <section className='p-6'>
            <p className='text-lg font-extrabold my-2'>{country.name.common}</p>
            <div className='text-sm font-light leading-6'>
                <p><span className='font-semibold'>Population:</span>{' '}{country.population.toLocaleString()}</p>
                <p><span className='font-semibold'>Region:</span>{' '}{country.region}</p>
                <p><span className='font-semibold'>Capital:</span>{' '}{country.capital.length === 0 ? "-" : country.capital.join(", ")}</p>
            </div>
        </section>
    </div>
  )
}

export default CountryCard
