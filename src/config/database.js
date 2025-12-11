// Configuração do SQLite3 e função helper para executar queries com Promises
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, '..', '..', 'db', 'database.sqlite');


export async function openDb() {
const db = await open({
filename: DB_PATH,
driver: sqlite3.Database
});


// Cria a tabela `endereco` caso não exista (modelo exigido)
await db.exec(`
CREATE TABLE IF NOT EXISTS endereco (
id INTEGER PRIMARY KEY AUTOINCREMENT,
rua TEXT NOT NULL,
numero INTEGER NOT NULL,
bairro TEXT NOT NULL,
cidade TEXT NOT NULL,
estado TEXT NOT NULL
);
`);


return db;
}