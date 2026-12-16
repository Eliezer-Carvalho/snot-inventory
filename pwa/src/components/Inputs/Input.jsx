import { useState } from "react";

import "./Input.css"


function Input ({label, valor, setValor}) {

    const fem = ["Linha", "Sala"].includes (label)

    return (
        
        <div className = "Input_Div">
            
            <div className = "Input_Label_Div">
                <label className = "Input_Label"> {label} </label>
            </div>

            <div className = "Input_Box_Div">
                <input 
                    className = "Input_Box" 
                    type = "text"
                    value = {valor}
                    placeholder = {`Indique ${fem ? "uma" : "um"} ${label.toLowerCase ()}`}
                    onChange = {(event) => setValor (event.target.value)}    
                /> 
                {/* '?' ':' -> Corresponde a um if/else */}
            </div>
        
        </div>
    )
}

export default Input