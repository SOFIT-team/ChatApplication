import fs from 'fs';
import path from 'path';

function processDirectory(directory) {
    const files = fs.readdirSync(directory);
    let changedAny = false;

    files.forEach(file => {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let originalContent = content;

            // List of valid internal pages
            const pages = [
                'chat', 'group-chat', 'status', 'my-status', 'user-status',
                'all-calls', 'audio-calls', 'video-calls', 'signin', 'signup',
                'forgot-password', 'index', 'index-2'
            ];

            // Replace href="page.html" with to="/page"
            pages.forEach(page => {
                const route = (page === 'index' || page === 'index-2') ? '' : page;
                const regex = new RegExp(`href=["']${page}\\.html["']`, 'g');
                content = content.replace(regex, `to="/${route}"`);
            });

            // If there's any <a ... to="..." ...>, convert the tag to <Link>
            // We use a regex that matches `<a ` followed by anything, containing `to="`, up to `>`
            // It's easier just to convert ALL <a ... to=... to <Link ...
            let aTagRegex = /<a(\s+[^>]*?\bto=[\s\S]*?)>/g;
            content = content.replace(aTagRegex, '<Link$1>');

            // Now replace all </a> with </Link> BUT only if we actually have <Link> tags
            // Actually, we must be careful not to orphaned closing tags. 
            // Instead, we can do a generic replace:
            // Since we don't have nested <a> tags, we can just replace all <a to <Link and </a> to </Link> as long as we add the Import properly.
            // But some <a> tags are data-bs-toggle="tab" with href="#...". We DON'T want those to be <Link>s.
            // Oh, but replacing `</a>` with `</Link>` everywhere is dangerous if we have normal `<a>` tags left.

            // Let's use a smarter approach: split by `<a ` and `</a>`.
            // Not needed if we just do exact matching on the specific hrefs!
            // Wait, what if we just replace `<a ... href="chat.html"` entirely with `<Link ... to="/chat"`?

            // Re-read file to do it safely step by step
            content = originalContent;

            pages.forEach(page => {
                const route = (page === 'index' || page === 'index-2') ? '' : page;

                // Match <a ... href="page.html" ... >...</a>
                // This is hard to do with regex for nested content.
                // Let's just do:
                const hrefRegex = new RegExp(`href=["']${page}\\.html["']`, 'g');
                content = content.replace(hrefRegex, `to="/${route}"`);
            });

            // Loop through all <a ...> tags. If they contain to=, change to <Link>
            // This requires a custom parser or careful regex.
            let parts = content.split(/(<a\b[^>]*>|<\/a>)/i);
            let inLink = false;
            let bracketStack = 0;

            // We will just do a simple replacement:
            // Find every `<a ` that has `to="`. Replace with `<Link `.
            // Then how do we find its closing `</a>`?
            // Since <a> cannot be nested inside <a> in HTML, we can just track if the LAST opening tag was <Link>.
            for (let i = 0; i < parts.length; i++) {
                if (parts[i].toLowerCase().startsWith('<a ') && parts[i].includes('to=')) {
                    parts[i] = parts[i].replace(/^<a\b/i, '<Link');
                    inLink = true;
                } else if (parts[i].toLowerCase() === '</a>' && inLink) {
                    parts[i] = '</Link>';
                    inLink = false;
                } else if (parts[i].toLowerCase().startsWith('<a ')) {
                    inLink = false;
                }
            }
            content = parts.join('');

            if (content !== originalContent) {
                // Ensure import { Link } is present
                if (!content.includes("from 'react-router-dom'") && content.includes('<Link')) {
                    content = content.replace(/import React(?:,.*?)? from 'react';/, "$&\nimport { Link } from 'react-router-dom';");
                }

                fs.writeFileSync(fullPath, content);
                console.log(`Updated links in ${fullPath}`);
                changedAny = true;
            }
        }
    });

    return changedAny;
}

processDirectory('./src/components');
processDirectory('./src/pages');
console.log('Finished updating links.');
