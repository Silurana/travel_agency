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
        } else if (file.endsWith('.jsx')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk(path.join(__dirname, '../src'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;

    // 1. Navbar.jsx - textAlign="center" -> align="center"
    content = content.replace(/textAlign="center"/g, 'align="center"');

    // 2. Grid alignItems="center" -> sx={{ alignItems: 'center' }}
    content = content.replace(/<Grid container spacing={(\d+)} alignItems="center">/g, '<Grid container spacing={$1} sx={{ alignItems: \'center\' }}>');

    // 3. Grid item xs=...
    content = content.replace(/<Grid item xs={([^}]+)} md={([^}]+)} key={([^}]+)}>/g, '<Grid size={{ xs: $1, md: $2 }} key={$3}>');
    content = content.replace(/<Grid item xs={([^}]+)} md={([^}]+)}>/g, '<Grid size={{ xs: $1, md: $2 }}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)} md={([^}]+)} key={([^}]+)}>/g, '<Grid size={{ xs: $1, sm: $2, md: $3 }} key={$4}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)} md={([^}]+)}>/g, '<Grid size={{ xs: $1, sm: $2, md: $3 }}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)} key={([^}]+)} sx={{ textAlign: 'center' }}>/g, '<Grid size={{ xs: $1, sm: $2 }} key={$3} sx={{ textAlign: \'center\' }}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)} md={([^}]+)} key={([^}]+)} sx={{ textAlign: 'center' }}>/g, '<Grid size={{ xs: $1, sm: $2, md: $3 }} key={$4} sx={{ textAlign: \'center\' }}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)} key={([^}]+)}>/g, '<Grid size={{ xs: $1, sm: $2 }} key={$3}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)} sx={{ textAlign: 'center' }}>/g, '<Grid size={{ xs: $1, sm: $2 }} sx={{ textAlign: \'center\' }}>');
    content = content.replace(/<Grid item xs={([^}]+)} sm={([^}]+)}>/g, '<Grid size={{ xs: $1, sm: $2 }}>');
    content = content.replace(/<Grid item xs={([^}]+)} sx={{ textAlign: 'center', mt: 4 }}>/g, '<Grid size={{ xs: $1 }} sx={{ textAlign: \'center\', mt: 4 }}>');
    content = content.replace(/<Grid item xs={([^}]+)}>/g, '<Grid size={{ xs: $1 }}>');

    // 4. Typography paragraph
    content = content.replace(/<Typography variant="body1" color="text\.secondary" paragraph>/g, '<Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>');

    // 5. InputProps
    content = content.replace(/InputProps={{\s+sx: \{ borderRadius: '50px' \}\s+}}/g, 'slotProps={{ input: { sx: { borderRadius: \'50px\' } } }}');
    content = content.replace(/InputProps={{\s+sx: \{ pb: 1 \}\s+}}/g, 'slotProps={{ input: { sx: { pb: 1 } } }}');
    // For Destinations.jsx multi-line InputProps (assuming same structure as Home.jsx, but let's check it manually if needed)
    
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
