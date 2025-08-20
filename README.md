# Flower E-commerce Application

Welcome to the Flower E-commerce Application! This project is designed to provide a seamless online shopping experience for flower enthusiasts. Below you will find information on how to set up and use the application.

## Features

- Browse a variety of flower products
- Add products to your shopping cart
- Manage your cart and place orders
- View order history

## Technologies Used

- TypeScript
- Express.js
- Node.js

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/flower-ecommerce-app.git
   ```

2. Navigate to the project directory:
   ```
   cd flower-ecommerce-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

To start the application, run the following command:
```
npm start
```

The application will be available at `http://localhost:3000`.

### API Endpoints

- **Products**
  - `GET /api/products` - Retrieve all products
  - `GET /api/products/:id` - Retrieve a product by ID
  - `POST /api/products` - Create a new product

- **Cart**
  - `GET /api/cart` - Retrieve the current user's cart
  - `POST /api/cart` - Add a product to the cart
  - `DELETE /api/cart/:id` - Remove a product from the cart

- **Orders**
  - `POST /api/orders` - Create a new order
  - `GET /api/orders/:id` - Retrieve an order by ID
  - `GET /api/orders` - Retrieve all orders

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for details.