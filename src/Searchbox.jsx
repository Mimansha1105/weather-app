import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import "./Searchbox.css";
import { useState } from 'react';

export default function Searchbox({updateinfo}) {
      let [city, setcity] = useState("");
          let [error, seterror] = useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="99aa7edf90803a62d6de9fdaf69f2ef4";
     let getweatherinfo= async()=>{
        try{
   let response =await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonresponse=await response.json();
    
    let result={
        city:city,
temp:jsonresponse.main.temp,
tempmin:jsonresponse.main.temp_min,
tempmax:jsonresponse.main.temp_max,
humidity:jsonresponse.main.humidity,
feelslike:jsonresponse.main.feels_like,
weather:jsonresponse.weather[0].description,
    };
    console.log(result);
    return result;
}catch(err){
    throw err;
}
     };


  let handlechange = (event) => {
    setcity(event.target.value);
  };

  let handlesubmit =async (event) => {
    try{
    event.preventDefault();
    console.log(city); // For now it just logs the city
    setcity(""); // Clear input after search
    let newinfo=await getweatherinfo();
    updateinfo(newinfo);
    }catch(err){
       seterror(true);
    }
  };

  return (
    <div className="searchbox">
     
      <form onSubmit={handlesubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handlechange}
        />
        <br />
        <br />
        <Button
          type="submit"
          variant="contained"
          endIcon={<SendIcon />}
        >
          Search
        </Button>
        {error && <p style={{color:"red"}}>no such place exists</p>}
      </form>
    </div>
  );
}
