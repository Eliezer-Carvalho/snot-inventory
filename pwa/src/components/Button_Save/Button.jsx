import { useState } from "react";

import Database_Add from "../../services/database_add";


function Button_Save ({setLinha, Linha, setLocal, Local, setEdifício, Edifício, setSala, Sala, setQuadro, Quadro, setTabela, Tabela}) {

    const [estado, setEstado] = useState (false)


    function After_Save () {
        
        /* Após Guardar tem de acontecer algo */

        Database_Add (Linha, Local, Edifício, Sala, Quadro, Tabela);

        setLinha("");
        setLocal("");
        setEdifício("");
        setSala("");
        setQuadro("");

        setTabela([
            {
                id: crypto.randomUUID(),
                dispositivo: "",
                fila: 0,
                posição: 0,
                estado: "",
                tipo: "",
                marca: "",
                corrente_nom: ""
            }
        ]);

    }




    return (
        <>
        
            <div className = "Button_Div"> 

                <div className = "Button">
                    <button type = "button" onClick = {() => setEstado (true)}> Guardar </button>
                </div>

            </div>

            {/* Faz sentido separar do main div porque é um pop up completamente independente */}

            {estado && (

                <div className = "Pop-Up Confirmation Save">

                    <h3> Tem a certeza que deseja guardar ? </h3>

                    <div className = "Pop-Up Button Save">

                        <button type = "button" onClick = {() => After_Save}> Guardar Dados </button>
                        <button type = "button" onClick = {() => setEstado (false)}> Cancelar </button>

                    </div>
                
                </div>

            )}


        </>
    )
}

export default Button_Save;