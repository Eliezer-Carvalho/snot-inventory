
import Database from "../hooks/database";
import Papa from "papaparse";


async function Database_To_CSV () {

    try {
        
        // Converter a Base de Dados para um Array e confirmar se há valores
        const Dados = await Database.dados.toArray ();
        if (Dados.length === 0) {
            throw new Error ("ERRO! A base de dados não tem nenhum valor!")
        }

        // Mudar o esquema para o csv ficar mais bonito

        const CSV = Papa.unparse ( // papa.parse (CSV -> js) || papa.unparse (JS -> CSV )
            Dados.map (Registos => ({
                "ID": Registos.id,
                "Data e Hora": Registos.data,
                "Estado de Rede": Registos.online,
                "Linha": Registos.linha,
                "Local": Registos.local,
                "Edifício": Registos.edificio,
                "Sala": Registos.sala,
                "Quadro": Registos.quadro,
                "Dispositivo": Registos.dispositivo,
                "Fila": Registos.fila,
                "Posição": Registos.posição,
                "Estado do Dispositivo": Registos.estado,
                "Tipo": Registos.tipo,
                "Marca": Registos.marca,
                "Corrente Nominal": Registos.corrente_nom
            })), 
            
            { 
                header: true, // Inclui Nome das Colunas
                delimiter: ";", // Separa os valores por ;
                escapeFormulae: true, // Protege contra fórmulas do Excel

                columns: ["id", "data", "online", "linha", "local", "edificio", "sala", "quadro", "dispositivo", "fila", "posição", "estado", "tipo", "marca", "corrente_nom"]
            }
        );

        // Cria um ficheiro local em memória
        const Blob_CSV = new Blob (["\uFEFF", CSV], {
            type: "text/csv;charset=utf-8;"
        });

        // Cria um URL temporário
        const URL_CSV = URL.createObjectURL (Blob_CSV);

        // Download
        const Link = document.createElement ("a");

        Link.href = URL_CSV;
        const data = new Date ().toISOString().slice(0, 19).replaceAll(":", "-");
        Link.download = `${data}.csv`;

        document.body.appendChild (Link);
        Link.click ();
        Link.remove ();

        setTimeout (() => URL.revokeObjectURL(URL_CSV), 1000);
    
        return {
            "success": true,
            "message": `Ficheiro ${data}.csv descarregado com sucesso!`
        }
    
    }

    catch (error) {
        return {
            "success": false,
            "message": error.message
        }
    }

}

export default Database_To_CSV;