export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
}

export interface CartItem {
    productId: number;
    quantity: number;
}

export interface Cart {
    id: number;
    userId: number;
    items: CartItem[];
}

export interface Order {
    id: number;
    userId: number;
    productIds: number[];
    totalAmount: number;
}