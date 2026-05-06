import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import { hashPassword } from '../src/utils/password';
import User from '../src/models/User';
import MembershipPlan from '../src/models/MembershipPlan';
import Trainer from '../src/models/Trainer';
import Class from '../src/models/Class';

const seed = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI not set');

  await mongoose.connect(uri);
  console.log('✅ Connected to MongoDB');

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    MembershipPlan.deleteMany({}),
    Trainer.deleteMany({}),
    Class.deleteMany({}),
  ]);
  console.log('🗑️  Cleared existing data');

  // Admin user
  const adminPassword = await hashPassword(process.env.SEED_ADMIN_PASSWORD || 'Admin@123456');
  const admin = await User.create({
    name: process.env.SEED_ADMIN_NAME || 'Admin User',
    email: process.env.SEED_ADMIN_EMAIL || 'admin@fitops.com',
    password: adminPassword,
    role: 'admin',
  });
  console.log(`👤 Admin created: ${admin.email}`);

  // Sample regular user
  const userPassword = await hashPassword('User@123456');
  await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: userPassword,
    role: 'user',
  });
  console.log('👤 Sample user created: john@example.com');

  // Membership Plans
  const plans = await MembershipPlan.insertMany([
    {
      name: 'Starter',
      price: 29,
      durationDays: 30,
      features: ['Access to gym floor', 'Locker room access', '2 group classes/month'],
      isActive: true,
    },
    {
      name: 'Pro',
      price: 59,
      durationDays: 30,
      features: ['Everything in Starter', 'Unlimited group classes', 'Personal trainer session (1/month)', 'Nutrition guide'],
      isActive: true,
    },
    {
      name: 'Elite',
      price: 99,
      durationDays: 30,
      features: ['Everything in Pro', '4 personal trainer sessions/month', 'Priority class booking', 'Body composition analysis', 'Premium locker'],
      isActive: true,
    },
    {
      name: 'Annual Pro',
      price: 499,
      durationDays: 365,
      features: ['Everything in Elite', 'Full year access', 'Guest passes (4/year)', 'Recovery suite access'],
      isActive: true,
    },
  ]);
  console.log(`💳 ${plans.length} membership plans created`);

  // Trainers
  const trainers = await Trainer.insertMany([
    {
      name: 'Marcus Steel',
      specialty: 'Strength & Conditioning',
      bio: 'Former competitive powerlifter with 10+ years of coaching experience. Specializes in building raw strength and athletic performance.',
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
    },
    {
      name: 'Sofia Reyes',
      specialty: 'HIIT & Cardio',
      bio: 'Certified personal trainer and nutritionist. Passionate about high-intensity training and helping clients reach peak cardiovascular fitness.',
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    },
    {
      name: 'James Kim',
      specialty: 'Yoga & Flexibility',
      bio: 'RYT-500 certified yoga instructor with a background in sports rehabilitation. Focuses on mobility, flexibility, and mindful movement.',
      imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    },
    {
      name: 'Aisha Johnson',
      specialty: 'Boxing & MMA',
      bio: 'Professional boxer turned fitness coach. Brings the discipline and conditioning of combat sports to every class.',
      imageUrl: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=400',
    },
  ]);
  console.log(`🏋️  ${trainers.length} trainers created`);

  // Classes
  const now = new Date();
  const future = (days: number, hours: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    d.setHours(hours, 0, 0, 0);
    return d;
  };

  await Class.insertMany([
    { name: 'Power Lifting Fundamentals', description: 'Learn the big three lifts with perfect form.', trainerId: trainers[0]._id, scheduleTime: future(1, 7), capacity: 15 },
    { name: 'Morning HIIT Blast', description: '45-minute high intensity interval training to kickstart your metabolism.', trainerId: trainers[1]._id, scheduleTime: future(1, 9), capacity: 20 },
    { name: 'Strength & Hypertrophy', description: 'Targeted muscle-building program with compound and isolation exercises.', trainerId: trainers[0]._id, scheduleTime: future(2, 17), capacity: 12 },
    { name: 'Yoga Flow', description: 'Dynamic vinyasa flow class for all levels. Build flexibility and mindfulness.', trainerId: trainers[2]._id, scheduleTime: future(2, 8), capacity: 25 },
    { name: 'Combat Conditioning', description: 'Boxing-inspired cardio and conditioning workout. No sparring required.', trainerId: trainers[3]._id, scheduleTime: future(3, 18), capacity: 18 },
    { name: 'Core & Mobility', description: 'A deep dive into core stability and full-body mobility.', trainerId: trainers[2]._id, scheduleTime: future(4, 10), capacity: 20 },
    { name: 'HIIT & Burn', description: 'Push your limits with this calorie-torching HIIT session.', trainerId: trainers[1]._id, scheduleTime: future(5, 6), capacity: 20 },
    { name: 'Boxing Fundamentals', description: 'Learn footwork, stance, and the essential punches.', trainerId: trainers[3]._id, scheduleTime: future(6, 19), capacity: 16 },
  ]);
  console.log('🥊 8 classes created');

  console.log('\n🎉 Seed complete! Login credentials:');
  console.log('   Admin: admin@fitops.com / Admin@123456');
  console.log('   User:  john@example.com / User@123456\n');

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
