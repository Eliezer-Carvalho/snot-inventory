import { useState } from "react";

import "./Input.css"



function Input ({}) {

    return (
        
        <div className = "Input_Div">
        
            <label className = "Label" for = "username"> Username: </label>
            <input className = "Input Box" type = "text" id = "username" name = "username" placeholder = "Nome"/>

        </div>
    )
}



export default Input