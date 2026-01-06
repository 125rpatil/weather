import {useEffect, useState} from "react";
type searchResult
    = {
    formatted: string;
    lat: number;
    lon: number;
}
 export type weather ={
    current:currWeather
    hourly:hourlyWeather
    daily:dailyWeather
    latitude: number;
    longitude: number;
    timezone: string;
    timezone_abbreviation: string;
    utc_offset_seconds: number;

}
type currWeather = {
    apparent_temperature: number;
    interval: number;
    is_day: number;
    precipitation: number;
    relative_humidity_2m: number;
    temperature_2m: number;
    time: string;
    weather_code: number;
    wind_direction_10m: number;
    wind_gusts_10m: number;
    wind_speed_10m: number;
}

type hourlyWeather= {
    apparent_temperature: number[];
    dew_point_2m: number[];
    is_day: number[];
    precipitation: number[];
    precipitation_probability: number[];
    relative_humidity_2m: number[];
    temperature_2m: number[];
    time: string[];
    uv_index: number[];
    visibility:number[];
    weather_code: number[];
    wind_direction_10m: number[];
    wind_gusts_10m: number[];
    wind_speed_10m: number[];
}

type dailyWeather ={
    apparent_temperature_max: number[];
    apparent_temperature_min: number[];
    precipitation_hours: number[];
    precipitation_probability_max: number[];
    precipitation_sum: number[];
    sunrise:string[];
    sunset:string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    time: string[];
    uv_index_max: number[];
    weather_code: number[];
    wind_gusts_10m_max: number[];
    wind_speed_10m_max: number[];
}



 export function useWeather(lat: number, lon: number) {
    const [weather, setWeather] = useState<weather>()
    useEffect(() => {
        if (!lat || !lon) return;

        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_min,temperature_2m_max,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_hours,precipitation_probability_max,apparent_temperature_max,apparent_temperature_min,wind_speed_10m_max,wind_gusts_10m_max&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,weather_code,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,uv_index,is_day&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`)
            .then((response) => response.json())
            .then((data) => {
                setWeather(data)
                console.log(data);
            })
            .catch((error) => console.log(error));
    }, [lat, lon]);

    return weather;
}

 export function useLocation(search: string) {
    const [loc, setData] = useState<searchResult>({formatted:"lol",lat:0,lon:0});


    useEffect(() => {
        if(search != "")
        {
            fetch(`https://api.geoapify.com/v1/geocode/search?text=${search}&lang=en&limit=1&type=city&filter=countrycode:us&format=json&apiKey=b8568cb9afc64fad861a69edbddb2658`)
                .then((response) => response.json())
                .then((data) => {
                    setData(data.results[0])
                    console.log(data);
                })
                .catch((error) => console.log(error));
        }
    }, [search]);

    return [loc?.lat,loc?.lon];
}

 export function useAutocomplete(search: string) {

    const [auto, setAutocomplete] = useState<searchResult[]>([]);
    useEffect(() => {
        if(search!= null && search.length!==0) {

            fetch(`https://api.geoapify.com/v1/geocode/autocomplete?text=${search}&type=city&limit=10&filter=countrycode%3Aus&format=json&apiKey=b8568cb9afc64fad861a69edbddb2658`)
                .then((response) => response.json())
                .then((data) => {
                    setAutocomplete(data.results);
                    console.log(data);
                })
                .catch((error) => console.log(error));
        }
        }, [search]);

    return auto;
}
