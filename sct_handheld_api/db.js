const mysql = require("mysql2");
require("dotenv").config();

// ตรวจสอบว่ามีการตั้งค่า database หรือไม่
const hasDbConfig = process.env.DB_SERVER_IP && 
                    process.env.USER_NAME && 
                    process.env.DATABASE;

let conn = null;

if (hasDbConfig) {
  const config = {
    host: process.env.DB_SERVER_IP,
    port: parseInt(process.env.DB_PORT || '3307'), // รองรับการกำหนด port (default: 3307)
    user: process.env.USER_NAME,
    password: process.env.PASSWORD || '',
    database: process.env.DATABASE,
    connectTimeout: 10000, // 10 seconds timeout
    timeout: 60000 // 60 seconds for queries
  };

  try {
    conn = new mysql.createConnection(config);

    conn.connect((err) => {
      if (err) {
        console.warn("⚠️  Database connection failed:", err.message);
        console.warn("⚠️  Error code:", err.code);
        console.warn("⚠️  API will work but database features will be disabled");
        console.warn("⚠️  Please check your .env file and MySQL server status");
        console.warn(`⚠️  Trying to connect to: ${config.host}:${config.port}`);
      } else {
        console.log("✅ DB Connected Success!");
        console.log(`✅ Connected to: ${config.host}:${config.port}/${config.database}`);
      }
    });

    // Handle connection errors after initial connection
    conn.on('error', (err) => {
      console.error('❌ Database connection error:', err.message);
      if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.warn('⚠️  Database connection lost. Some features may not work.');
      }
    });
  } catch (error) {
    console.warn("⚠️  Failed to create database connection:", error.message);
  }
} else {
  console.warn("⚠️  Database configuration not found in .env file");
  console.warn("⚠️  Running without database. API endpoints that require database will fail.");
  console.warn("⚠️  Please set DB_SERVER_IP, USER_NAME, and DATABASE in your .env file");
}

module.exports = {
  mysql,
  conn,
};
