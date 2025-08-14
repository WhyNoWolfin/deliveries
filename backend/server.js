require('module-alias/register');
require('dotenv').config();
const express = require('express');
const testRoutes = require('@routes/testRoutes');
const wModelRoutes = require('@routes/wModelRoutes');
const dataBase = require('@config/dataBase');
const app = express();
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000'
}));
app.use(express.json());

// Подключение маршрутов из файла
app.use('/test', testRoutes);
app.use('/api/models', wModelRoutes);

app.get('/', (req, res) => {
    res.send('Вы попали на сервер для поставок. Что вам нужно?')
});

const PORT = process.env.PORT || 3500
app.listen(PORT, () => {
    console.warn(`Сервер запущен на порту ${PORT} и доступен по адресу http://localhost:${PORT}`);
});

process.on('SIGNIT', async () => {
    try {
        await dataBase.end();
        console.warn(`Закрытие соединения с базой данных ${process.env.DB_NAME}`);
        process.exit(0);
    } catch (error) {
        console.error(`Ошибка при закрытии соединения с базой данных ${process.env.DB_NAME}`, error.message)
        process.exit(1);
    }
});