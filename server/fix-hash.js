const bcrypt = require('bcryptjs');
const fs = require('fs');

const hash = bcrypt.hashSync('password', 10);

let sql = fs.readFileSync('seed.sql', 'utf8');
sql = sql.replace(/\$2a\$10\$1RZT6QECsPCWcVZMUKHRBuUUZddYnJC97Y0zmrCpi1wGvxTlnW8EBW/g, hash);
fs.writeFileSync('seed.sql', sql);

console.log('Fixed seeds. Hash is:', hash);
