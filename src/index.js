import userRoutes from './routes/user.routes.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'School API running' }));
app.use('/api/users', userRoutes);
export default app;