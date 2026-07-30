/**
 * seed.js
 * ------------------------------------------------------------------
 * Database seeding script. Seeds default/essential records like the
 * administrator user.
 * ------------------------------------------------------------------
 */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const path = require('path');

// Load environment variables from the backend .env file
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const adminEmail = 'admin@stageia.com';
  const defaultPassword = 'Admin123!';

  // Check if admin user already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10;
    const hashedPassword = await bcrypt.hash(defaultPassword, saltRounds);

    const adminUser = await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'StageIA',
        role: 'ADMIN',
        isActive: true,
      },
    });

    console.log(`Successfully created default admin account: ${adminUser.email}`);
  } else {
    console.log('Default admin account already exists. Skipping...');
  }

  console.log('Seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error('Error while seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
