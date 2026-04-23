# Ecommerce Backend API

A mini e-commerce backend built with plain Node.js and MySQL.

## Tech Stack
- Node.js (native `http` module)
- MySQL
- JWT authentication
- bcrypt password hashing

## Setup
1. Install dependencies:
   - `npm install`
2. Update `.env` values as needed (ensure DB user has database create privileges on first run).
3. Start the server:
   - `npm start`

On startup, the app will:
- create the database from `DB_NAME` if it does not exist
- execute `db/schema.sql` to ensure required tables exist

## Environment Variables
- `PORT`
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `JWT_SECRET`

## API Flow
1. Create roles using `POST /role`
   - allowed values: `user`, `admin`
2. Create users using `POST /signup`
3. Login using `POST /login` to receive a JWT token
4. Use the token in `AUTHORIZATION` header for protected routes

## Endpoints
### POST /role
Create a role.

### POST /signup
Create a user.

### POST /login
Login and receive a JWT token.

### POST /order
Create an order for the authenticated user.

### GET /orders
Get orders for the authenticated user.

### GET /admin/orders
Get all orders grouped by username. Admin only.

### PUT /admin/order/:orderId
Update order status. Admin only.

### GET /admin/orders/summary
Get total order amount per user. Admin only.

## Notes
- Non-admin access to admin routes returns `402 Forbidden` as required by the specification.
- Unauthorized access returns `401 Unauthorized`.
- The project includes a `/health` route for local smoke checks.
