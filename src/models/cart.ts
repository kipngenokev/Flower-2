export class Cart {
    id: string;
    userId: string;
    items: Array<{ productId: string; quantity: number }>;

    constructor(id: string, userId: string, items: Array<{ productId: string; quantity: number }> = []) {
        this.id = id;
        this.userId = userId;
        this.items = items;
    }

    addItem(productId: string, quantity: number) {
        const existingItem = this.items.find(item => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ productId, quantity });
        }
    }

    removeItem(productId: string) {
        this.items = this.items.filter(item => item.productId !== productId);
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
}