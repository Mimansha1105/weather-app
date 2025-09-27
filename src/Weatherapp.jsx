import Searchbox from "./Searchbox";
import Infobox from "./Infobox";
import { useState } from "react";
import "./index.css";
export default function Weatherapp(){
    const [weatherinfo,setweatherinfo]=useState({
  city:"delhi",
   feelslike:24.84,
   temp:25.05,
   tempmin:25.05,
   tempmax:25.05,
   humidity:47,
   weather:"haze",
    });
     let updateinfo=(newinfo)=>{
  setweatherinfo(newinfo);
     };
    return(
        <div style={{textAlign:"center"}}>
            <h2 style={{color:"white"}}>weather app</h2>
            <Searchbox updateinfo={updateinfo}/>
            <Infobox info={weatherinfo}/>
        </div>
    );
}