import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import {useState} from "react"

export default function SearchBox({updateInfo}){
    let [city,setCity]=useState("")
    let [error,setError]=useState(false)

    const API_URL="https://api.openweathermap.org/data/2.5/weather"
    const API_KEY="464bb8c14a0848499285cb374e9b97f0"

    //api call is asynchronious
    
    let getWeatherInfo=async ()=>{

        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResponse=await response.json()  //converting to json format
    
            console.log(jsonResponse)
            let result={
                city:jsonResponse.name,
                temp:jsonResponse.main.temp,
                tempMin:jsonResponse.main.temp_min,
                tempMax:jsonResponse.main.temp_max,
                humidity:jsonResponse.main.humidity,
                feelsLike:jsonResponse.main.feels_like,
                weather:jsonResponse.weather[0].description
            }
            console.log(result)
            return result
        }catch(err){
            throw err
        }
    }

    let handleChange=(event)=>{
        setCity(event.target.value)
    }

    let handleSubmit=async (event)=>{
        setError(false)
       try{
        event.preventDefault()
        console.log(city)
        setCity("")
        let newInfo=await getWeatherInfo()
        updateInfo(newInfo)
       }catch(err){
        setError(true)
       }
    }

    return (
        <div className="SearchBox">

        <form onSubmit={handleSubmit}>
        <TextField id="city" label="City Name" onChange={handleChange} value={city} variant="outlined" required/>
        <br/><br/>

        <Button variant="contained" type="submit">Search</Button>

        {error && <p style={{color:"red"}}>No such Place Exists</p>}
        </form>
        </div>
    )
}
    