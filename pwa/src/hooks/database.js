import Dexie from "dexie"

const Database = new Dexie ("snot-inventory");

Database.version (1).stores ({

    linha: ""


})