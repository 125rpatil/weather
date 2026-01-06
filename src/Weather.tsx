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
        {weather && <Card weather={weather} location={searched} />}



        <div className="CurrWeather">
            <p>{weather?.current.apparent_temperature}</p>
            <p>{weather?.current.interval}</p>
            <p> {weather?.current.is_day}</p>
            <p> {weather?.current.precipitation}</p>
            <p> {weather?.current.relative_humidity_2m}</p>
            <p> {weather?.current.temperature_2m}</p>
            <p> {weather?.current.time}</p>
            <p> {weather?.current.weather_code}</p>
            <p> {weather?.current.wind_direction_10m}</p>
            <p> {weather?.current.wind_gusts_10m}</p>
            <p> {weather?.current.wind_speed_10m}</p>
        </div>

        {weather?.hourly.time.map((_item, index) =>
            <div className="hourlyWeather" key={index}>
                {weather.hourly.apparent_temperature[index]}
                {weather.hourly.dew_point_2m[index]}
                {weather.hourly.is_day[index]}
                {weather.hourly.precipitation[index]}
                {weather.hourly.precipitation_probability[index]}
                {weather.hourly.relative_humidity_2m[index]}
                {weather.hourly.temperature_2m[index]}
                {weather.hourly.time[index]}
                {weather.hourly.uv_index[index]}
                {weather.hourly.visibility[index]}
                {weather.hourly.weather_code[index]}
                {weather.hourly.wind_direction_10m[index]}
                {weather.hourly.wind_gusts_10m[index]}
                {weather.hourly.wind_speed_10m[index]}
            </div>
        )}

        {weather?.daily.time.map((_item, index) =>
            <div className="dailyWeather" key={index}>
                {weather.daily.apparent_temperature_max[index]}
                {weather.daily.apparent_temperature_min[index]}
                {weather.daily.precipitation_hours[index]}
                {weather.daily.precipitation_probability_max[index]}
                {weather.daily.precipitation_sum[index]}
                {weather.daily.sunrise[index]}
                {weather.daily.sunset[index]}
                {weather.daily.temperature_2m_max[index]}
                {weather.daily.temperature_2m_min[index]}
                {weather.daily.time[index]}
                {weather.daily.uv_index_max[index]}
                {weather.daily.weather_code[index]}
                {weather.daily.wind_gusts_10m_max[index]}
                {weather.daily.wind_speed_10m_max[index]}
            </div>
        )}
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
