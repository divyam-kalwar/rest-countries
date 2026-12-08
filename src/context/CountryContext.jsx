import { createContext, useState, useEffect } from 'react';
import { apiRequest, ApiError } from '../utils/apiHandler';

export const CountryContext = createContext();

export const CountryProvider = ({children}) => {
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

            const cca3_area = await apiRequest(
            'https://restcountries.conventus.de/v3.1/all?fields=cca3,area'
            );

            const data = country.map((item, index) => {
                return {
                    ...item,
                    cca3: cca3_area[index].cca3,
                    area: cca3_area[index].area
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
        <CountryContext.Provider value={{ countries, loading, error }}>
            {children}
        </CountryContext.Provider>
    )
}