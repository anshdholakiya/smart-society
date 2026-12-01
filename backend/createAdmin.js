require('dotenv').config();
const { User } = require('./models');
const bcrypt = require('bcryptjs');
const sequelize = require('./config/database');

async function seedAccount({ email, password, name, role }) {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    if (existingUser.role !== role) {
      throw new Error(`${email} already belongs to a ${existingUser.role} account.`);
    }
    console.log(`${role} account already exists: ${email}`);
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await User.create({ name, email, password: hashedPassword, role, isSetup: true });
  console.log(`${role} account created: ${email}`);
}

async function seedAccounts() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, RESIDENT_EMAIL, RESIDENT_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before seeding.');
  }
  if (Boolean(RESIDENT_EMAIL) !== Boolean(RESIDENT_PASSWORD)) {
    throw new Error('Set both RESIDENT_EMAIL and RESIDENT_PASSWORD, or neither.');
  }

  await sequelize.authenticate();
  await sequelize.sync();
  await seedAccount({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    name: process.env.ADMIN_NAME || 'Society Admin',
    role: 'admin'
  });

  if (RESIDENT_EMAIL && RESIDENT_PASSWORD) {
    await seedAccount({
      email: RESIDENT_EMAIL,
      password: RESIDENT_PASSWORD,
      name: process.env.RESIDENT_NAME || 'Demo Resident',
      role: 'resident'
    });
  }
}

seedAccounts()
  .catch((error) => {
    console.error('Unable to seed accounts:', error.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
