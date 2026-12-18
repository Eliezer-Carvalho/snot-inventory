import { useState } from "react";

import {Trash, CirclePlus} from "lucide-react"

import "./Inputs_Table.css"


function Inputs_Table ({table, setTable}) {

    
    const Add_Linhas = () => {
        /*
            Para adicionar linhas ao que já existe, é só recuperar o que já existe e adicionar um novo id.
            
            Pontos Importantes:
                1. '...prev' corresponde a previous, vai buscar todos os ids anteriores.
        */    
        setTable (prev => [
            ...prev,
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
        ])
    }


    const Remover_Linhas = (id) => {
        /* 
            Para remover uma linha, temos de receber o id da linha a eliminar e depois é seguir a mesma lógica de adicionar linha. Recuperamos o que já existe MENOS a linha que não queremos mais. 
        
            Pontos Importantes
                1. '.filter' filtra uma lista. 'row =>' é como se fosse 'for row in prev'
        */
        setTable (prev => prev.filter (row => row.id != id))
    }




    return (
        
        <div className = "Inputs_Table_Div">
            
            <div className = "Inputs_Table_Lable_Div"> 
                <label className = "Inputs_Table_Label"> Dispositivos </label>
            </div>

            <div className = "Inputs_Table_Table_Div">
                <table className = "Inputs_Table_Table">
                    
                    {/* Títulos */}
                    <thead>
                        <tr>
                            <th> Dispositivo </th>
                            <th> Fila </th>
                            <th> Posição </th>
                            <th> Estado </th>
                            <th> Tipo </th>
                            <th> Marca </th>
                            <th> Corrente Nominal </th>
                        </tr>
                    </thead>

                    <tbody>
                        {table.map (linha => (
                            <tr key = {linha.id}>
                                
                                <td> 
                                    <input 
                                        type = "text" 
                                        value = {linha.dispositivo} 
                                        onChange = {(event) => setTable (prev => prev.map (item => 
                                            item.id === linha.id
                                                ? {...item, dispositivo: event.target.value}
                                                : item
                                        ))}
                                    /> {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda o dispositivo, se não, mete tudo do item */}
                                </td>

                                <td> 
                                    <input 
                                        type = "number" 
                                        value = {linha.fila} 
                                        onChange= {(event) => setTable (prev => prev.map (item => 
                                            item.id === linha.id
                                            ? {...item, fila: event.target.value}
                                            : item
                                        ))}
                                    /> {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda a fila, se não, mete tudo do item */}
                                </td>

                                <td> 
                                    <input 
                                        type = "number" 
                                        value = {linha.posição} 
                                        onChange = {(event) => setTable (prev => prev.map (item => 
                                            item.id === linha.id
                                            ? {...item, posição: event.target.value}
                                            : item
                                        ))}
                                        /> {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda a posição, se não, mete tudo do item */}
                                </td>

                                <td>
                                    <select 
                                        onChange = {(event) => setTable (prev => prev.map (item => 
                                            item.id === linha.id
                                                ? {...item, estado: event.target.value} 
                                                : item
                                        ))}
                                    > {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda o estado, se não, mete tudo do item */}
                                        
                                        <option value = "Ligado">
                                            Ligado
                                        </option>
                                        <option value = "Desligado">
                                            Desligado
                                        </option>
                                    </select>
                                </td>

                                <td>
                                    <input
                                        type = "text"
                                        value = {linha.tipo}
                                        onChange = {(event) => setTable (prev => prev.map (item =>
                                            item.id === linha.id
                                            ? {...item, tipo: event.target.value}
                                            : item
                                        ))}
                                    /> {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda o tipo, se não, mete tudo do item */}
                                </td>
                                
                                <td>
                                    <input
                                        type = "text"
                                        value = {linha.marca}
                                        onChange = {(event) => setTable (prev => prev.map (item =>
                                            item.id === linha.id
                                            ? {...item, marca: event.target.value}
                                            : item
                                        ))}
                                    /> {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda a marca, se não, mete tudo do item */}
                                </td>

                                <td>
                                    <input
                                        type = "number"
                                        value = {linha.corrente_nom}
                                        onChange = {(event) => setTable (prev => prev.map (item =>
                                            item.id === linha.id
                                            ? {...item, corrente_nom: event.target.value}
                                            : item
                                        ))}
                                    /> {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda a corrente nominal, se não, mete tudo do item */}
                                </td>

                                <td>
                                    <button type = "button" onClick = {() => Remover_Linhas (linha.id)}> 
                                        <Trash size = {20}/>
                                    </button>
                                </td>
                            
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        
            <div className = "Inputs_Table_AddButton_Div">

                <button type = "button" onClick = {() => Add_Linhas (setTable)}> 
                    <CirclePlus size = {20} />
                     
                </button>
                    
            </div>


        </div>
    )
}

export default Inputs_Table