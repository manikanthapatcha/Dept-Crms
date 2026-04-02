const fs = require('fs');
const vm = require('vm');

const c1 = fs.readFileSync('D:\\CRMS 1\\crms-main\\client\\js\\students1.js', 'utf8');
const c2 = fs.readFileSync('D:\\CRMS 1\\crms-main\\client\\js\\students2.js', 'utf8');
const c5 = fs.readFileSync('D:\\CRMS 1\\crms-main\\client\\js\\student_5th-sem_results.js', 'utf8');

const script = new vm.Script(c1 + '\n' + c2 + '\n' + c5 + '\n; typeof STUDENT_DATA;');
const ctx = {};
vm.createContext(ctx);
script.runInContext(ctx);

const student64 = ctx.STUDENT_DATA.find(s => s.regno === '23K61A4464');
console.log("Semesters found for 23K61A4464: ", Object.keys(student64.semesters));
