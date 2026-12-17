import { useState } from "react";

import Input from "../components/Inputs/Input";
import Inputs_Table from "../components/Inputs_Table/Inputs_Table";
import Button from "../components/Button_Save/Button";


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
                "fila": "",
                "posição": "",
                "estado": "Ligado",
                "tipo": "",
                "marca": "",
                "corrente_nom": ""
            }
        ]
    )
    
    return (
        <>
            <Button 
                setLinha = {setLinha} Linha = {linha} 
                setLocal = {setLocal} Local = {local}
                setEdifício = {setEdificio} Edifício = {edificio}
                setSala = {setSala} Sala = {sala}
                setQuadro = {setQuadro} Quadro = {quadro}
                setTabela = {setTable} Tabela = {table}
            />

            <Input label = "Linha" valor = {linha} setValor = {setLinha}/>
            <Input label = "Local" valor = {local} setValor = {setLocal}/>
            <Input label = "Edifício" valor = {edificio} setValor = {setEdificio}/>
            <Input label = "Sala" valor = {sala} setValor = {setSala}/>
            <Input label = "Quadro" valor = {quadro} setValor = {setQuadro}/>

            <Inputs_Table table = {table} setTable = {setTable}/>
            
        </>
    )
}

export default App;