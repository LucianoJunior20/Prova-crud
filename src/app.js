import express from 'express';
import enderecoRoutes from './routes/enderecoRoutes.js';


const app = express();
app.use(express.json());


app.use('/api', enderecoRoutes);


app.use((req, res) => {
res.status(404).json({ message: 'Rota não encontrada' });
});


export default app;