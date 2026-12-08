import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { IoArrowBack } from "react-icons/io5";
import { CountryContext } from "../context/CountryContext";

const CountryDetails = () => {
    const { code } = useParams();
    const { countries, loading, error } = useContext(CountryContext);
    const navigate = useNavigate();
    const selectedCountry = countries.find(
        (item) => item.cca3 === code
    );

    return (
        <main className="min-h-[calc(100vh-80px)] bg-light-background px-5 py-10 text-light-text dark:bg-very-dark-blue dark:text-white md:px-10 lg:px-20 lg:py-10">
            {loading ? (
                <p>Loading country details...</p>
            ) : error ? (
                <p>{error}</p>
            ) : selectedCountry ? (
                <div>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex h-10 items-center gap-3 rounded-sm bg-white px-6 text-base shadow-[0_0_8px_rgba(0,0,0,0.18)] transition-shadow hover:shadow-[0_2px_12px_rgba(0,0,0,0.22)] dark:bg-dark-blue sm:px-8"
                    >
                        <IoArrowBack className="text-2xl" />
                        <span>Back</span>
                    </button>

                    <div className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[minmax(420px,560px)_1fr] lg:gap-24 xl:gap-36">
                        <img
                            src={selectedCountry.flags.png}
                            alt={selectedCountry.flags.alt || `Flag of ${selectedCountry.name.common}`}
                            className="h-auto max-h-[400px] w-full rounded-sm object-cover shadow-[0_0_12px_rgba(0,0,0,0.08)] lg:h-[300px]"
                        />

                        <section className="mt-2 lg:mt-0">
                            <h1 className="text-[32px] leading-tight font-extrabold lg:text-[30px]">
                                {selectedCountry.name.common}
                            </h1>

                            <div className="mt-6 grid gap-10 text-base lg:grid-cols-2 lg:gap-10">
                                <div className="space-y-2.5">
                                    <p><span className="font-semibold">Native Name:</span>{" "}{Object.values(selectedCountry.name.nativeName ?? {}).map(item => item.common).join(', ')}</p>
                                    <p><span className="font-semibold">Population:</span>{" "}{selectedCountry.population.toLocaleString()}</p>
                                    <p><span className="font-semibold">Region:</span>{" "}{selectedCountry.region}</p>
                                    <p><span className="font-semibold">Sub Region:</span>{" "}{selectedCountry.subregion || '-'}</p>
                                    <p><span className="font-semibold">Capital:</span>{" "}{selectedCountry.capital?.join(', ') || '-'}</p>
                                </div>

                                <div className="space-y-2.5">
                                    <p><span className="font-semibold">Top Level Domain:</span>{" "}{selectedCountry.tld?.join(', ') || '-'}</p>
                                    <p><span className="font-semibold">Currencies:</span>{" "}{Object.values(selectedCountry.currencies ?? {}).map(item => item.name).join(', ') || '-'}</p>
                                    <p><span className="font-semibold">Languages:</span>{" "}{Object.values(selectedCountry.languages ?? {}).join(', ') || '-'}</p>
                                </div>
                            </div>

                            {selectedCountry.borders?.length > 0 && (
                                <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center">
                                    <h2 className="shrink-0 font-semibold lg:mr-2">Border Countries:</h2>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedCountry.borders.map((borderCode) => {
                                            const borderCountry = countries.find(
                                                (item) => item.cca3 === borderCode
                                            );

                                            return (
                                                <button
                                                    type="button"
                                                    key={borderCode}
                                                    onClick={() => navigate(`/country/${borderCode}`)}
                                                    className="min-w-24 rounded-sm bg-white px-3 py-1.5 text-sm shadow-[0_0_5px_rgba(0,0,0,0.18)] dark:bg-dark-blue"
                                                >
                                                    {borderCountry?.name.common ?? borderCode}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            ) : (
                <p>Country not found.</p>
            )}
        </main>
    )
}

export default CountryDetails
