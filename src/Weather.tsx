import { useState} from 'react'
import './App.css'
 import {useAutocomplete, useLocation} from "./hooks.ts";



function Weather() {
    const [search, setSearch] = useState('');
    const [searched, setSearched] = useState<string>("Imlaystown, NJ");
    const [lat, lon, city, state] = useLocation(searched);
    const autocomplete = useAutocomplete(search);
    return <>
        <input placeholder={"Searching for shtuff"} value={search} onChange={(e) => setSearch(e.target.value)}/>
        <div className="search" >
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
        </div>
        <button onClick={() => {
            setSearch(search);
        }}>Search</button>
    </>
}

export default Weather
