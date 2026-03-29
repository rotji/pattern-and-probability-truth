import express from 'express';
import cors from 'cors';

import engineRoutes from './routes/engineRoutes';

const app = express();
app.use(cors());
const port = process.env.PORT || 4000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Pattern & Probability Truth Engine Backend Running');
});

// Mount engine routes
app.use('/engine', engineRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
