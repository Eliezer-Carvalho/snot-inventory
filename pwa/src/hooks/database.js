import Dexie from "dexie"

const Database = new Dexie ("snot-inventory");
Database.version (1).stores ({

    dados: "id, linha, local, edificio, sala, quadro, dispositivo, fila, posição, estado, tipo, marca, corrente_nom"
});

Database.version (2).stores ({

    dados: "id, data, online, linha, local, edificio, sala, quadro, dispositivo, fila, posição, estado, tipo, marca, corrente_nom"
    
}).upgrade (async (Transaction) => {
    await Transaction.table ("dados").clear ();
})


export default Database;