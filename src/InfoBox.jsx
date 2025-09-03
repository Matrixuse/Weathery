import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css'; // Assuming you have a CSS file for styling
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';


export default function InfoBox({ info }) {
  if (!info) return null; // Handle case where info is not provided
  const COLD_URL = "https://images.unsplash.com/photo-1564314968303-86c5df2b9a4c?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAINY_URL = "https://images.unsplash.com/photo-1599806112354-67f8b5425a06?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const INIT_URL = "https://images.unsplash.com/photo-1664778461586-7a336e264d87?q=80&w=1330&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  let bgColor = '';

  if (info.humidity > 80) {
  bgColor = 'linear-gradient(to bottom right, #a1c4fd, #c2e9fb)'; // rainy bluish
  } else if (info.temp > 28) {
  bgColor = 'linear-gradient(to bottom right, #ff9966, #ff5e62)'; // hot reddish
  } else if (info.temp <= 10) {
  bgColor = 'linear-gradient(to bottom right, #83a4d4, #b6fbff)'; // cold blue
  } else {
  bgColor = 'linear-gradient(to bottom right, #fdfbfb, #ebedee)'; // neutral
  }

    return (
        <div className="InfoBox">
            <div className='cardContainer' style={{ padding: "30px", background: bgColor, borderRadius: '20px' }}>
            <Card sx={{ width: '90%', maxWidth: 600, margin: 'auto', height: 450, borderRadius: 4, boxShadow: 4 }}>
              <div className="cardMedia">
                <CardMedia
                sx={{ height: 210, borderRadius: 3}}
                image={info.humidity > 80 
                  ? RAINY_URL 
                  : info.temp > 15 
                  ? HOT_URL 
                  : COLD_URL
                }
                title="green iguana"
                />
              </div>
              <div className="cardContent">
                <CardContent sx={{ height: 200, borderRadius: 3, backgroundColor: '#e3d7d7ff' }}>
                <Typography gutterBottom variant="h5" component="div"> {info.city} {
                  info.humidity > 80 
                  ? <ThunderstormIcon /> 
                  : info.temp > 15 
                  ? <WbSunnyIcon />
                  : <AcUnitIcon />
                }
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                    <p>Temperature: {info.temp}°C</p>
                    <p>Feels Like: {info.feelsLike}°C</p>
                    <p>Min Temperature: {info.tempMin}°C</p>
                    <p>Max Temperature: {info.tempMax}°C</p>
                    <p>Humidity: {info.humidity}%</p>
                </Typography>
              </CardContent>
              </div>
            </Card>
            </div>
        </div>
    );
}