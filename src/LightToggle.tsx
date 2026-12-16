import { useState } from "react"
import "./LightToggle.css";
import SwitchColour from "./switch_colour";


function LightToggle(){

    const [isOn, setIson] = useState<boolean>(false)

    // Toggle lights ON/OFF
    const toggleLight = () => setIson((prev) =>!prev);

    //Explcit helpers if you want separate on/off actions
    const turnOn = () => setIson(true);
    const turnOff = () => setIson(false);

    
    return(
        //ternary operator
        <div className={`light-scene ${isOn ? "is-on" : "is-off"}`}> 
            <SwitchColour isOn = {isOn} toggleLight = {toggleLight}/>
            <p className="light-status">
                {isOn ? "The Light is on":"The Light is off"}
            </p>
            <p className="light-hint">
                {isOn? "Click the bulb to switch it off" : "Click the bulb to switch it on"}
            </p>

            {/* optional : use the anywhere else in your app */}
            {/*<button onClick={turnOn}>on</button> <button onClick={turnoff}>off</button>*/}

        </div>
    )
}

export default LightToggle