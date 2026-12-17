import { useEffect, useState } from "react";
import "./Button.css"

import { DatabasePlus, Eraser, RectangleVerticalArrowDown, SavePen } from "lucide-react"

import Database_Add from "../../services/database_add";
import Database_To_CSV from "../../services/database_to_csv";
import Database_Clear from "../../services/database_clear";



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
    const [msg_save_csv, setMsg_save_csv] = useState ("")
    const [msg_clear_db, setMsg_clear_db] = useState ("")
    // Checka se está online
    const [is_online, setIs_online] = useState (navigator.onLine)


    async function After_Save_DB () {
        
        // Após clicar no botão para guardar tem de acontecer algo!
        const output = await Database_Add (Linha, Local, Edifício, Sala, Quadro, Tabela);
        // Resetar todos os valores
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

    
    async function After_Export_CSV () {

        // Após clicar no botão para guardar o ficheiro em CSV, tem de acontecer algo!
        const output = await Database_To_CSV ();
        // Também faz sentido resetar os valores todos aqui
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

        setMsg_save_csv (output.message)
    }


    async function Clear_DB () {
        
        // Após clicar no botão para limpar a base de dados algo tem de acontecer
        const output = await Database_Clear ();
        setMsg_clear_db (output.message)
    }


    useEffect (() => {
        if (!msg_clear_db && !msg_save_csv && !msg_save_db) {
            return
        }

        const timer = setTimeout (() => {
            setMsg_save_db ("");
            setMsg_clear_db ("");
            setMsg_save_csv ("");
        }, 3000);

        return () => clearTimeout (timer);
    }, [msg_clear_db, msg_save_csv, msg_save_db])


    // Aqui vamos usar 'useEffect' porque o estado de online para offline não estavam a mudar de maneira consistente, só após clicar em algo.
    useEffect (() => {

        const update = () => setIs_online (navigator.onLine);

        window.addEventListener ('online', update);
        window.addEventListener ('offline', update);

        return () => {
            window.removeEventListener ('online', update);
            window.removeEventListener ('offline', update);
        };
    }, []);

            


    return (
        <>

            <div className = "Status_Network_Div">
                
                <span className = {`Status_Dot ${is_online ? "Online" : "Offline"}`}/> {/* Bolinha */}

                <p> {is_online ? "Online" : "Offline"} </p>
                    
            </div>


            <div className = "Button_Div"> 

                <div className = "Button">
                    <button type = "button" onClick = {() => setEstado (true)}> 
                        <SavePen size = {20}/> 
                    </button>
                </div>

            </div>

            {/* Faz sentido separar do main div porque é um pop up completamente independente */}

            {estado && (

                <div className = "Pop_Up_Save_Screen_Div">

                    <h3> Tem a certeza que deseja guardar ? </h3>

                    <div className = "Pop_Up_Save_Screen">

                        <button type = "button" onClick = {() => After_Save_DB ()}> 
                            <DatabasePlus size = {20}/>
                            Adicionar à Base de Dados 
                        </button>
                        {msg_save_db && (
                            <p> {msg_save_db} </p>
                        )}

                        <button type = "button" onClick = {() => Clear_DB ()}> 
                            <Eraser size = {20}/>
                            Limpar a Base de Dados 
                        </button>
                        {msg_clear_db && (
                            <p> {msg_clear_db} </p>
                        )}

                        <button type = "button" onClick = {() => After_Export_CSV ()}> 
                            <RectangleVerticalArrowDown size = {20}/>
                            Exportar CSV 
                        </button>
                        {msg_save_csv && (
                            <p> {msg_save_csv} </p>
                        )}

                        <button type = "button" onClick = {() => setEstado (false)}> Cancelar </button>

                    </div>
                
                </div>

            )}

        </>
    )
}

export default Button_Save;