import { useState} from 'react'
import "./app.css"
import {useAutocomplete, useLocation, useWeather} from "./hooks.ts";
import "./displayWeather.tsx"
import Card from "./displayWeather.tsx"
//import displayWeather from "./displayWeather.tsx";


function Weather() {
    const [search, setSearch] = useState('');
    const [searched, setSearched] = useState<string>("Imlaystown, NJ");
    const [longitude,latitude] = useLocation(searched);
    const autocomplete = useAutocomplete(search);
    const weather = useWeather(longitude,latitude);


    return <>
        {weather && <Card weather={weather} location={searched} />}
            <input className="searchTerm" placeholder={"Searching for shtuff"} value={search}
                   onChange={(e) => setSearch(e.target.value)}/>
            <div className="search">
                {autocomplete.map((item, index) => <>
                    <div key={index}>
                        <ul>
                            <button onClick={() => {
                                setSearch(item.formatted)
                                setSearched(item.formatted)
                            }}>{item.formatted}
                            </button>
                        </ul>
                    </div>
                </>)}
                <button className="searchButton" onClick={() => {
                    setSearched(search);
                }}>Search
                </button>
            </div>


        <div className="allWeather">
            <p>{weather?.latitude}</p>
            <p>{weather?.longitude}</p>
            <p> {weather?.timezone}</p>
            <p> {weather?.timezone_abbreviation}</p>
            <p> {weather?.utc_offset_seconds}</p>
        </div>


    </>
}

export default Weather
