const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function runMigration() {
  let connection;
  try {
    // Create connection to MySQL server
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Tinsae',
      multipleStatements: true
    });

    // Create database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'dreamers_db'}`);
    console.log(`Database ${process.env.DB_NAME || 'dreamers_db'} is ready`);

    // Connect to the specific database
    await connection.changeUser({ database: process.env.DB_NAME || 'dreamers_db' });

    // Read the migration file
    const migrationPath = path.join(__dirname, '..', 'migrations', '001_initial_schema.sql');
    const sql = await fs.readFile(migrationPath, 'utf8');

    // Execute the SQL
    await connection.query(sql);
    console.log('Migration completed successfully!');

  } catch (error) {
    console.error('Error during migration:', error);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

runMigration();
