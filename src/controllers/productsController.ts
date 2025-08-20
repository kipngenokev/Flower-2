export class ProductsController {
    private products: any[] = []; // This will hold the products data

    public getAllProducts(req: any, res: any): void {
        res.json(this.products);
    }

    public getProductById(req: any, res: any): void {
        const productId = req.params.id;
        const product = this.products.find(p => p.id === productId);
        if (product) {
            res.json(product);
        } else {
            res.status(404).send('Product not found');
        }
    }

    public createProduct(req: any, res: any): void {
        const newProduct = req.body;
        this.products.push(newProduct);
        res.status(201).json(newProduct);
    }
}