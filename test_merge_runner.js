const fs = require('fs');
const c1 = fs.readFileSync('D:\\CRMS 1\\crms-main\\client\\js\\students1.js', 'utf8');
const c2 = fs.readFileSync('D:\\CRMS 1\\crms-main\\client\\js\\students2.js', 'utf8');
const c5 = fs.readFileSync('D:\\CRMS 1\\crms-main\\client\\js\\student_5th-sem_results.js', 'utf8');

const combined = c1 + '\n' + c2 + '\n' + c5 + '\nmodule.exports = typeof STUDENT_DATA !== "undefined" ? STUDENT_DATA : [];';
fs.writeFileSync('D:\\CRMS 1\\crms-main\\test_merge2.js', combined);
try {
    const data = require('./test_merge2.js');
    console.log("Merge successful! Students count: ", data.length);
    console.log("Sem 5 data for 23K61A4464:", data.find(s => s.regno === '23K61A4464').semesters.sem5);
} catch (e) {
    console.error("Merge entirely FAILED!", e.stack);
}
