# Inventory API (Node.js + Express + MongoDB)

## 1) Chuc nang da lam

- Tao Product va tao Inventory tu dong cung luc
- Get all inventories (co populate product)
- Get inventory theo id (co populate product)
- Add stock (`POST /api/inventories/add-stock`)
- Remove stock (`POST /api/inventories/remove-stock`)
- Reservation (`POST /api/inventories/reservation`)
- Sold (`POST /api/inventories/sold`)

## 2) Cai dat

```bash
npm install
```

Tao file `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/inventory_db
```

Chay dev:

```bash
npm run dev
```

## 3) API list

### Tao product (tu dong tao inventory)

`POST /api/products`

Body:

```json
{
  "name": "Iphone 16",
  "sku": "IP16-001",
  "price": 25000000
}
```

### Get all inventory

`GET /api/inventories`

### Get inventory by id

`GET /api/inventories/:id`

### Add stock

`POST /api/inventories/add-stock`

Body:

```json
{
  "product": "<productId>",
  "quantity": 100
}
```

### Remove stock

`POST /api/inventories/remove-stock`

Body:

```json
{
  "product": "<productId>",
  "quantity": 10
}
```

### Reservation

`POST /api/inventories/reservation`

Body:

```json
{
  "product": "<productId>",
  "quantity": 20
}
```

### Sold

`POST /api/inventories/sold`

Body:

```json
{
  "product": "<productId>",
  "quantity": 5
}
```

## 4) Git

```bash
git add .
git commit -m "feat: implement inventory APIs with product auto-inventory"
```

Neu chua co repo:

```bash
git init
git add .
git commit -m "init inventory api"
```

## 5) Postman + file Word

- Da tao collection o `postman/Inventory-API.postman_collection.json`
- Mo collection trong Postman va chay theo thu tu:
  1. Create Product
  2. Add Stock
  3. Remove Stock
  4. Reservation
  5. Sold
  6. Get All Inventories
  7. Get Inventory By Id
- Mau bao cao de dan hinh o `docs/BaoCao_Postman.md` (copy sang Word de nop)
