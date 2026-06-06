const mysql = require('mysql2/promise');

async function fix() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'cricket_academy'
  });

  const hash = '$2a$10$1RZT6QECsPCWcVZMUKHRBuUUZddYnJC97Y0zmrCpi1wGvxTlnW8EBW';
  
  const [result] = await connection.execute(
    'UPDATE users SET passwordHash = ?', 
    [hash]
  );
  
  console.log(`Updated ${result.affectedRows} users.`);
  await connection.end();
}

fix().catch(console.error);
