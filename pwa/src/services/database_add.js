import Database from "../hooks/database";

async function Database_Add (Linha, Local, Edifício, Sala, Quadro, Tabela) {
    
    try {

        // Algumas informações
        const timestamp = new Date ();
        const is_online = navigator.onLine ? "true" : "false";


        // Formato de Dados que vai entrar na Base de Dados
        const Dados = Tabela.map ((Registos) => ({
            
            id: Registos.id,
            data: timestamp.toLocaleString ("pt-PT"),
            online: is_online,
            linha: Linha,
            local: Local,
            edificio: Edifício,
            sala: Sala,
            quadro: Quadro,

            dispositivo: Registos.dispositivo,
            fila: Registos.fila,
            posição: Registos.posição,
            estado: Registos.estado,
            tipo: Registos.tipo,
            marca: Registos.marca,
            corrente_nom: Registos.corrente_nom
        
        }))

        console.log (Dados)

        // Validações dos Dados Vazios
        for (const Registo of Dados) {
            for (const [Campo, Valor] of Object.entries (Registo)) {

                if (Valor === null || Valor === undefined || Valor === "") {
                    throw new Error ("ERRO! Existem cabeçalhos vazios!")
                }
            }
        }

        // Adicionar à Base de Dados
        await Database.transaction("rw", Database.dados, async () => {
            await Database.dados.bulkAdd (Dados)
        })

        //const teste = await Database.dados.toArray ();
        //console.table (Dados);

        return {
            "success": true,
            "message": "Dados guardados na base de dados local!"
        }
    }

    catch (error) {
        return {
            "success": false,
            "message": error.message
        }
    }

}

export default Database_Add;