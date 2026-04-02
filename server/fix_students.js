require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crms');
  const db = mongoose.connection.useDb('crms');

  console.log('Retrieving student data...');
  
  let c1 = fs.readFileSync('../client/js/students1.js', 'utf8');
  let c2 = fs.readFileSync('../client/js/students2.js', 'utf8');
  
  fs.writeFileSync('./temp_all.js', c1 + '\n' + c2 + '\nmodule.exports = STUDENT_DATA;\n');
  const allData = require('./temp_all');

  console.log(`Found ${allData.length} students in frontend data.`);

  const dept = await db.collection('departments').findOne({});
  const reg = await db.collection('regulations').findOne({});

  for (const s of allData) {
    if (!s || !s.regno) continue;
    const defaultPassword = s.regno.toUpperCase();
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);
    
    await db.collection('students').updateOne(
      { regno: s.regno.toUpperCase() },
      {
        $set: {
          regno: s.regno.toUpperCase(),
          name: s.name,
          gender: s.gender || 'M',
          email: `${s.regno.toLowerCase()}@student.college.edu`,
          password: hashedPassword,
          departmentId: dept ? dept._id : null,
          regulationId: reg ? reg._id : null,
          batchYear: 2023,
          currentSemester: 4,
          isActive: true,
          isSuspended: false,
          firstLogin: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      },
      { upsert: true }
    );
  }
  
  const testStudent = await db.collection('students').findOne({regno: '23K61A4464'});
  console.log('Test Student 23K61A4464 Password status:', testStudent && !!testStudent.password ? 'HASHED' : 'MISSING');
  
  console.log('Successfully inserted/updated all students with hashed passwords!');
  
  fs.unlinkSync('./temp_all.js');
  
  await mongoose.disconnect();
}
run();
