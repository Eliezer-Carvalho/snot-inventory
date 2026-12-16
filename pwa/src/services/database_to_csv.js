import Database from "../hooks/database";
import Papa from "papaparse";


async function Database_To_CSV () {

    const Dados = await Database.dados.toArray ();

    const CSV = Papa.unparse (Dados, { // papa.parse (CSV -> js) || papa.unparse (JS -> CSV )
        header: true, // Inclui Nome das Colunas
        delimiter: ";", // Separa os valores por ;
        escapeFormulae: true // Protege contra fórmulas do Excel
    });

    // Cria um ficheiro local em memória
    const Blob_CSV = new Blob (["\uFEFF", CSV], {
        type: "text/csv;charset=utf-8;"
    });

    // Cria um URL temporário
    const URL_CSV = URL.createObjectURL (Blob_CSV);

    // Download
    const Link = document.createElement ("a");

    Link.href = URL_CSV;
    Link.download = "snot-inventory.csv";

    document.body.appendChild (Link);
    Link.click ();
    Link.remove ();

    setTimeout (() => URL.revokeObjectURL(URL_CSV), 1000);
}

export default Database_To_CSV;