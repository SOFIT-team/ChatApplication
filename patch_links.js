import fs from 'fs';

function fixFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');

    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('gallery-img')) {
            lines[i] = lines[i].replace(/<Link /g, '<a ').replace(/<\/Link>/g, '</a>');
        }
    }
    content = lines.join('\n');

    // Fix login.html
    content = content.replace(/href="login\.html"/g, 'to="/signin"');
    // if there is <a to="..." update it to <Link ...>
    content = content.replace(/<a([^>]*?)to="\/signin"/g, '<Link$1to="/signin"');

    fs.writeFileSync(filePath, content);
    console.log(`Patched ${filePath}`);
}

const files = [
    'src/pages/UserStatus.jsx',
    'src/pages/Status.jsx',
    'src/pages/MyStatus.jsx',
    'src/pages/GroupChat.jsx',
    'src/pages/AllCalls.jsx',
    'src/components/SidebarGroup.jsx'
];

files.forEach(fixFile);
