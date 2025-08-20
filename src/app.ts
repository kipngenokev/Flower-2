import express from 'express';
import { setProductsRoutes } from './routes/products';
import setCartRoutes  from './routes/cart';
import { setOrdersRoutes } from './routes/orders';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setProductsRoutes(app);
setCartRoutes(app);
setOrdersRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
