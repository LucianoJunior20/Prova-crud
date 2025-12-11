import EnderecoService from '../services/enderecoService.js';


const service = new EnderecoService();


export default class EnderecoController {
static async listar(req, res) {
try {
const dados = await service.listar();
return res.status(200).json(dados);
} catch (err) {
return res.status(500).json({ message: 'Erro interno', error: err.message });
}
}


static async buscarPorId(req, res) {
try {
const { id } = req.params;
const registro = await service.buscarPorId(id);
if (!registro) return res.status(404).json({ message: 'Não encontrado' });
return res.status(200).json(registro);
} catch (err) {
return res.status(500).json({ message: 'Erro interno', error: err.message });
}
}


static async criar(req, res) {
try {
const novo = await service.criar(req.body);
return res.status(201).json(novo);
} catch (err) {
return res.status(err.status || 500).json({ message: err.message });
}
}


static async atualizar(req, res) {
try {
const { id } = req.params;
const atualizado = await service.atualizar(id, req.body);
return res.status(200).json(atualizado);
} catch (err) {
return res.status(err.status || 500).json({ message: err.message });
}
}


static async remover(req, res) {
try {
const { id } = req.params;
await service.remover(id);
return res.status(204).send();
} catch (err) {
return res.status(err.status || 500).json({ message: err.message });
}
}
}