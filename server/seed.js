const bcrypt = require('bcryptjs');
const pool = require('./config/database');

const seedUsers = async () => {
  const connection = await pool.getConnection();
  try {
    const passwordHash = await bcrypt.hash('password', 10);

    const users = [
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@academy.com',
        passwordHash,
        role: 'admin',
        phone: '9999999999',
      },
      {
        firstName: 'Coach',
        lastName: 'User',
        email: 'coach@academy.com',
        passwordHash,
        role: 'coach',
        phone: '8888888888',
        specialization: 'Batting',
        experience: 5,
      },
      {
        firstName: 'Student',
        lastName: 'User',
        email: 'student@academy.com',
        passwordHash,
        role: 'student',
        phone: '7777777777',
      },
    ];

    for (const user of users) {
      // Check if user already exists
      const [existing] = await connection.query(
        'SELECT id FROM users WHERE email = ?',
        [user.email]
      );

      if (existing.length > 0) {
        console.log(`⚠️  User ${user.email} already exists, skipping.`);
        continue;
      }

      await connection.query(
        `INSERT INTO users (firstName, lastName, email, passwordHash, role, phone, specialization, experience)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user.firstName,
          user.lastName,
          user.email,
          user.passwordHash,
          user.role,
          user.phone,
          user.specialization || null,
          user.experience || 0,
        ]
      );
      console.log(`✅ Created user: ${user.email} (${user.role})`);
    }

    console.log('\n🎉 Seeding complete!');
    console.log('📋 Login Credentials:');
    console.log('   Admin:   admin@academy.com   / password');
    console.log('   Coach:   coach@academy.com   / password');
    console.log('   Student: student@academy.com / password');
  } catch (err) {
    console.error('❌ Error seeding users:', err.message);
  } finally {
    connection.release();
    process.exit(0);
  }
};

seedUsers();
