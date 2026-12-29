# CRM — управление клиентами

Учебный проект: CRM-система с REST API на Node.js и фронтендом на чистом JavaScript.

## Демо

- Фронтенд (Vercel): [https://frontend-pro-crm-frontend.vercel.app](https://frontend-pro-crm-frontend.vercel.app)
- API (Render): [https://crm-backend-huxo.onrender.com/api/clients](https://crm-backend-huxo.onrender.com/api/clients)

## Макет

[Figma — CRM](https://www.figma.com/design/UHtuacfzjDnA5pdJLeidLr/CRM?node-id=211-746)

## Архитектура

- `crm-backend/` — REST API на Node.js (чистый `http.createServer`), хранилище `db.json`
- `crm-frontend/` — статический фронтенд: HTML, CSS, JavaScript (без сборщика)

## Стек

- **Backend**: Node.js, `http`, `fs`, Jest
- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Choices, Tippy.js, Inputmask
- **API**: REST, JSON, CORS

## Функциональность

- CRUD клиентов: создание, чтение, обновление, удаление
- Поиск по имени, фамилии, отчеству и контактам
- Сортировка по ID, ФИО, дате создания, дате изменения
- Валидация полей, маски для телефона/email/VK/Facebook
- Модальные окна, тултипы, кастомные селекты

## Запуск локально

### Backend

```bash
cd crm-backend
node index.js
```

API: `http://localhost:3000/api/clients`

### Frontend

Откройте `crm-frontend/index.html` в браузере или используйте Live Server.

## Тесты

```bash
cd crm-backend
npm test
```

## Примечания

- **Render Free Tier**: сервис засыпает после 15 минут простоя, пробуждение ~1 минута. При первом открытии демо может быть задержка.
- **Данные**: `db.json` на Render эфемерен — изменения теряются при засыпании/пробуждении. Демо сохраняет данные только в рамках сессии.
- **CORS**: бэкенд разрешает все источники (`Access-Control-Allow-Origin: *`), фронтенд Vercel обращается напрямую.

## Автор

[nik777taurus](https://github.com/nik777taurus)
