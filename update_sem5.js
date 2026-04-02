const fs = require('fs');
const path = require('path');

const pagesDir = 'D:\\CRMS 1\\crms-main\\client\\pages';

function updateDropdowns() {
    const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'));
    let updatedCount = 0;

    for (const file of files) {
        const fullPath = path.join(pagesDir, file);
        let content = fs.readFileSync(fullPath, 'utf8');
        let initialContent = content;

        // Pattern 1: Ascending -> 3 then 4
        const ascPattern1 = /<option value="4">Semester 4<\/option>\s*<\/select>/g;
        content = content.replace(ascPattern1, (match) => {
            return match.replace('</select>', '    <option value="5">Semester 5</option>\n                        </select>');
        });

        // Pattern 2: Descending -> 4 then 3
        const descPattern1 = /<option value="4">Semester 4<\/option>\s*<option value="3">Semester 3<\/option>/g;
        content = content.replace(descPattern1, (match) => {
            return `<option value="5">Semester 5</option>\n                                ${match}`;
        });

        // Pattern 3: Ascending with "sem4" (if any)
        const ascPattern2 = /<option value="sem4">Semester 4<\/option>\s*<\/select>/g;
        content = content.replace(ascPattern2, (match) => {
            return match.replace('</select>', '    <option value="sem5">Semester 5</option>\n                        </select>');
        });

        // Pattern 4: Descending with "sem4" (if any)
        const descPattern2 = /<option value="sem4">Semester 4<\/option>\s*<option value="sem3">Semester 3<\/option>/g;
        content = content.replace(descPattern2, (match) => {
            return `<option value="sem5">Semester 5</option>\n                                ${match}`;
        });
        
        // General fallback for just <option value="4">Semester 4</option> that might not be right before </select>
        // but we already covered them above mostly. Wait, in line 482 it was:
        // <option value="4">Semester 4</option>
        // </select>
        
        // Let's do a basic check if 5 is missing
        if (!content.includes('Semester 5</option>')) {
           // Maybe it's formatted differently. Let's do a naive replace:
           content = content.replace(/<option value="4">Semester 4<\/option>/g, '<option value="4">Semester 4</option>\n<option value="5">Semester 5</option>');
           content = content.replace(/<option value="sem4">Semester 4<\/option>/g, '<option value="sem4">Semester 4</option>\n<option value="sem5">Semester 5</option>');
        }

        if (content !== initialContent) {
            fs.writeFileSync(fullPath, content, 'utf8');
            console.log(`Updated dropdowns in ${file}`);
            updatedCount++;
        }
    }
    
    console.log(`Successfully updated ${updatedCount} files.`);
}

updateDropdowns();
