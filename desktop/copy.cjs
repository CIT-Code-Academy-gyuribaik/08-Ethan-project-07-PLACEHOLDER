// copies the one-file game (../dist/placeholder.html) next to the app, so the app always has the newest build
const fs = require('fs'), path = require('path');
fs.copyFileSync(path.join(__dirname, '..', 'dist', 'placeholder.html'), path.join(__dirname, 'game.html'));
console.log('copied dist/placeholder.html -> desktop/game.html');
