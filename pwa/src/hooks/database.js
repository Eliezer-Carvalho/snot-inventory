import Dexie from "dexie"

const Database = new Dexie ("snot-inventory");
Database.version (1).stores ({

    dados: "id, linha, local, edificio, sala, quadro, dispositivo, fila, posição, estado, tipo, marca, corrente_nom"
})

export default Database;