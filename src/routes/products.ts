import { Router, Application } from 'express';
import ProductsController from '../controllers/productsController';

const router = Router();
const productsController = new ProductsController();

export function setProductsRoutes(app: Application)  {
    app.use('/api/products', router);
    
    router.get('/', productsController.getAllProducts.bind(productsController));
    router.get('/:id', productsController.getProductById.bind(productsController));
    router.post('/', productsController.createProduct.bind(productsController));
}