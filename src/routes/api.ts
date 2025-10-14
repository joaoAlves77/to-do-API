import { Router } from 'express';

import * as TodoController from '../controllers/todo-controller';

const router = Router();

router.get('/todos', TodoController.all);
router.post('/todos', TodoController.add);
router.put('/todos/:id', TodoController.update);
router.delete('/todos/:id', TodoController.remove);

export default router;