import { Client, TablesDB, Databases } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;

export const test = async () => {
    const client = new Client();

    client
        .setEndpoint("https://sgp.cloud.appwrite.io/v1")
        .setProject(PROJECT_ID);


    const table = new TablesDB(client);

    const result = await table.listRows({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
    });

    console.log(result);
};
