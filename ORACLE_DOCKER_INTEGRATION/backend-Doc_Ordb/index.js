
const express = require('express');
const oracledb = require('oracledb');

const app = express();
const PORT = 5002;

// Oracle Thick Mode
oracledb.initOracleClient();

// Oracle DB Configuration
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING
};

// Test API
app.get('/', (req, res) => {
    res.send('Oracle Backend API is Running!');
});

// Database Time API
app.get('/db-time', async (req, res) => {
    let connection;

    try {
        connection = await oracledb.getConnection(dbConfig);

        const result = await connection.execute(
            'SELECT SYSDATE FROM DUAL'
        );

        res.json({
            message: 'Oracle DB Connected Successfully!',
            databaseTime: result.rows[0][0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Database Connection Failed',
            error: error.message
        });

    } finally {
        if (connection) {
            await connection.close();
        }
    }
});

// Loans Data API
app.get('/loans', async (req, res) => {
    let connection;

    try {
        connection = await oracledb.getConnection(dbConfig);

        const result = await connection.execute(
            'SELECT * FROM LOANS',
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        res.json({
            message: 'Loans Data Fetched Successfully',
            totalRecords: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Database Error',
            error: error.message
        });

    } finally {
        if (connection) {
            await connection.close();
        }
    }
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
});
