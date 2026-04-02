import fs from 'fs';
import path from 'path';

function fixFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix <source ... > to <source ... />
    // But be careful not to replace already closed <source ... />
    content = content.replace(/<source([^>]*[^\/])>/gi, '<source$1 />');

    // Sometimes <col> tags are unclosed too
    content = content.replace(/<col([^>]*[^\/])>/gi, '<col$1 />');

    fs.writeFileSync(filePath, content);
}

function processDirectory(directory) {
    const files = fs.readdirSync(directory);
    files.forEach(file => {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            fixFile(fullPath);
        }
    });
}

processDirectory('./src/components');
processDirectory('./src/pages');
console.log('Finished fixing self-closing tags.');
