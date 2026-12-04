import { Router } from 'express';
import multer from 'multer';

import Categorycontroller from './app/controllers/Categorycontroller.js';
import OrderController from './app/controllers/OrderController.js';
import ProductsController from './app/controllers/ProductsController.js';
import SessionController from './app/controllers/SessionController.js';
import UserController from './app/controllers/UserController.js';

import adminMiddlewares from './app/Middlewares/admin.js';
import authMiddlewares from './app/Middlewares/auth.js';
import multerconfig from './config/multer.cjs';

const routes = new Router();

const upload = multer(multerconfig);

routes.post('/users', UserController.store);
routes.post('/sessions', SessionController.store);

routes.use(authMiddlewares);
routes.post(
  '/products',
  adminMiddlewares,
  upload.single('file'),
  ProductsController.store,
);
routes.put(
  '/products/:id',
  adminMiddlewares,
  upload.single('file'),
  ProductsController.update,
);
routes.get('/products', ProductsController.index);

routes.post(
  '/categories',
  adminMiddlewares,
  upload.single('file'),
  Categorycontroller.store,
);
routes.put(
  '/categories/:id',
  adminMiddlewares,
  upload.single('file'),
  Categorycontroller.update,
);
routes.get('/categories', Categorycontroller.index);

routes.post('/orders', OrderController.store);
routes.get('/orders', OrderController.index);
routes.put('/orders/:id', adminMiddlewares, OrderController.update);

export default routes;
