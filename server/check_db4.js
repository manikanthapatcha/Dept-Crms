require('dotenv').config();
const mongoose = require('mongoose');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crms');
  
  const User = require('./src/models/User');
  const Student = require('./src/models/Student');
  
  const admin = await User.findOne({ username: 'admin' }).select('+password');
  console.log('Admin password hashed:', !!admin.password, admin.password);
  console.log('Admin valid pwd?', await admin.comparePassword('admin@crms2024'));

  const student = await Student.findOne({ regno: '23K61A4401' }).select('+password');
  console.log('Student valid pwd?', await student.comparePassword('23K61A4401'));

  await mongoose.disconnect();
}
test();
