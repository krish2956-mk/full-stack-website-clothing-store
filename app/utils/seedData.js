import dbConnect from './db';
import User from '../models/User';
import bcrypt from 'bcryptjs';

async function seedData() {
  try {
    await dbConnect();
    console.log('Connected to MongoDB');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: adminPassword,
      role: 'admin'
    });
    console.log('Admin user created:', adminUser.email);

    // Create regular user
    const userPassword = await bcrypt.hash('user123', 10);
    const regularUser = await User.create({
      name: 'Regular User',
      email: 'user@example.com',
      password: userPassword,
      role: 'user'
    });
    console.log('Regular user created:', regularUser.email);

    console.log('Seed data created successfully');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

// Run the seed function
seedData(); 