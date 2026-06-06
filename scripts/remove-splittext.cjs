const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const files = [];
walkDir('x:/NamoLabs/NamoLabs/src/pages', f => files.push(f));
files.push('x:/NamoLabs/NamoLabs/src/components/home/Hero.tsx');

files.forEach(filePath => {
  if (filePath.endsWith('.tsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Remove import
    content = content.replace(/import { SplitText } from 'gsap\/SplitText'\n/g, '');
    
    // Remove split init
    content = content.replace(/const split = new SplitText\(headingRef\.current, \{ type: 'chars' \}\)/g, '');
    content = content.replace(/const split = new SplitText\(headlineRef\.current, \{ type: 'chars,words' \}\)/g, '');
    content = content.replace(/const chars = split\.chars\n/g, '');
    
    // Replace split.chars with headingRef.current or headlineRef.current
    content = content.replace(/split\.chars/g, 'headingRef.current');
    
    // For Hero.tsx it uses chars variable
    content = content.replace(/tl\.set\(chars,/g, 'tl.set(headlineRef.current,');
    content = content.replace(/tl\.to\(chars,/g, 'tl.to(headlineRef.current,');
    
    // Remove staggers
    content = content.replace(/, stagger: 0\.018/g, '');
    
    // Remove split.revert calls
    content = content.replace(/\.call\(\(\) => split\.revert\(\)\)/g, '');
    content = content.replace(/onComplete: \(\) => split\.revert\(\),?/g, '');
    content = content.replace(/split\.revert\(\)/g, '');
    
    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Updated:', filePath);
    }
  }
});
