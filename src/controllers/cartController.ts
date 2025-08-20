export class CartController {
    private cart: any; // This will hold the cart data, replace 'any' with the appropriate type later

    constructor() {
        this.cart = [];
    }

    getCart(req: any, res: any) {
        res.json(this.cart);
    }

    addToCart(req: any, res: any) {
        const item = req.body; // Assuming item details are sent in the request body
        this.cart.push(item);
        res.status(201).json(item);
    }

    removeFromCart(req: any, res: any) {
        const itemId = req.params.id; // Assuming the item ID is sent as a URL parameter
        this.cart = this.cart.filter((item: any) => item.id !== itemId);
        res.status(204).send();
    }
}