
const express = require('express');
const oracledb = require('oracledb');

const app = express();
const PORT = 5002;

app.use(express.urlencoded({ extended: false }));

// Oracle Thick Mode
oracledb.initOracleClient();

// Oracle DB Configuration
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING
};

// Frontend Login UI
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Oracle Backend Login</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f0f2f5;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }
                .login-box {
                    background: white;
                    padding: 35px;
                    border-radius: 10px;
                    width: 320px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                }
                h2 {
                    text-align: center;
                    color: #222;
                }
                input {
                    width: 100%;
                    padding: 12px;
                    margin: 10px 0;
                    box-sizing: border-box;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                }
                button {
                    width: 100%;
                    padding: 12px;
                    background: #007bff;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-top: 10px;
                }
                button:hover {
                    background: #0056b3;
                }
            </style>
        </head>
        <body>
            <div class="login-box">
                <h2>Login</h2>

                <form action="/login" method="POST">
                    <input
                        type="text"
                        name="userid"
                        placeholder="User ID"
                        required
                    >

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        required
                    >

                    <button type="submit">Login</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// Login Validation (Demo Only)
app.post('/login', (req, res) => {
    const { userid, password } = req.body;

    if (userid === '12345' && password === '12345') {
        return res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Login Successful</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background: #f0f2f5;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                    }
                    .success {
                        background: white;
                        padding: 40px;
                        border-radius: 10px;
                        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                        text-align: center;
                    }
                </style>
            </head>
            <body>
                <div class="success">
                    <h2>Oracle Backend API is Running!</h2>
                </div>
            </body>
            </html>
        `);
    }

    res.status(401).send(`
        <h2>Invalid User ID or Password</h2>
        <a href="/">Try Again</a>
    `);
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
