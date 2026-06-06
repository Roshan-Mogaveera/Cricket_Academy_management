const bcrypt = require('bcryptjs');
const pool = require('./config/database');

const resetPasswords = async () => {
  const connection = await pool.getConnection();
  try {
    const passwordHash = await bcrypt.hash('password', 10);

    // Upsert all three demo users
    const users = [
      { firstName: 'Admin', lastName: 'User', email: 'admin@academy.com', role: 'admin', phone: '9999999999', specialization: null, experience: 0 },
      { firstName: 'Coach', lastName: 'User', email: 'coach@academy.com', role: 'coach', phone: '8888888888', specialization: 'Batting', experience: 5 },
      { firstName: 'Student', lastName: 'User', email: 'student@academy.com', role: 'student', phone: '7777777777', specialization: null, experience: 0 },
    ];

    for (const user of users) {
      const [existing] = await connection.query('SELECT id FROM users WHERE email = ?', [user.email]);

      if (existing.length > 0) {
        await connection.query('UPDATE users SET passwordHash = ? WHERE email = ?', [passwordHash, user.email]);
        console.log(`✅ Reset password for: ${user.email}`);
      } else {
        await connection.query(
          `INSERT INTO users (firstName, lastName, email, passwordHash, role, phone, specialization, experience) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [user.firstName, user.lastName, user.email, passwordHash, user.role, user.phone, user.specialization, user.experience]
        );
        console.log(`✅ Created user: ${user.email} (${user.role})`);
      }
    }

    console.log('\n🎉 Done! All passwords set to: password');
    console.log('   Admin:   admin@academy.com   / password');
    console.log('   Coach:   coach@academy.com   / password');
    console.log('   Student: student@academy.com / password');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    connection.release();
    process.exit(0);
  }
};

resetPasswords();
