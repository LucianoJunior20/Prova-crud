import { openDb } from '../config/database.js';


export default class EnderecoRepository {
constructor() {}


async findAll() {
const db = await openDb();
const rows = await db.all('SELECT * FROM endereco');
await db.close();
return rows;
}


async findById(id) {
const db = await openDb();
const row = await db.get('SELECT * FROM endereco WHERE id = ?', id);
await db.close();
return row;
}


async create(endereco) {
const db = await openDb();
const result = await db.run(
`INSERT INTO endereco (rua, numero, bairro, cidade, estado) VALUES (?, ?, ?, ?, ?)`,
endereco.rua,
endereco.numero,
endereco.bairro,
endereco.cidade,
endereco.estado
);
const created = await db.get('SELECT * FROM endereco WHERE id = ?', result.lastID);
await db.close();
return created;
}


async update(id, endereco) {
const db = await openDb();
await db.run(
`UPDATE endereco SET rua = ?, numero = ?, bairro = ?, cidade = ?, estado = ? WHERE id = ?`,
endereco.rua,
endereco.numero,
endereco.bairro,
endereco.cidade,
endereco.estado,
id
);
const updated = await db.get('SELECT * FROM endereco WHERE id = ?', id);
await db.close();
return updated;
}


async delete(id) {
const db = await openDb();
const row = await db.get('SELECT * FROM endereco WHERE id = ?', id);
if (!row) {
await db.close();
return null;
}
await db.run('DELETE FROM endereco WHERE id = ?', id);
await db.close();
return row;
}
}