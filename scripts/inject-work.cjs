const fs = require('fs');

const path = 'x:/NamoLabs/NamoLabs/src/pages/Services/Services.tsx';
let content = fs.readFileSync(path, 'utf8');

// Add import
content = content.replace(
  "import { DOMAIN_COLORS } from '../../data/services'",
  "import { DOMAIN_COLORS } from '../../data/services'\nimport { WorkCaseStudies } from '../../components/WorkCaseStudies'"
);
// Fallback if import is different
content = content.replace(
  "import { SERVICES, DOMAIN_COLORS } from '../../data/services'",
  "import { SERVICES, DOMAIN_COLORS } from '../../data/services'\nimport { WorkCaseStudies } from '../../components/WorkCaseStudies'"
);

// Inject component before "How We Engage"
content = content.replace(
  "      {/* How We Engage */}",
  "      {/* Work & Case Studies */}\n      <WorkCaseStudies />\n\n      {/* How We Engage */}"
);

fs.writeFileSync(path, content);
