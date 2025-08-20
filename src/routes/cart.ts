import { Router,Application } from 'express';
import CartController from '../controllers/cartController';

const router = Router();
const cartController = new CartController();

router.get('/', cartController.getCart.bind(cartController));
router.post('/add', cartController.addToCart.bind(cartController));
router.delete('/remove/:itemId', cartController.removeFromCart.bind(cartController));

export default function setCartRoutes(app : Application ) {
    app.use('/api/cart', router);
}