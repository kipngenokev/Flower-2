export class OrdersController {
    private orders: any[] = []; // This will hold the orders temporarily

    public createOrder(req: any, res: any): void {
        const newOrder = req.body;
        this.orders.push(newOrder);
        res.status(201).json(newOrder);
    }

    public getOrderById(req: any, res: any): void {
        const orderId = req.params.id;
        const order = this.orders.find(o => o.id === orderId);
        if (order) {
            res.status(200).json(order);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    }

    public getAllOrders(req: any, res: any): void {
        res.status(200).json(this.orders);
    }
}