import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){
    const INIT_URL="https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    const HOT_URL="https://images.unsplash.com/photo-1546274527-9327167dc1f5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    const  COLD_URL="https://plus.unsplash.com/premium_photo-1670604649107-a0171e5f1bd0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    const RAINY_URL="https://media.istockphoto.com/id/105934727/photo/rain.jpg?s=612x612&w=is&k=20&c=qjmanyBE0Db4HG_AMBzvBNfyOq4xGheeuiDBzE0FLUo="
    

    return (
        <div className="InfoBox">
            <h1>Weather Info - {info.weather}</h1>

            <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAINY_URL:(info.temp > 15) ? HOT_URL: COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">{info.city} {info.humidity > 80 ?<ThunderstormIcon/>:(info.temp > 15) ? <SunnyIcon/>: <AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <p>Weather can be described as <i>{info.weather}</i></p>
          <p>Temperature : {info.temp}&deg;C</p>
          <p>Humidity : {info.humidity}</p>
          <p>Min Temp : {info.tempMin}&deg;C</p>
          <p>Max Temp : {info.tempMax}&deg;C</p>
        </Typography>
      </CardContent>
      <CardActions>
      </CardActions>
    </Card>
    </div>
        </div>
    )
}