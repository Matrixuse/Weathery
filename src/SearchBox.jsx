import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import InfoBox from './InfoBox.jsx';
import './SearchBox.css'; // Assuming you have a CSS file for styling

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "cb1b0be7810642ab2a258ed821b6e3ad";

    let getWeatherInfo = async () => {
        try {let response = await fetch(`${API_URL}?q=${city}&limit=1&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;
    } catch (err) {
        setError("City not found. Please try again.");
    }
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
    }

    // let handleSubmit = (evt) => {
    //     evt.preventDefault();
    //     try {
    //         console.log("Searching for weather in:", city);
    //         setCity(""); // Clear the input field after submission
    //         updateInfo(getWeatherInfo());// Call the function to fetch weather info
    //     } catch (err) {
    //         setError(true);
    //     }
    // }; 
    let handleSubmit = async (evt) => {
       evt.preventDefault();
       try {
          let newInfo = await getWeatherInfo();  // ✅ now waiting for the actual data
          if (newInfo) {
            updateInfo(newInfo);                // ✅ sends actual weather data
            setCity("");
            setError(false);
          }
        } catch (err) {
           setError(true);
        }
    };


    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange}/>
                <br></br><br></br>
                <Button variant="contained" type='submit'>Search</Button>
                {error && <p style={{color: "red"}}>No such place exists!!!</p>}
            </form>
        </div>
    )
}