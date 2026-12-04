import express from 'express';
import filesRoutesConfig from './config/filesRoutes.cjs';
import routes from './routes.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/products-file', filesRoutesConfig);
app.use('/category-file', filesRoutesConfig);

app.use(routes);

export default app;
