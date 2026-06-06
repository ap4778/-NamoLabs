const fs = require('fs');

let services = fs.readFileSync('x:/NamoLabs/NamoLabs/src/pages/Services/Services.tsx', 'utf8');

// The block starts with:
//      if (!headingRef.current || !heroRef.current) return
//      gsap.set(headingRef.current, { opacity: 0 })
//      if (sub) gsap.set(sub, { opacity: 0 })

services = services.replace(
  '      if (!headingRef.current || !heroRef.current) return\n      gsap.set(headingRef.current, { opacity: 0 })\n      if (sub) gsap.set(sub, { opacity: 0 })',
  '      if (!headingRef.current || !heroRef.current) return\n      const sub = heroRef.current.querySelector(\'.hero-sub\')\n      gsap.set(headingRef.current, { opacity: 0 })\n      if (sub) gsap.set(sub, { opacity: 0 })'
);

services = services.replace(
  '        const split = new SplitText(headingRef.current, { type: \'chars\' })\n              const sub = heroRef.current.querySelector(\'.hero-sub\')',
  '        const split = new SplitText(headingRef.current, { type: \'chars\' })'
);

fs.writeFileSync('x:/NamoLabs/NamoLabs/src/pages/Services/Services.tsx', services);
