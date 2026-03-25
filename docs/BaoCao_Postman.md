# BAO CAO CHAY POSTMAN - INVENTORY API

## Thong tin sinh vien

- Ho va ten:
- MSSV:
- Lop:
- Ngay thuc hien:

## 1) Tao Product (tu dong tao Inventory)

- Endpoint: `POST /api/products`
- Request body:

```json
{
  "name": "Iphone 16",
  "sku": "IP16-001",
  "price": 25000000
}
```

- Anh ket qua Postman: (dan hinh vao day)

## 2) Add Stock

- Endpoint: `POST /api/inventories/add-stock`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 100
}
```

- Anh ket qua Postman: (dan hinh vao day)

## 3) Remove Stock

- Endpoint: `POST /api/inventories/remove-stock`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 10
}
```

- Anh ket qua Postman: (dan hinh vao day)

## 4) Reservation

- Endpoint: `POST /api/inventories/reservation`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 20
}
```

- Anh ket qua Postman: (dan hinh vao day)

## 5) Sold

- Endpoint: `POST /api/inventories/sold`
- Request body:

```json
{
  "product": "<productId>",
  "quantity": 5
}
```

- Anh ket qua Postman: (dan hinh vao day)

## 6) Get All Inventories (join Product)

- Endpoint: `GET /api/inventories`
- Anh ket qua Postman: (dan hinh vao day)

## 7) Get Inventory By Id (join Product)

- Endpoint: `GET /api/inventories/:id`
- Anh ket qua Postman: (dan hinh vao day)

## Ket luan

- He thong hoat dong dung theo yeu cau bai toan ton kho.