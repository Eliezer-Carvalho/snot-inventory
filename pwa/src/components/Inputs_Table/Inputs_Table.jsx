import { useState } from "react";

import "./Inputs_Table.css"


function Inputs_Table ({}) {


    return (
        
        <div className = "Inputs_Table_Div">
            
            <div className = "Inputs_Table_Lable_Div"> 
                <label className = "Inputs_Table_Label"> Quadros e Dispositivos </label>
            </div>

            <div className = "Inputs_Table_Table_Div">
                <table className = "Inputs_Table_Table">
                    
                    {/* Títulos */}
                    <thead>
                        <th> Dispositivo </th>
                    </thead>







                </table>
            </div>
        
        </div>
    )
}

export default Inputs_Table