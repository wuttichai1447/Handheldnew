const mysql = require("mysql2");
require("dotenv").config();

console.log("🔍 Checking database configuration...");
console.log("DB_SERVER_IP:", process.env.DB_SERVER_IP || "(not set)");
console.log("DB_PORT:", process.env.DB_PORT || "3307 (default)");
console.log("USER_NAME:", process.env.USER_NAME || "(not set)");
console.log("DATABASE:", process.env.DATABASE || "(not set)");
console.log("PASSWORD:", process.env.PASSWORD !== undefined ? (process.env.PASSWORD ? "***set***" : "(empty)") : "(not set)");
console.log("");

const config = {
  host: process.env.DB_SERVER_IP || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3307'),
  user: process.env.USER_NAME || 'root',
  password: process.env.PASSWORD || '',
  database: process.env.DATABASE || 'sscanner_db',
  connectTimeout: 10000 // 10 seconds timeout
};

console.log("🔌 Attempting to connect to MySQL...");
console.log(`   Host: ${config.host}:${config.port}`);
console.log(`   User: ${config.user}`);
console.log(`   Database: ${config.database}`);
console.log("");

const conn = mysql.createConnection(config);

conn.connect((err) => {
  if (err) {
    console.error("❌ Connection failed!");
    console.error("Error code:", err.code);
    console.error("Error message:", err.message);
    console.error("");
    console.error("💡 Possible solutions:");
    console.error("   1. Check if MySQL is running in XAMPP");
    console.error("   2. Verify DB_PORT=3307 in .env file");
    console.error("   3. Verify DB_SERVER_IP=127.0.0.1 in .env file");
    console.error("   4. Check if password is correct (XAMPP default is empty)");
    console.error("   5. Verify database 'sscanner_db' exists");
    process.exit(1);
  } else {
    console.log("✅ Connection successful!");
    console.log("✅ MySQL is accessible!");
    
    // Test a simple query
    conn.query("SELECT DATABASE() as current_db", (err, results) => {
      if (err) {
        console.error("❌ Query error:", err.message);
      } else {
        console.log("✅ Current database:", results[0].current_db);
      }
      conn.end();
      process.exit(0);
    });
  }
});

// Handle timeout
setTimeout(() => {
  console.error("❌ Connection timeout after 10 seconds");
  conn.destroy();
  process.exit(1);
}, 10000);
