const fs = require('fs');
const path = require('path');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  if (content.includes('gsap.fromTo(') && content.includes('split.chars')) {
    // Standard fromTo files
    const regex = /const split = new SplitText\([\s\S]*?onComplete: \(\) => split\.revert\(\),?\s*\}\s*\)/;
    const match = content.match(regex);
    if (match) {
      // Avoid double wrapping
      if (!content.includes('document.fonts.ready.then')) {
        const wrapped = `gsap.set(headingRef.current, { opacity: 0 })\n      document.fonts.ready.then(() => {\n        gsap.set(headingRef.current, { opacity: 1 })\n        ${match[0].replace(/\r?\n/g, '\n        ')}\n      })`;
        content = content.replace(match[0], wrapped);
      }
    }
  } else if (filePath.includes('Hero.tsx')) {
    // Hero.tsx
    const regex = /const split = new SplitText\([\s\S]*?'-=0\.3'\s*\)/;
    const match = content.match(regex);
    if (match) {
      if (!content.includes('document.fonts.ready.then')) {
        const wrapped = `gsap.set(headlineRef.current, { opacity: 0 })\n      gsap.set([subRef.current, ctaRef.current], { opacity: 0 })\n      document.fonts.ready.then(() => {\n        gsap.set(headlineRef.current, { opacity: 1 })\n        ${match[0].replace(/\r?\n/g, '\n        ')}\n      })`;
        content = content.replace(match[0], wrapped);
      }
    }
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed:', filePath);
  }
}

const files = [
  'x:/NamoLabs/NamoLabs/src/pages/Services/ServiceDetail.tsx',
  'x:/NamoLabs/NamoLabs/src/pages/Research/Research.tsx',
  'x:/NamoLabs/NamoLabs/src/pages/Products/Products.tsx',
  'x:/NamoLabs/NamoLabs/src/pages/Products/ProductDetail.tsx',
  'x:/NamoLabs/NamoLabs/src/pages/Careers/Careers.tsx',
  'x:/NamoLabs/NamoLabs/src/pages/Careers/RoleDetail.tsx',
  'x:/NamoLabs/NamoLabs/src/pages/About/About.tsx',
  'x:/NamoLabs/NamoLabs/src/components/home/Hero.tsx'
];

files.forEach(f => {
  if (fs.existsSync(f)) {
    processFile(f);
  }
});
