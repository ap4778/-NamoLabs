const fs = require('fs');

const pPath = 'x:/NamoLabs/NamoLabs/src/pages/Products/ProductDetail.tsx';
let productStr = fs.readFileSync(pPath, 'utf8');
productStr = productStr.replace(
  '          <div>\n            <SectionLabel>Overview</SectionLabel>\n            <p className="font-body text-ink leading-relaxed" style={{ fontSize: \'17px\', lineHeight: \'1.75\' }}>\n              {product.description}\n            </p>\n          </div>',
  '          <div>\n            <SectionLabel>Overview</SectionLabel>\n            <div className="mt-6 pl-6 md:pl-8 border-l border-ink/10 hover:border-lime transition-colors duration-500">\n              <p className="font-body text-ink/90" style={{ fontSize: \'clamp(18px, 1.5vw, 22px)\', lineHeight: \'1.75\', letterSpacing: \'-0.01em\' }}>\n                {product.description}\n              </p>\n            </div>\n          </div>'
);
fs.writeFileSync(pPath, productStr);

const sPath = 'x:/NamoLabs/NamoLabs/src/pages/Services/ServiceDetail.tsx';
let serviceStr = fs.readFileSync(sPath, 'utf8');
serviceStr = serviceStr.replace(
  '          <div>\n            <SectionLabel>Overview</SectionLabel>\n            <p className="font-body text-ink leading-relaxed" style={{ fontSize: \'17px\', lineHeight: \'1.75\' }}>\n              {service.overview}\n            </p>\n          </div>',
  '          <div>\n            <SectionLabel>Overview</SectionLabel>\n            <div className="mt-6 pl-6 md:pl-8 border-l border-ink/10 hover:border-lime transition-colors duration-500">\n              <p className="font-body text-ink/90" style={{ fontSize: \'clamp(18px, 1.5vw, 22px)\', lineHeight: \'1.75\', letterSpacing: \'-0.01em\' }}>\n                {service.overview}\n              </p>\n            </div>\n          </div>'
);
fs.writeFileSync(sPath, serviceStr);
