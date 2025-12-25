# MVC учебный проект (Express + EJS + MongoDB/Mongoose)

## 1) Установка
```bash
cd mvc-ecommerce-project
npm i
cp .env.example .env
```

## 2) Запуск MongoDB
- Локально: запустите службу MongoDB или Docker контейнер.
- Проверьте переменную `MONGODB_URI` в `.env`.

## 3) Запуск приложения
```bash
npm run dev
# или
npm start
```

Откройте в браузере:
- http://localhost:3000/

## 4) Основные маршруты CRUD (User)
- GET    /users            — список пользователей (JSON)
- POST   /users            — создать пользователя (JSON)
- PUT    /users/:id        — обновить пользователя (JSON)
- DELETE /users/:id        — удалить пользователя (JSON)

Дополнительно (страницы):
- GET /users/page/list     — список пользователей (HTML)
- GET /users/page/new      — форма создания (HTML)
- GET /users/page/edit/:id — форма редактирования (HTML)

## 5) Примеры запросов Postman / curl

### Создать пользователя
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"ivan@example.com","name":"Иван","role":"customer"}'
```

### Получить всех
```bash
curl http://localhost:3000/users
```

### Обновить
```bash
curl -X PUT http://localhost:3000/users/<id> \
  -H "Content-Type: application/json" \
  -d '{"name":"Иван Петров"}'
```

### Удалить
```bash
curl -X DELETE http://localhost:3000/users/<id>
```

## 6) Структура
См. папку `src/`:
- `models/` — модели Mongoose
- `controllers/` — контроллеры (логика обработки запросов)
- `routes/` — маршруты
- `views/` — HTML/EJS шаблоны
- `app.js` — точка входа (Express, конфигурация MVC)