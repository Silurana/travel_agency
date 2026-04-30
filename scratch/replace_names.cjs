const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk(path.join(__dirname, '../src'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;

    // Replace LUMIÈRE, Lumière, etc. with Luxury
    content = content.replace(/LUMIÈRE/g, 'LUXURY');
    content = content.replace(/Lumière/g, 'Luxury');
    
    // Replace $ with ₹
    // Careful not to replace regex $ or string interpolation ${}
    // We only want to replace $ followed by a digit or inside price strings
    content = content.replace(/\$(\d)/g, '₹$1');

    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
