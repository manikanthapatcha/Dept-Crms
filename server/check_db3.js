require('dotenv').config();
const mongoose = require('mongoose');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crms');
  
  const User = require('./src/models/User');
  const Student = require('./src/models/Student');
  
  const user = await User.findOne({ username: 'admin' }).select('+password');
  console.log('Admin:', user);

  const student = await Student.findOne({ regno: '23K61A4401' }).select('+password');
  console.log('Student:', student);

  const operator = await User.findOne({ username: 'operator' }).select('+password');
  console.log('Operator:', operator);

  await mongoose.disconnect();
}
test();
