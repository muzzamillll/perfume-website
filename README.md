# Fayah Store Backend

Simple Express backend for the Fayah Fragrances storefront.

## Local setup

1. Open terminal in `c:\Users\HP\Desktop\fayah-store`
2. Run `npm install`
3. Run `npm run dev` to start the server on port 1080

## API endpoints

- `GET /api/health` — health check
- `GET /api/products` — get product list
- `GET /api/orders` — list orders
- `POST /api/orders` — submit a new order

## Deployment

- Build Docker image: `docker build -t fayah-store .`
- Run container: `docker run -p 4000:4000 fayah-store`

## Deploy with Fly.io

### Install `flyctl`

Follow the instructions at https://fly.io/docs/hands-on/install-flyctl/

### Launch and deploy

1. `cd c:\Users\HP\Desktop\fayah-store`
2. `flyctl launch --name fayah-store --region lhr --no-deploy`
3. If Fly creates a new `fly.toml`, keep it and replace its contents with the provided `fly.toml`.
4. `flyctl deploy`

### Notes

- The app listens on `PORT=4000` and Fly routes traffic to that port.
- Orders are stored locally in `data/orders.json` inside the container.

> For production persistence, use a managed database instead of filesystem storage.
