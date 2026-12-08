import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { apiRequest, ApiError } from "../utils/apiHandler";

const CountryDetails = () => {
    const { code } = useParams();
    const [country, setCountry] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const fetchCountry = async () => {
        try{
            setLoading(true);
            setError(null);

            const data = await apiRequest(`https://restcountries.conventus.de/v3.1/alpha/${code}`);

            setCountry(data[0]);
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
    
    useEffect(() => {
        fetchCountry()
    }, [code]);

    return (
        <div>
            {loading ? (
                <p>Loading country details...</p>
            ) : error ? (
                <p>{error}</p>
            ) : country ? (
                <div>
                    <img src={country.flags.png} alt={country.flags.alt} />
                    <h1>{country.name.common}</h1>
                    <p>Population: {country.population.toLocaleString()}</p>
                    <p>Region: {country.region}</p>
                    <p>Capital: {country.capital?.join(', ') || '-'}</p>
                </div>
            ) : null}
        </div>
    )
}

export default CountryDetails
