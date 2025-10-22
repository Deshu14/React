import SearchBox from "./SearchBox.jsx"
import InfoBox from "./InfoBox.jsx"
import {useState} from "react"

export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"Mumbai",
        feelslike:31.88,
        humidity:65,
        temp:29.02,
        tempMax:29.02,
        tempMin:29.02,
        weather:"clear sky"
    })

    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo)
    }

    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather app by Devanshu Yeole</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}