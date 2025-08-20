export class Order {
    id: string;
    userId: string;
    productIds: string[];
    totalAmount: number;

    constructor(id: string, userId: string, productIds: string[], totalAmount: number) {
        this.id = id;
        this.userId = userId;
        this.productIds = productIds;
        this.totalAmount = totalAmount;
    }
}