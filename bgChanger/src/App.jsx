import { useState } from "react"
import "./App.css"

export default function App(){

  const[color, setColor]=useState("gray");
  return(
    

    <div className="container" style={{ backgroundColor: color }}>
      
      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")}>Green</button>
      <button onClick={() => setColor("blue")}>Blue</button>
      <button onClick={() => setColor("yellow")}>Yellow</button>
      <button onClick={() => setColor("black")}>black</button>
      <button onClick={() => setColor("gray")}>gray</button>
      <button onClick={() => setColor("purple")}>purple</button>

    </div>


    
  )
}