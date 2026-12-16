import { useState } from "react";

import Input from "./components/Inputs/Input";
import Inputs_Table from "./components/Inputs_Table/Inputs_Table";
import Button from "./components/Button_Save/Button";


function App () {

    // Estados para armazenar os valores fornecidos pelo utilizador
    const [linha, setLinha] = useState ("");
    const [local, setLocal] = useState ("");
    const [edificio, setEdificio] = useState ("");
    const [sala, setSala] = useState ("");
    const [quadro, setQuadro] = useState ("")
    
    const [table, setTable] = useState (
        [
            {
                "id": crypto.randomUUID (),
                "dispositivo": "",
                "fila": 0,
                "posição": 0,
                "estado": "",
                "tipo": "",
                "marca": "",
                "corrente_nom": ""
            }
        ]
    )
    

    
    return (
        <>
            <Button Linha = {linha} Local = {local} Edifício = {edificio} Sala = {sala} quadro = {quadro} Tabela = {table} />

            <Input label = "Linha" setValor = {setLinha}/>
            <Input label = "Local" setValor = {setLocal}/>
            <Input label = "Edifício" setValor = {setEdificio}/>
            <Input label = "Sala" setValor = {setSala}/>
            <Input label = "Quadro" setValor = {setQuadro}/>

            <Inputs_Table table = {table} setTable = {setTable}/>
            
        </>
    )
}

export default App;