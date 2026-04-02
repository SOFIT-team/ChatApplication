import fs from 'fs';

const file = 'src/pages/GroupChat.jsx';
if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Fix mismatched </Link> for <a className="gallery-img view-all...
    content = content.replace(/<a className="gallery-img view-all([^>]*)>([\s\S]*?)<\/Link>/g, '<a className="gallery-img view-all$1>$2</a>');

    // Fix mangled <Link to="#" data-bs-dismiss="modal" aria-label="close className=" voice-icon="" ...
    content = content.replace(/<Link to="#" data-bs-dismiss="modal" aria-label="close className="([^>]+)>/g, '<Link to="#" data-bs-dismiss="modal" aria-label="Close" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center">');

    fs.writeFileSync(file, content);
    console.log('Fixed GroupChat.jsx');
}
