## 1. Сервис

- [x] 1.1 Исправить логику `deleteCard` в `server/services/cards.service.ts`: сравнить длины массива до и после фильтрации, вернуть `true` если карточка найдена и удалена

## 2. Контроллер

- [ ] 2.1 Изменить контроллер `del` в `server/controllers/cards.controller.ts`: читать `req.params.id` вместо `req.query.id`, возвращать JSON-ответ `{ error: "Card not found" }` со статусом 404

## 3. Роутер

- [x] 3.1 Изменить маршрут удаления в `server/routes/cards.router.ts`: `DELETE /cards/:id` вместо `DELETE /cards`

## 4. Middleware и обработчики

- [x] 4.1 Подключить `express.json()` в `server/index.ts` до подключения роутера
- [x] 4.2 Добавить обработчик 404 для неизвестных маршрутов в `server/index.ts`: возвращать JSON `{ error: "Not found" }` со статусом 404, после роутов, но до error-middleware
- [x] 4.3 Добавить обработчик ошибок 500 в `server/index.ts`: middleware с четырьмя параметрами `(err, req, res, next)`, возвращать JSON `{ error: "Internal server error" }` со статусом 500, строго в конце
