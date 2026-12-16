import { useState } from "react";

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
                "fila": 0,
                "posição": 0,
                "estado": "",
                "tipo": "",
                "marca": "",
                "corrente_nom": ""
            }
        ])
    }


    const Remove_Linhas = (id) => {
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
                <label className = "Inputs_Table_Label"> Quadros e Dispositivos </label>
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
                                        value = {table.dispositivo} 
                                        onChange = {(event) => setTable (prev => ({
                                            ...prev,
                                            dispositivo: event.target.value
                                        }))}
                                    /> 
                                </td>

                                <td> 
                                    <input 
                                        type = "number" 
                                        value = {table.fila} 
                                        onChange = {(event) => setTable (prev => ({
                                            ...prev,
                                            fila: event.target.value
                                        }))}
                                    /> 
                                </td>

                                <td> 
                                    <input 
                                        type = "number" 
                                        value = {table.posição} 
                                        onChange = {(event) => setTable (prev => ({
                                            ...prev,
                                            posição: event.target.value
                                        }))}
                                        /> 
                                </td>

                                <td>
                                    <select 
                                        onChange = {(event) => setTable (prev => prev.map (item => 
                                            item.id === linha.id
                                                ? {...item, estado: event.target.value} 
                                                : item
                                        ))}
                                    > {/* Se já houver o item ('item.id === linha.id') copia tudo o item já existente e só muda o estado, se não, mete tudo do item */}
                                        
                                        <option value = {table.estado}>
                                            Ligado
                                        </option>
                                        <option value = {table.estado}>
                                            Desligado
                                        </option>
                                    </select>
                                </td>

                                <td>
                                    <input
                                        type = "text"
                                        value = {table.tipo}
                                        onChange = {(event) => setTable (prev => ({
                                            ...prev,
                                            tipo: event.target.value
                                        }))}
                                    /> 
                                </td>
                                
                                <td>
                                    <input
                                        type = "text"
                                        value = {table.marca}
                                        onChange = {(event) => setTable (prev => ({
                                            ...prev, 
                                            marca: event.target.value
                                        }))}
                                    />
                                </td>

                                <td>
                                    <input
                                        type = "number"
                                        value = {table.corrente_nom}
                                        onChange = {(event) => setTable (prev => ({
                                            ...prev,
                                            corrente_nom: event.target.value
                                        }))}
                                    />
                                </td>

                                <td>
                                    <button type = "button" onClick = {() => Remove_Linhas (linha.id)}> 

                                    </button>
                                </td>
                            
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        
            <div className = "Inputs_Table_AddButton_Div">

                <button type = "button" onClick = {() => Add_Linhas (setTable)}> 
                    Adicionar Dispositivo 
                </button>
                    
            </div>


        </div>
    )
}

export default Inputs_Table