require('dotenv').config();
const { Client } = require('pg');

const config = {
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'admin',
    host: process.env.DB_HOST || 'localhost',
    post: 5432,
    database: 'postgres', // Connect to default DB first
};

const createDb = async () => {
    const client = new Client(config);
    try {
        await client.connect();
        console.log('Connected to default postgres database...');

        // Check if database exists
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${process.env.DB_NAME || 'pos_project'}'`);

        if (res.rowCount === 0) {
            console.log(`Database ${process.env.DB_NAME || 'pos_project'} does not exist. Creating...`);
            await client.query(`CREATE DATABASE "${process.env.DB_NAME || 'pos_project'}"`);
            console.log('Database created successfully!');
        } else {
            console.log('Database already exists.');
        }
    } catch (err) {
        console.error('Error creating database:', err);
    } finally {
        await client.end();
    }
};

createDb();
