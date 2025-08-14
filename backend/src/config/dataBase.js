require('dotenv').config();
const mysql2 = require('mysql2/promise');

const dataBase = mysql2.createPool({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

dataBase.getConnection()
    .then((connection) => {
        console.log('Успешное подключение к базе данных MySql:', process.env.DB_NAME);
        connection.release();
    }).catch((err) => {
        console.error(`Ошибка при подключении к базе даных ${process.env.DB_NAME}:`, err.message);
        console.error('Код ошибки:', err.message);
        console.error('Стек вызовов:', err.message);
    });

module.exports = {
    dataBase
}