
import Database from "../hooks/database";

async function Database_Clear () {

    try {
        await Database.dados.clear ()
    }

    catch (error) {
        console.error (error);
    }

    return {
        "success": true,
        "message": "Database limpa com sucesso!"
    }
}

export default Database_Clear;