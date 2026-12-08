import { useNavigate, useParams } from "react-router-dom";
import { useState, useContext } from "react";
import { CountryContext } from "../context/CountryContext";

const CountryDetails = () => {
    const { code } = useParams();
    const { countries, loading, error } = useContext(CountryContext); 

    const navigate = useNavigate();
    const selectedCountry = countries.find(
        (item) => item.cca3 === code
    );

    // const displayCountry = selectedCountry || fallbackCountry;

    return (
        <div>
            <button
                onClick={() => navigate(-1)}
            >Back</button>
            {loading ? (
                <p>Loading country details...</p>
            ) : error ? (
                <p>{error}</p>
            ) : selectedCountry ? (
                <div>
                    <img src={selectedCountry.flags.png} alt={selectedCountry.flags.alt} />

                    <h1>{selectedCountry.name.common}</h1>

                    <p>Native Name: {Object.values(selectedCountry.name.nativeName ?? {}).map(item => item.common).join(', ')}</p>

                    <p>Population: {selectedCountry.population.toLocaleString()}</p>

                    <p>Region: {selectedCountry.region}</p>

                    <p>SubRegion: {selectedCountry.subregion}</p>

                    <p>Capital: {selectedCountry.capital?.join(', ') || '-'}</p>

                    <p>Top Level Domain: {selectedCountry.tld?.join(', ')}</p>

                    <p>Currencies: {Object.values(selectedCountry.currencies ?? {}).map(item => item.name).join(', ')}</p>

                    <p>Languages: {Object.values(selectedCountry.languages ?? {}).join(', ')}</p>

                    {selectedCountry.borders?.map((borderCode) => {
                        const borderCountry = countries.find(
                            (item) => item.cca3 === borderCode
                        );

                        return (
                        <button 
                            key={borderCode}
                            onClick={() => navigate(`/country/${borderCode}`)}
                        >
                            {borderCountry?.name.common ?? borderCode}
                        </button>
                    );
                })}
                </div>
            ) : (
                <p>Country not found.</p>
            )}
        </div>
    )
}

export default CountryDetails
