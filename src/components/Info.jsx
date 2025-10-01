
import Yopi from "../assets/yopi.jpeg";
import Nivel from "./Nivel";
import "../style/Info.css"

export default function Info(){
    return(
        <div className="box">
            <div className="yopi-container ">
                <img src={Yopi} alt="skate" className="yopi-img"/>          
            </div>   
            <h2>Edwin Manrique</h2>   
            <div className="text"><h3>Nivel como:</h3><h1>Frontend</h1></div>
            <Nivel/>
            <p><strong>Objetivo:</strong>Crear Facebook</p>          
        </div>
    )
}