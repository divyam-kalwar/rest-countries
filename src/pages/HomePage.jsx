
import { useState, useContext } from 'react';
import SearchBar from '../components/SearchBar';
import RegionFilter from '../components/RegionFilter';
import CountryList from '../components/CountryList';
import SubregionFilter from '../components/SubregionFilter';
import PopulationSort from '../components/PopulationSort';
import AreaSort from '../components/AreaSort';
import { CountryContext } from '../context/CountryContext';

const HomePage = () => {
    const { countries, loading, error } = useContext(CountryContext);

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
            countries
                .filter((country) => country.region.toLowerCase() === selectedRegion.toLowerCase())
                .map((country) => country.subregion)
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
        <div className="min-h-screen bg-light-background text-gray-900 dark:bg-very-dark-blue dark:text-white">

            {/* MOBILE LAYOUT */}
            <div className="lg:hidden p-4">
                <div className="p-3 space-y-4">
                    <SearchBar
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <RegionFilter
                            selectedRegion={selectedRegion}
                            setSelectedRegion={(region) => {
                                setSelectedRegion(region);
                                setSelectedSubregion('');
                            }}
                        />

                        {selectedRegion && (
                            <SubregionFilter
                                selectedSubregion={selectedSubregion}
                                setSelectedSubregion={setSelectedSubregion}
                                availableSubregions={availableSubregions}
                            />
                        )}
                    </div>

                    <h2 className="font-semibold">Sorting</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                    </div>

                </div>
            </div>

            {/* DESKTOP LAYOUT */}
            <div className="hidden lg:block px-8 py-8">
                <div className="flex items-center justify-between gap-6">

                    <SearchBar
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />

                    <div className="flex gap-3">
                        <RegionFilter
                            selectedRegion={selectedRegion}
                            setSelectedRegion={(region) => {
                                setSelectedRegion(region);
                                setSelectedSubregion('');
                            }}
                        />

                        {selectedRegion && (
                            <SubregionFilter
                                selectedSubregion={selectedSubregion}
                                setSelectedSubregion={setSelectedSubregion}
                                availableSubregions={availableSubregions}
                            />
                        )}
                    </div>

                </div>

                <div className="flex justify-end gap-3 mt-4">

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

                </div>
            </div>
        
            {loading ? (
                <p className="p-4">Loading...</p>
            ) : error ? (
                <p className="p-4">{error}</p>
            ) : (
                <CountryList
                    countries={sortArea ? sortedArea : sortedCountries}
                />
            )}
        </div>
    );
};

export default HomePage;
