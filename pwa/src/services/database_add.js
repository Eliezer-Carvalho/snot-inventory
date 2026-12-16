import Database from "../hooks/database";

async function Database_Add (Linha, Local, Edifício, Sala, Quadro, Tabela) {
    

    try {

        //await Database.dados.clear ();

        const Dados = Tabela.map ((Registos) => ({

            id: Registos.id,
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
        console.error (error);
    }

}

export default Database_Add;