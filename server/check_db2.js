require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

async function check() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crms');
  const db = mongoose.connection.useDb('crms');
  
  const studentCount = await db.collection('students').countDocuments();
  console.log(`Students: ${studentCount}`);
  
  const usersCount = await db.collection('users').countDocuments();
  console.log(`Users: ${usersCount}`);
  
  const anyUser = await db.collection('users').findOne({role: 'admin'});
  console.log('Admin user:', anyUser);
  
  if (anyUser) {
    const isMatch = await bcrypt.compare('admin@crms2024', anyUser.password);
    console.log('Admin password match:', isMatch);
  }

  const anyStudent = await db.collection('students').findOne({regno: '23K61A4401'});
  console.log('Student:', anyStudent);
  if (anyStudent) {
    const isMatch = await bcrypt.compare('23K61A4401', anyStudent.password);
    console.log('Student password match:', isMatch);
  }

  await mongoose.disconnect();
}
check();
