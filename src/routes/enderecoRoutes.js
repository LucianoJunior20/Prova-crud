import { Router } from 'express';
import EnderecoController from '../controllers/enderecoController.js';


const router = Router();



router.get('/enderecos', EnderecoController.listar);
router.get('/enderecos/:id', EnderecoController.buscarPorId);
router.post('/enderecos', EnderecoController.criar);
router.put('/enderecos/:id', EnderecoController.atualizar);
router.delete('/enderecos/:id', EnderecoController.remover);


export default router;