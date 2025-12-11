import EnderecoRepository from '../repository/enderecoRepository.js';


export default class EnderecoService {
constructor() {
this.repo = new EnderecoRepository();
}


async listar() {
return this.repo.findAll();
}


async buscarPorId(id) {
return this.repo.findById(id);
}


async criar(dados) {
// validações simples conforme esperado em sala (poderia ser mais detalhada)
const { rua, numero, bairro, cidade, estado } = dados;
if (!rua || !numero || !bairro || !cidade || !estado) {
const err = new Error('Todos os campos são obrigatórios.');
err.status = 400;
throw err;
}
return this.repo.create({ rua, numero, bairro, cidade, estado });
}


async atualizar(id, dados) {
const existe = await this.repo.findById(id);
if (!existe) {
const err = new Error('Endereço não encontrado.');
err.status = 404;
throw err;
}
const { rua, numero, bairro, cidade, estado } = dados;
if (!rua || !numero || !bairro || !cidade || !estado) {
const err = new Error('Todos os campos são obrigatórios.');
err.status = 400;
throw err;
}
return this.repo.update(id, { rua, numero, bairro, cidade, estado });
}


async remover(id) {
const removed = await this.repo.delete(id);
if (!removed) {
const err = new Error('Endereço não encontrado.');
err.status = 404;
throw err;
}
return removed;
}
}