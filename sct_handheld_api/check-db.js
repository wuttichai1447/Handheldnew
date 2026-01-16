const fs = require('fs');
const mysql = require("mysql2");
require("dotenv").config();

const output = [];

output.push("=== Database Connection Test ===");
output.push("");

// 1. Check environment variables
output.push("1. Environment Variables:");
output.push(`   DB_SERVER_IP: ${process.env.DB_SERVER_IP || '(not set)'}`);
output.push(`   DB_PORT: ${process.env.DB_PORT || '(not set, will use 3307)'}`);
output.push(`   USER_NAME: ${process.env.USER_NAME || '(not set)'}`);
output.push(`   DATABASE: ${process.env.DATABASE || '(not set)'}`);
output.push(`   PASSWORD: ${process.env.PASSWORD !== undefined ? (process.env.PASSWORD ? '***set***' : '(empty)') : '(not set)'}`);
output.push("");

// 2. Prepare config
const config = {
  host: process.env.DB_SERVER_IP || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3307'),
  user: process.env.USER_NAME || 'root',
  password: process.env.PASSWORD || '',
  database: process.env.DATABASE || 'sscanner_db',
  connectTimeout: 10000
};

output.push("2. Connection Config:");
output.push(`   Host: ${config.host}`);
output.push(`   Port: ${config.port}`);
output.push(`   User: ${config.user}`);
output.push(`   Database: ${config.database}`);
output.push(`   Password: ${config.password ? '***set***' : '(empty)'}`);
output.push("");

// 3. Test connection
output.push("3. Testing Connection...");
const conn = mysql.createConnection(config);

let completed = false;

conn.connect((err) => {
  if (completed) return;
  completed = true;
  
  if (err) {
    output.push(`   ❌ FAILED`);
    output.push(`   Error Code: ${err.code}`);
    output.push(`   Error Message: ${err.message}`);
    output.push("");
    output.push("Possible Issues:");
    output.push("   1. MySQL is not running");
    output.push("   2. Wrong port (should be 3307)");
    output.push("   3. Wrong IP address");
    output.push("   4. Wrong username or password");
    output.push("   5. Database does not exist");
  } else {
    output.push(`   ✅ SUCCESS`);
    output.push(`   Connected to: ${config.host}:${config.port}/${config.database}`);
    
    // Test query
    conn.query("SELECT DATABASE() as db, VERSION() as version", (err, results) => {
      if (err) {
        output.push(`   Query Error: ${err.message}`);
      } else {
        output.push(`   Current DB: ${results[0].db}`);
        output.push(`   MySQL Version: ${results[0].version}`);
      }
      conn.end();
      saveOutput();
    });
    return;
  }
  
  saveOutput();
});

setTimeout(() => {
  if (!completed) {
    completed = true;
    output.push(`   ❌ TIMEOUT (10 seconds)`);
    output.push(`   MySQL did not respond in time`);
    conn.destroy();
    saveOutput();
  }
}, 11000);

function saveOutput() {
  const result = output.join('\n');
  fs.writeFileSync('db-check-result.txt', result, 'utf8');
  console.log(result);
}
