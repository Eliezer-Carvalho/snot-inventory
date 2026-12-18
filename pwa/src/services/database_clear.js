
import Database from "../hooks/database";

async function Database_Clear () {

    try {
        
        const Dados = await Database.dados.toArray ();
        if (Dados.length === 0) {
            throw new Error ("ERRO! Não há dados na base de dados para serem limpos!")
        }

        await Database.dados.clear ()
    
        return {
            "success": true,
            "message": "Database limpa com sucesso!"
        }
    }
    catch (error) {
        return {
            "success": false,
            "message": error.message
        }
    }
}

export default Database_Clear;