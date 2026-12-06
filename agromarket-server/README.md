# AgroMarket API v1.1.0 — ЛР13
Node 22, PostgreSQL 16. docker compose up -d; npm ci; скопировать .env.example в .env, задать JWT_SECRET от 32 символов.
`npm run migrate -- db/migrations/001_base.sql` затем `npm run migrate -- db/migrations/013_orders.sql`, `npm run seed`, `npm start`. API: http://localhost:3000/api. Для тестов отдельная локальная agromarket_test, миграции и npm test. Render: DATABASE_URL, JWT_SECRET, CORS_ORIGINS. ИИ использован для подготовки кода и тестов.
