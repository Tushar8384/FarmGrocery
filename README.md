# Farm Grocery (Frontend + Backend)

This repository contains:
- Frontend: `client/client` (React + Vite)
- Backend: `farmgrocery/farmgrocery` (Spring Boot)

## Project Structure
- `client/client` -> Web frontend
- `farmgrocery/farmgrocery` -> REST API backend

## Prerequisites
- Node.js 18+
- Java 21
- Maven 3.9+
- MySQL 8+

## Backend Setup (`farmgrocery/farmgrocery`)
Create `.env` at `farmgrocery/farmgrocery/.env`:

```env
DB_URL=jdbc:mysql://localhost:3306/farmgrocery_db
DB_USERNAME=root
DB_PASSWORD=your_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
SELLER_EMAIL=admin@example.com
SELLER_PASSWORD=your_seller_password
STRIPE_SECRET_KEY=your_stripe_secret
FRONTEND_URL=http://localhost:5173

cd farmgrocery/farmgrocery
mvn spring-boot:run


Backend URL: http://localhost:8080

Frontend Setup (client/client)
Create .env.local:

VITE_BACKEND_URL=http://localhost:8080
Run:

cd client/client
npm install
npm run dev
Frontend URL: http://localhost:5173
