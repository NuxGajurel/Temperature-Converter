import React, { useState } from 'react'
import Celsius from './components/Celsius'
import Fahrenheit from './components/Fahrenheit'
const App = () => {
  const [celsius , setCelsius] =useState("");
   const [fahrenheit, setFahrenheit] = useState("");

   const toCelsius =(fahrenheit)=>{
 const num = Number(fahrenheit);
 if(isNaN(num)) return"";
 return (((num - 32) * 5) / 9).toFixed(2);
   };
   const toFahrenheit=(celsius)=>{
    const num = Number(celsius);
    if(isNaN(num)) return"";
 return ((num * 9) / 5 + 32).toFixed(2);
   }
 const handleCelsiusChange =(value)=>{
setCelsius(value);
 setFahrenheit(value === "" ? "" : toFahrenheit(value));

 }
 const handleFahrenheitChange=(value)=>{
  setFahrenheit(value);
  setCelsius(value ===""?"" : toCelsius(value));
 }
   
  return (
    <div style={{
      marginLeft:"60px",
      padding:"10px",
      marginTop:"1%"
    }}>
      <h1>Temperature Converter App</h1>
      <Celsius onCelsiusChange={handleCelsiusChange} celsius={celsius}/>
      <Fahrenheit onFahrenheitChange={handleFahrenheitChange} fahrenheit={fahrenheit}/>
     
    </div>
  )
}

export default App