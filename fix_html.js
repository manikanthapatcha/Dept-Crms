const fs = require('fs');
const path = require('path');

const clientDir = 'D:\\CRMS 1\\crms-main\\client';

function modifyHTMLFiles(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            modifyHTMLFiles(fullPath);
        } else if (fullPath.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            // Handle ../js/students2.js
            if (content.includes('<script src="../js/students2.js"></script>') && !content.includes('student_5th-sem_results.js')) {
                content = content.replace(
                    '<script src="../js/students2.js"></script>',
                    '<script src="../js/students2.js"></script>\n    <script src="../js/student_5th-sem_results.js"></script>'
                );
                modified = true;
            }

            // Handle js/students2.js (for index.html)
            if (content.includes('<script src="js/students2.js"></script>') && !content.includes('student_5th-sem_results.js')) {
                content = content.replace(
                    '<script src="js/students2.js"></script>',
                    '<script src="js/students2.js"></script>\n    <script src="js/student_5th-sem_results.js"></script>'
                );
                modified = true;
            }

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated ${fullPath}`);
            }
        }
    }
}

modifyHTMLFiles(clientDir);
console.log('All HTML files updated successfully!');
