const fs = require('fs');
const path = require('path');
const dir = require('path').resolve('./client/pages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  if (!content.includes('config.js') && content.includes('<script src="../js/students1.js"></script>')) {
    content = content.replace('<script src="../js/students1.js"></script>', '<script src="../js/config.js"></script>\n    <script src="../js/students1.js"></script>');
    fs.writeFileSync(filePath, content);
    console.log('Fixed', file);
  }
});
