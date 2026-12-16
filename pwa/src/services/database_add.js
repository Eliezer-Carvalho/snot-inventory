import Database from "../hooks/database";

async function Database_Add (Linha, Local, Edifício, Sala, Quadro, Tabela) {
    

    try {

        const Dados = Tabela.map ((Registos) => ({

            id: Registos.id,
            linha: Linha,
            local: Local,
            edificio: Edifício,
            sala: Sala,
            quadro: Quadro,

            dispositivo: Tabela.dispositivo,
            fila: Tabela.fila,
            posição: Tabela.posição,
            estado: Tabela.estado,
            tipo: Tabela.tipo,
            marca: Tabela.marca,
            corrente_nom: Tabela.corrente_nom
        }))

        await Database.transaction("rw", Database.dados, async () => {
            await Database.dados.bulkAdd (Dados)
        })
    }

    catch (error) {
        console.error (error);
    }

}

export default Database_Add;