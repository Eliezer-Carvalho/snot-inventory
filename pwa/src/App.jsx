import { useState } from "react";

import Input from "./components/Input";



function App () {

    // Estados para armazenar os valores fornecidos pelo utilizador
    const [linha, setLinha] = useState ("")
    const [local, setLocal] = useState ("")
    const [edificio, setEdificio] = useState ("")
    const [sala, setSala] = useState ("")
    






    return (
        <Input/>
    )
}

export default App;