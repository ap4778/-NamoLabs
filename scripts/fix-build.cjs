const fs = require('fs');

// Fix Services.tsx
let services = fs.readFileSync('x:/NamoLabs/NamoLabs/src/pages/Services/Services.tsx', 'utf8');
services = services.replace(
  '      if (!headingRef.current || !heroRef.current) return\n      gsap.set(headingRef.current, { opacity: 0 })\n      if (sub) gsap.set(sub, { opacity: 0 })',
  '      if (!headingRef.current || !heroRef.current) return\n      const sub = heroRef.current.querySelector(\'.hero-sub\')\n      gsap.set(headingRef.current, { opacity: 0 })\n      if (sub) gsap.set(sub, { opacity: 0 })'
);
fs.writeFileSync('x:/NamoLabs/NamoLabs/src/pages/Services/Services.tsx', services);

// Fix Hero.tsx
let hero = fs.readFileSync('x:/NamoLabs/NamoLabs/src/components/home/Hero.tsx', 'utf8');
hero = hero.replace(
  '      document.fonts.ready.then(() => {\n        gsap.set(headlineRef.current, { opacity: 1 })\n        const split = new SplitText(headlineRef.current, { type: \'chars,words\' })',
  '      let split: any = null;\n      document.fonts.ready.then(() => {\n        gsap.set(headlineRef.current, { opacity: 1 })\n        split = new SplitText(headlineRef.current, { type: \'chars,words\' })'
);
hero = hero.replace('split.revert()', 'split?.revert()');
fs.writeFileSync('x:/NamoLabs/NamoLabs/src/components/home/Hero.tsx', hero);
