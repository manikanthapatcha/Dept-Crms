require('dotenv').config();
const mongoose = require('mongoose');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crms');
  const db = mongoose.connection.useDb('crms');
  
  const admin = await db.collection('users').findOne({username: 'admin'});
  console.log('Admin BSON:', admin);
  
  const student = await db.collection('students').findOne({regno: '23K61A4401'});
  console.log('Student BSON:', student);

  await mongoose.disconnect();
}
test();
