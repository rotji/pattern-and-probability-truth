import { Router } from 'express';
import { engineRun } from '../controllers/engineController';

const router = Router();

router.post('/run', engineRun);

export default router;
