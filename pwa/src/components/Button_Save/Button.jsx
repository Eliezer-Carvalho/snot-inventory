import { useState } from "react";
import "./Button.css"

import Database_Add from "../../services/database_add";
import Database_To_CSV from "../../services/database_to_csv";


function Button_Save ({
    setLinha, Linha, 
    setLocal, Local, 
    setEdifício, Edifício, 
    setSala, Sala, 
    setQuadro, Quadro, 
    setTabela, Tabela
    }) {

    const [estado, setEstado] = useState (false)
    const [msg_save_db, setMsg_save_db] = useState ("")


    async function After_Save () {
        
        /* Após Guardar tem de acontecer algo */

        const output = await Database_Add (Linha, Local, Edifício, Sala, Quadro, Tabela);

        setLinha ("");
        setLocal ("");
        setEdifício ("");
        setSala ("");
        setQuadro ("");

        setTabela([
            {
                id: crypto.randomUUID(),
                dispositivo: "",
                fila: "",
                posição: "",
                estado: "Ligado",
                tipo: "",
                marca: "",
                corrente_nom: ""
            }
        ]);

        setMsg_save_db (output.message)
    }


    async function After_Export () {
        
        await Database_To_CSV ();
        setEstado (false)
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

                <div className = "Pop_Up_Save_Screen_Div">

                    <h3> Tem a certeza que deseja guardar ? </h3>

                    <div className = "Pop_Up_Save_Screen">

                        <button type = "button" onClick = {() => After_Save ()}> Guardar Dados </button>
                        {msg_save_db && (
                            <p> {msg_save_db} </p>
                        )}

                        <button type = "button" onClick = {() => After_Export ()}> Exportar CSV </button>
                        <button type = "button" onClick = {() => setEstado (false)}> Cancelar </button>

                    </div>
                
                </div>

            )}


        </>
    )
}

export default Button_Save;