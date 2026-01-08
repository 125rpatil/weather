//import React from 'react';
import styled from 'styled-components';
import type {weather} from "./hooks.ts";

const Card = ({weather,location}:{weather:weather,location:string}) => {
    return (
        <StyledWrapper>
            <div className="card">
                <section className="landscape-section">
                    <div className="sky" />
                    <div className="sun" />
                    <div className="hill-1" />
                    <div className="hill-2" />
                    <div className="ocean">
                        <div className="reflection" />
                        <div className="reflection" />
                        <div className="reflection" />
                        <div className="reflection" />
                        <div className="reflection" />
                        <div className="shadow-hill-1" />
                        <div className="shadow-hill-2" />
                    </div>
                    <div className="hill-3" />
                    <div className="hill-4" />
                    <div className="tree-1">
                        <svg strokeWidth="0.00064" stroke="#b77873" fill="#b77873" xmlSpace="preserve" viewBox="0 0 64.00 64.00" xmlnsXlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" id="Layer_1">
                            <g strokeWidth={0} id="SVGRepo_bgCarrier" />
                            <g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier" />
                            <g id="SVGRepo_iconCarrier">
                                <path d="M32,0C18.148,0,12,23.188,12,32c0,9.656,6.883,17.734,16,19.594V60c0,2.211,1.789,4,4,4s4-1.789,4-4v-8.406 C45.117,49.734,52,41.656,52,32C52,22.891,46.051,0,32,0z" fill="#b77873" />
                            </g>
                        </svg>
                    </div>
                    <div className="tree-2">
                        <svg strokeWidth="0.00064" stroke="#b77873" fill="#b77873" xmlSpace="preserve" viewBox="0 0 64.00 64.00" xmlnsXlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" id="Layer_1" >
                            <g strokeWidth={0} id="SVGRepo_bgCarrier" />
                            <g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier" />
                            <g id="SVGRepo_iconCarrier">
                                <path d="M32,0C18.148,0,12,23.188,12,32c0,9.656,6.883,17.734,16,19.594V60c0,2.211,1.789,4,4,4s4-1.789,4-4v-8.406 C45.117,49.734,52,41.656,52,32C52,22.891,46.051,0,32,0z" fill="#b77873" />
                            </g>
                        </svg>
                    </div>
                    <div className="tree-3">
                        <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 64.00 64.00" xmlSpace="preserve" fill="#a16773" stroke="#a16773" strokeWidth="0.00064">
                            <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" />
                            <g id="SVGRepo_iconCarrier">
                                <path fill="#a16773" d="M32,0C18.148,0,12,23.188,12,32c0,9.656,6.883,17.734,16,19.594V60c0,2.211,1.789,4,4,4s4-1.789,4-4v-8.406 C45.117,49.734,52,41.656,52,32C52,22.891,46.051,0,32,0z" />
                            </g>
                        </svg>
                    </div>
                    <div className="filter" />
                </section>
                <section className="content-section">
                    <details>
                        <summary>Current</summary>
                        <p>Feels like: {weather?.current.apparent_temperature}</p>
                        <p>Is Day: {weather?.current.is_day ?
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                 className="bi bi-brightness-high" viewBox="0 0 16 16">
                                <path
                                    d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708"/>
                            </svg> : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                          className="bi bi-moon" viewBox="0 0 16 16">
                                <path
                                    d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286"/>
                            </svg>
                        }</p>
                        <p>Precipitation: {weather?.current.precipitation}</p>
                        <p>Humidity: {weather?.current.relative_humidity_2m}</p>
                        <p>Temperature: {weather?.current.temperature_2m}</p>
                        <p>Weather Code: {weather?.current.weather_code}</p>
                        <p>Wind Direction: {weather?.current.wind_direction_10m}</p>
                        <p>Wind Gusts: {weather?.current.wind_gusts_10m}</p>
                        <p>Wind Speed: {weather?.current.wind_speed_10m}</p>
                    </details>
                    <details>
                        <summary>Hourly</summary>
                        <div className="hourlyContainer">
                            {weather?.hourly.time.map((_item, index) => (
                                <details className="hourlyWeather" key={index}>
                                    <summary>{new Date(weather?.hourly.time[index]).toLocaleTimeString("en-us", {
                                        day: "numeric",
                                        month: "numeric",
                                        year: "numeric",
                                        hour: "numeric",
                                        minute: "numeric"
                                    })}</summary>
                                    <p>Apparent Temp: {weather.hourly.apparent_temperature[index]}</p>
                                    <p>Dew Point: {weather.hourly.dew_point_2m[index]}</p>
                                    <p>Is Day: {weather?.hourly.is_day[index] ?
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                             fill="currentColor"
                                             className="bi bi-brightness-high" viewBox="0 0 16 16">
                                            <path
                                                d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708"/>
                                        </svg> : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                      fill="currentColor"
                                                      className="bi bi-moon" viewBox="0 0 16 16">
                                            <path
                                                d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29 0-1.167.242-2.278.681-3.286"/>
                                        </svg>
                                    }</p>
                                    <p>Precipitation: {weather.hourly.precipitation[index]}</p>
                                    <p>Precipitation Probability: {weather.hourly.precipitation_probability[index]}</p>
                                    <p>Humidity: {weather.hourly.relative_humidity_2m[index]}</p>
                                    <p>Temp: {weather.hourly.temperature_2m[index]}</p>
                                    <p>UV Index: {weather.hourly.uv_index[index]}</p>
                                    <p>Visibility: {weather.hourly.visibility[index]}</p>
                                    <p>Weather Code: {weather.hourly.weather_code[index]}</p>
                                    <p>Wind Dir: {weather.hourly.wind_direction_10m[index]}</p>
                                    <p>Wind Gusts: {weather.hourly.wind_gusts_10m[index]}</p>
                                    <p>Wind Speed: {weather.hourly.wind_speed_10m[index]}</p>
                                </details>
                            ))}
                        </div>
                    </details>
                    <details>
                        <summary>Daily</summary>
                        <div className="dailyContainer">
                            {weather?.daily.time.map((_item, index) => (
                                <details className="dailyWeather" key={index}>
                                    <summary>{new Date(weather?.daily.time[index]).toLocaleTimeString("en-us", {
                                        day: "numeric",
                                        month: "numeric",
                                        year: "numeric",
                                    })}</summary>
                                    <p>Apparent Max: {weather.daily.apparent_temperature_max[index]}</p>
                                    <p>Apparent Min: {weather.daily.apparent_temperature_min[index]}</p>
                                    <p>Precipitation Hours: {weather.daily.precipitation_hours[index]}</p>
                                    <p>Precipitation Prob Max: {weather.daily.precipitation_probability_max[index]}</p>
                                    <p>Precipitation Sum: {weather.daily.precipitation_sum[index]}</p>
                                    <p>Sunrise: {weather.daily.sunrise[index]}</p>
                                    <p>Sunset: {weather.daily.sunset[index]}</p>
                                    <p>Temp Max: {weather.daily.temperature_2m_max[index]}</p>
                                    <p>Temp Min: {weather.daily.temperature_2m_min[index]}</p>
                                    <p>UV Index Max: {weather.daily.uv_index_max[index]}</p>
                                    <p>Weather Code: {weather.daily.weather_code[index]}</p>
                                    <p>Wind Gusts Max: {weather.daily.wind_gusts_10m_max[index]}</p>
                                    <p>Wind Speed Max: {weather.daily.wind_speed_10m_max[index]}</p>
                                </details>
                            ))}
                        </div>
                    </details>

                    <div className="weather-info">
                        <div className="left-side">
                            <div className="icon">
                                <svg stroke="#000000" xmlns="http://www.w3.org/2000/svg" fill="none"
                                     viewBox="0 0 24 24">
                                    <g strokeWidth={0} id="SVGRepo_bgCarrier"/>
                                    <g strokeLinejoin="round" strokeLinecap="round" id="SVGRepo_tracerCarrier"/>
                                    <g id="SVGRepo_iconCarrier">
                                        <path strokeLinecap="round" strokeWidth="1.5" stroke="#ffffff"
                                              d="M22 14.3529C22 17.4717 19.4416 20 16.2857 20H11M14.381 9.02721C14.9767 8.81911 15.6178 8.70588 16.2857 8.70588C16.9404 8.70588 17.5693 8.81468 18.1551 9.01498M7.11616 11.6089C6.8475 11.5567 6.56983 11.5294 6.28571 11.5294C3.91878 11.5294 2 13.4256 2 15.7647C2 18.1038 3.91878 20 6.28571 20H7M7.11616 11.6089C6.88706 10.9978 6.7619 10.3369 6.7619 9.64706C6.7619 6.52827 9.32028 4 12.4762 4C15.4159 4 17.8371 6.19371 18.1551 9.01498M7.11616 11.6089C7.68059 11.7184 8.20528 11.9374 8.66667 12.2426M18.1551 9.01498C18.8381 9.24853 19.4623 9.60648 20 10.0614"/>
                                    </g>
                                </svg>
                            </div>
                            <p>Cloudy</p>
                        </div>
                        <div className="right-side">
                            <div className="location">
                                <div>
                                    <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg"
                                         xmlnsXlink="http://www.w3.org/1999/xlink" width="64px" height="64px"
                                         viewBox="0 0 64 64" xmlSpace="preserve" fill="#ffffff" stroke="#ffffff">
                                        <g id="SVGRepo_bgCarrier" strokeWidth={0}/>
                                        <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/>
                                        <g id="SVGRepo_iconCarrier">
                                            <path fill="#ffffff"
                                                  d="M32,0C18.746,0,8,10.746,8,24c0,5.219,1.711,10.008,4.555,13.93c0.051,0.094,0.059,0.199,0.117,0.289l16,24 C29.414,63.332,30.664,64,32,64s2.586-0.668,3.328-1.781l16-24c0.059-0.09,0.066-0.195,0.117-0.289C54.289,34.008,56,29.219,56,24 C56,10.746,45.254,0,32,0z M32,32c-4.418,0-8-3.582-8-8s3.582-8,8-8s8,3.582,8,8S36.418,32,32,32z"/>
                                        </g>
                                    </svg>
                                    <span>{location}</span>
                                </div>
                            </div>
                            <p>{new Date(weather?.current.time).toLocaleTimeString("en-us", {
                                day: "numeric",
                                month: "numeric",
                                year: "numeric",
                                hour: "numeric",
                                minute: "numeric"
                            })}</p>
                            <p className="temperature">{weather?.current.temperature_2m}</p>

                        </div>
                    </div>
                </section>
            </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
    .card {
        width: min(95vw, 900px);
        height: min(90vh, 700px);
        border-radius: 24px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        background-color: white;
    }

    /* Landscape section */

    .landscape-section {
        position: relative;
        width: 100%;
        height: 70%;
        overflow: hidden;
    }

    .landscape-section * {
        position: absolute;
    }

    .sky {
        width: 100%;
        height: 100%;
        background: rgb(247, 225, 87);
        background: linear-gradient(
                0deg,
                rgba(247, 225, 87, 1) 0%,
                rgba(233, 101, 148, 1) 100%
        );
    }

    .sun {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        background-color: white;
        bottom: 40%;
        left: 23%;
        filter: drop-shadow(0px 0px 10px white);
    }

    .sun::after {
        //position: absolute;
        content: "";
        width: 75%;
        height: 75%;
        border-radius: 50%;
        background-color: white;
        opacity: 0.5;
    }

    .sun::before {
        //position: absolute;
        content: "";
        width: 75%;
        height: 75%;
        border-radius: 50%;
        background-color: white;
        opacity: 0.1;
    }

    .ocean {
        overflow: hidden;
        bottom: 0;
        width: 100%;
        height: 28%;
        background: rgb(241, 192, 125);
        background: linear-gradient(
                0deg,
                rgba(241, 192, 125, 1) 0%,
                rgba(247, 218, 150, 1) 100%
        );
    }

    .reflection {
        position: absolute;
        background-color: white;
        opacity: 0.5;
        z-index: 1;
    }

    .reflection:nth-child(1) {
        width: 40px;
        height: 10px;
        clip-path: polygon(0% 0%, 100% 0%, 50% 20%);
        top: 5%;
        left: 32%;
    }

    .reflection:nth-child(2) {
        width: 80px;
        height: 15px;
        clip-path: polygon(0% 0%, 100% 0%, 60% 20%, 40% 20%);
        top: 15%;
        left: 39%;
    }

    .reflection:nth-child(3) {
        width: 60px;
        height: 2px;
        clip-path: polygon(0% 50%, 40% 0%, 60% 0%, 100% 50%, 60% 100%, 40% 100%);
        top: 27%;
        right: 15%;
    }

    .reflection:nth-child(4) {
        width: 70px;
        height: 2px;
        clip-path: polygon(0% 50%, 40% 0%, 60% 0%, 100% 50%, 60% 100%, 40% 100%);
        top: 37%;
        right: 28%;
    }
    .reflection:nth-child(5) {
        width: 70px;
        height: 3px;
        clip-path: polygon(0% 50%, 40% 0%, 60% 0%, 100% 50%, 60% 100%, 40% 100%);
        top: 46%;
        right: 8%;
    }

    .hill-1 {
        right: -25%;
        bottom: 20%;
        width: 150px;
        height: 40px;
        border-radius: 50%;
        background-color: #e6b29d;
    }

    .shadow-hill-1 {
        right: -25%;
        top: -30%;
        width: 150px;
        height: 40px;
        border-radius: 50%;
        background-color: #f1c7a0;
        opacity: 1;
    }

    .hill-2 {
        right: -36%;
        bottom: 10%;
        width: 150px;
        height: 80px;
        border-radius: 50%;
        background-color: #c29182;
    }

    .shadow-hill-2 {
        right: -36%;
        top: -65%;
        width: 150px;
        height: 80px;
        border-radius: 50%;
        background-color: #e5bb96;
        opacity: 1;
    }

    .hill-3 {
        left: -100%;
        bottom: -28%;
        width: 350px;
        height: 150px;
        border-radius: 50%;
        background-color: #b77873;
        z-index: 3;
    }

    .tree-1 {
        bottom: 20%;
        left: 3%;
        width: 50px;
        height: 70px;
        z-index: 3;
    }

    .tree-2 {
        bottom: 14%;
        left: 25%;
        width: 50px;
        height: 70px;
        z-index: 3;
    }

    .hill-4 {
        right: -100%;
        bottom: -40%;
        width: 350px;
        height: 150px;
        border-radius: 50%;
        background-color: #a16773;
        z-index: 3;
    }

    .tree-3 {
        bottom: 10%;
        right: 1%;
        width: 65px;
        height: 80px;
        z-index: 3;
    }

    .filter {
        height: 100%;
        width: 100%;
        background: linear-gradient(
                0deg,
                rgba(255, 255, 255, 1) 0%,
                rgba(255, 255, 255, 0) 40%
        );
        z-index: 5;
        opacity: 0.2;
    }

    /* Content section */
    .content-section {
        width: 100%;
        height: 30%;
        display: flex;
        flex-direction: column;
        align-items: center;
        overflow-y: auto;
        flex:1;
    }

    .weather-info {
        display: flex;
        align-items: center;
        justify-content: space-around;
        position: absolute;
        text-align: center;
        top: 0;
        right: 0%;
        width: 100%;
        padding-top: 15px;
        color: white;
        z-index: 10;
    }

    .weather-info .left-side:not(.icon) {
        width: 20%;
        font-size: 11pt;
        font-weight: 600;
        align-self: baseline;
    }

    .icon {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .icon svg {
        width: 40px;
    }

    .weather-info .right-side {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
    }

    .weather-info .right-side p:nth-child(2) {
        font-size: 9pt;
        margin: 0;
        padding: 0;
    }

    .weather-info .location span {
        font-size: 11pt;
        font-weight: 700;
        text-transform: uppercase;
    }

    .location {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        width: 100%;
        padding: 0;
        margin: 0;
    }

    .location svg {
        width: 14px;
        height: auto;
    }

    .temperature {
        font-size: 20pt;
        font-weight: 700;
        line-height: 30px;
    }

    .forecast {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;
        height: 100%;
        width: 100%;
        padding: 10px 25px;
    }

    .forecast > div {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: lightslategray;
        font-size: 9pt;
    }

    .separator {
        width: 100%;
        height: 2px;
        background-color: rgb(233, 233, 233);
        border-radius: 1px;
    }`;

export default Card;
