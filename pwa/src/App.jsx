import { useState } from "react";

import Input from "./components/Inputs/Input";



function App () {

    // Estados para armazenar os valores fornecidos pelo utilizador
    const [linha, setLinha] = useState ("");
    const [local, setLocal] = useState ("");
    const [edificio, setEdificio] = useState ("");
    const [sala, setSala] = useState ("");
    const [quadros, setQuadros] = useState ("")
    
    const [dispositivos, setDispositivos] = useState ("")
    const [fila, setFila] = useState ("")
    const [pos, setPos] = useState ("")
    


    return (
        <>
            <Input label = "Linha" setValor = {setLinha}/>
            <Input label = "Local" setValor = {setLocal}/>
            <Input label = "Edifício" setValor = {setEdificio}/>
            <Input label = "Sala" setValor = {setSala}/>

            
        </>
    )
}

export default App;