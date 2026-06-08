# Приложение для приёма заказов на доставку

## Стек технологий

- **Backend**: ASP.NET 9 (Minimal API)
- **Frontend**: React + Vite
- **ORM**: Entity Framework Core 9
- **База данных**: SQLite

## Запуск проекта

### Требования

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js 18+](https://nodejs.org/)

### Backend

```bash
cd backend
dotnet run
```

API будет доступно на `http://localhost:5286`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Приложение откроется на `http://localhost:5174`.

## API

| Метод | Маршрут | Описание |
|-------|---------|----------|
| GET | `/api/orders` | Список всех заказов |
| GET | `/api/orders/{id}` | Заказ по ID |
| POST | `/api/orders` | Создать заказ |

### Тело запроса POST `/api/orders`

```json
{
  "senderCity": "Москва",
  "senderAddress": "ул. Ленина, 1",
  "recipientCity": "Санкт-Петербург",
  "recipientAddress": "Невский пр., 10",
  "weight": 2.5,
  "pickupDate": "2024-12-31"
}
```
