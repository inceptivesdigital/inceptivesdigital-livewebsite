/**
 * Generates crisp inline SVG data-URI logos for automation, ML, and enterprise
 * technologies that do not have standalone raster/SVG assets in /public/assets.
 */
const svgDataUri = (inner) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${inner}</svg>`
  )}`;

const badge = (bg, glyph) =>
  svgDataUri(`<rect x="4" y="4" width="56" height="56" rx="14" fill="${bg}"/>${glyph}`);

export const TECH_LOGOS = {
  // RPA & Workflow Platforms
  uipath: badge(
    '#FA4616',
    '<text x="32" y="41" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="26" fill="#FFFFFF">Ui</text>'
  ),
  automationAnywhere: badge(
    '#FF5A00',
    '<path d="M18 44L32 16l14 28h-7l-7-15-7 15h-7z" fill="#FFFFFF"/><circle cx="32" cy="41" r="4" fill="#FFFFFF"/>'
  ),
  bluePrism: badge(
    '#005EB8',
    '<polygon points="32,14 50,46 14,46" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linejoin="round"/><polygon points="32,25 41,42 23,42" fill="#FFFFFF"/>'
  ),
  powerAutomate: badge(
    '#0066FF',
    '<path d="M16 20h18l12 12-12 12H16l12-12-12-12z" fill="#FFFFFF" opacity="0.95"/><path d="M26 20h14l10 12-10 12H26l10-12-10-12z" fill="#7CC4FF" opacity="0.75"/>'
  ),
  serviceNow: badge(
    '#293E40',
    '<circle cx="32" cy="34" r="16" fill="none" stroke="#81B5A1" stroke-width="6"/><circle cx="32" cy="34" r="6" fill="#FFFFFF"/>'
  ),

  // Low-Code & Integration
  zapier: badge(
    '#FF4A00',
    '<g stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"><line x1="32" y1="14" x2="32" y2="50"/><line x1="14" y1="32" x2="50" y2="32"/><line x1="19" y1="19" x2="45" y2="45"/><line x1="45" y1="19" x2="19" y2="45"/></g><circle cx="32" cy="32" r="5" fill="#FF4A00"/>'
  ),
  make: badge(
    '#6D00CC',
    '<rect x="14" y="20" width="9" height="24" rx="2" fill="#FFFFFF" transform="rotate(-12 18 32)"/><rect x="27.5" y="18" width="9" height="28" rx="2" fill="#E0B3FF"/><rect x="41" y="20" width="9" height="24" rx="2" fill="#FFFFFF" transform="rotate(12 45 32)"/>'
  ),
  n8n: badge(
    '#EA4B71',
    '<circle cx="18" cy="32" r="5.5" fill="#FFFFFF"/><circle cx="34" cy="22" r="5.5" fill="#FFFFFF"/><circle cx="46" cy="40" r="5.5" fill="#FFFFFF"/><path d="M23 30l6-5M23 33l18 6" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>'
  ),
  mulesoft: badge(
    '#00A0DF',
    '<circle cx="32" cy="32" r="18" fill="none" stroke="#FFFFFF" stroke-width="4.5"/><path d="M22 40V24l10 11 10-11v16" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
  ),
  boomi: badge(
    '#3B49DF',
    '<circle cx="24" cy="32" r="9" fill="none" stroke="#FFFFFF" stroke-width="4.5"/><circle cx="40" cy="32" r="9" fill="none" stroke="#93C5FD" stroke-width="4.5"/>'
  ),

  // Enterprise Systems
  sap: badge(
    '#0FAAFF',
    '<polygon points="10,21 54,21 44,43 10,43" fill="#005792"/><text x="29" y="37" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="16" fill="#FFFFFF">SAP</text>'
  ),
  oracle: badge(
    '#F80000',
    '<rect x="14" y="23" width="36" height="18" rx="9" fill="none" stroke="#FFFFFF" stroke-width="5"/>'
  ),
  salesforce: badge(
    '#00A1E0',
    '<path d="M22 42h22a8 8 0 0 0 1-15.9A11 11 0 0 0 24 23a9 9 0 0 0-2 19z" fill="#FFFFFF"/>'
  ),
  dynamics: badge(
    '#002050',
    '<polygon points="20,14 44,24 20,34" fill="#3B82F6"/><polygon points="20,28 46,38 20,50" fill="#60A5FA"/>'
  ),

  // Orchestration & MLOps
  airflow: badge(
    '#017CEE',
    '<path d="M32 14c7 0 10 6 5 11l-5 7V14zm18 18c0 7-6 10-11 5l-7-5h18zM32 50c-7 0-10-6-5-11l5-7v18zM14 32c0-7 6-10 11-5l7 5H14z" fill="#FFFFFF"/>'
  ),
  prefect: badge(
    '#024DFD',
    '<path d="M22 48V16h14a10 10 0 0 1 0 20H22" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>'
  ),
  mlflow: badge(
    '#0194E2',
    '<circle cx="32" cy="32" r="16" fill="none" stroke="#FFFFFF" stroke-width="4.5"/><path d="M22 34c4-8 16-8 20 0" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>'
  ),
  kubeflow: badge(
    '#326CE5',
    '<polygon points="32,14 48,23 48,41 32,50 16,41 16,23" fill="none" stroke="#FFFFFF" stroke-width="4"/><circle cx="32" cy="32" r="6" fill="#FFFFFF"/>'
  ),
  dvc: badge(
    '#945DD6',
    '<polygon points="32,14 50,32 32,50 14,32" fill="none" stroke="#FFFFFF" stroke-width="4.5"/><circle cx="27" cy="31" r="2.5" fill="#FFFFFF"/><circle cx="37" cy="31" r="2.5" fill="#FFFFFF"/>'
  ),

  // ML Models
  xgboost: badge(
    '#1890FF',
    '<path d="M18 18l28 28M46 18L18 46" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/><circle cx="32" cy="32" r="5" fill="#1890FF" stroke="#FFFFFF" stroke-width="3"/>'
  ),
  randomForest: badge(
    '#10B981',
    '<circle cx="32" cy="18" r="5" fill="#FFFFFF"/><circle cx="20" cy="34" r="4.5" fill="#FFFFFF"/><circle cx="44" cy="34" r="4.5" fill="#FFFFFF"/><circle cx="15" cy="47" r="3.5" fill="#FFFFFF"/><circle cx="26" cy="47" r="3.5" fill="#FFFFFF"/><circle cx="38" cy="47" r="3.5" fill="#FFFFFF"/><circle cx="49" cy="47" r="3.5" fill="#FFFFFF"/><path d="M32 23l-12 7M32 23l12 7M20 38l-5 6M20 38l6 6M44 38l-6 6M44 38l5 6" stroke="#FFFFFF" stroke-width="2.5"/>'
  ),
  catboost: badge(
    '#F59E0B',
    '<path d="M18 44l14-26 14 26H18z" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linejoin="round"/><circle cx="32" cy="36" r="4" fill="#FFFFFF"/>'
  ),

  // Vector DBs & Search
  pinecone: badge(
    '#1C17FF',
    '<polygon points="32,14 48,28 32,50 16,28" fill="none" stroke="#FFFFFF" stroke-width="4"/><line x1="16" y1="28" x2="48" y2="28" stroke="#FFFFFF" stroke-width="3"/>'
  ),
  weaviate: badge(
    '#00B87C',
    '<path d="M14 22l8 22 10-16 10 16 8-22" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
  ),
  faiss: badge(
    '#0866FF',
    '<rect x="16" y="16" width="12" height="12" rx="2" fill="#FFFFFF"/><rect x="36" y="16" width="12" height="12" rx="2" fill="#93C5FD"/><rect x="16" y="36" width="12" height="12" rx="2" fill="#93C5FD"/><rect x="36" y="36" width="12" height="12" rx="2" fill="#FFFFFF"/>'
  ),
  chromadb: badge(
    '#FF6446',
    '<circle cx="26" cy="32" r="10" fill="none" stroke="#FFFFFF" stroke-width="4.5"/><circle cx="38" cy="32" r="10" fill="none" stroke="#FDE047" stroke-width="4.5"/>'
  ),
  elasticsearch: badge(
    '#00BFB3',
    '<path d="M18 22h24a6 6 0 0 1 0 12H18z" fill="#FFFFFF"/><path d="M18 32h20a6 6 0 0 1 0 12H18z" fill="#FDE047"/>'
  ),

  // Cloud AI & Compute
  awsSageMaker: badge(
    '#FF9900',
    '<circle cx="32" cy="20" r="4.5" fill="#FFFFFF"/><circle cx="19" cy="38" r="4.5" fill="#FFFFFF"/><circle cx="45" cy="38" r="4.5" fill="#FFFFFF"/><path d="M32 24.5L19 33.5M32 24.5l13 9M23.5 38h17" stroke="#FFFFFF" stroke-width="3"/>'
  ),
  awsLambda: badge(
    '#FF9900',
    '<path d="M22 46l10-20-4-8h6l12 28h-6l-5-12-7 12h-6z" fill="#FFFFFF"/>'
  ),
  vertexAi: badge(
    '#4285F4',
    '<polygon points="32,15 48,44 16,44" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="15" r="4" fill="#FFFFFF"/><circle cx="48" cy="44" r="4" fill="#FFFFFF"/><circle cx="16" cy="44" r="4" fill="#FFFFFF"/>'
  ),
  azureMl: badge(
    '#0078D4',
    '<path d="M26 16h12v10l9 18H17l9-18V16z" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/><line x1="23" y1="16" x2="41" y2="16" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>'
  ),

  // System & Document Processing
  dbConnectivity: badge(
    '#0EA5E9',
    '<ellipse cx="32" cy="20" rx="14" ry="5" fill="#FFFFFF"/><path d="M18 20v12c0 2.8 6.3 5 14 5s14-2.2 14-5V20" fill="none" stroke="#FFFFFF" stroke-width="3.5"/><path d="M18 32v12c0 2.8 6.3 5 14 5s14-2.2 14-5V32" fill="none" stroke="#FFFFFF" stroke-width="3.5"/>'
  ),
  ocr: badge(
    '#0D9488',
    '<path d="M16 24v-8h8M40 16h8v8M48 40v8h-8M24 48h-8v-8" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><line x1="16" y1="32" x2="48" y2="32" stroke="#99F6E4" stroke-width="3.5"/>'
  ),
  docParsing: badge(
    '#4F46E5',
    '<rect x="20" y="14" width="24" height="36" rx="3" fill="none" stroke="#FFFFFF" stroke-width="4"/><line x1="26" y1="24" x2="38" y2="24" stroke="#FFFFFF" stroke-width="3.5"/><line x1="26" y1="32" x2="38" y2="32" stroke="#FFFFFF" stroke-width="3.5"/><line x1="26" y1="40" x2="34" y2="40" stroke="#FFFFFF" stroke-width="3.5"/>'
  ),
  dataExtraction: badge(
    '#059669',
    '<rect x="16" y="16" width="22" height="30" rx="3" fill="none" stroke="#FFFFFF" stroke-width="4"/><path d="M32 32h16m-5-5l5 5-5 5" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
  ),
  logging: badge(
    '#334155',
    '<rect x="14" y="16" width="36" height="32" rx="4" fill="none" stroke="#FFFFFF" stroke-width="4"/><path d="M22 27l5 5-5 5M31 37h11" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
  ),

  // Programming Languages (crisp vector SVGs, zero shadow)
  javascript: badge(
    '#F7DF1E',
    '<text x="46" y="48" text-anchor="end" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#000000">JS</text>'
  ),
  typescript: badge(
    '#3178C6',
    '<text x="48" y="48" text-anchor="end" font-family="Arial,sans-serif" font-weight="800" font-size="25" fill="#FFFFFF">TS</text>'
  ),
  python: svgDataUri(
    '<path d="M31.7 8C19.5 8 20.3 13.3 20.3 13.3v5.5h11.6v1.6H15.6S8 19.6 8 31.6c0 12 6.8 11.6 6.8 11.6h4.1v-5.6s-.2-6.8 6.7-6.8h11.5s6.5.1 6.5-6.3V14.4S44.6 8 31.7 8zm-6.4 3.7a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2z" fill="#3776AB"/><path d="M32.3 56c12.2 0 11.4-5.3 11.4-5.3v-5.5H32.1v-1.6h16.3S56 44.4 56 32.4c0-12-6.8-11.6-6.8-11.6h-4.1v5.6s.2 6.8-6.7 6.8H26.9s-6.5-.1-6.5 6.3v10.1S19.4 56 32.3 56zm6.4-3.7a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2z" fill="#FFD43B"/>'
  ),
  java: svgDataUri(
    '<path d="M24 41s-2.5 1.5 1.8 2c5.2.6 7.8.5 13.5-.6 0 0 1.5.9 3.6 1.7-12.8 5.5-29-.3-18.9-3.1zm-1.5-6.5s-2.8 2.1 1.5 2.5c5.6.6 10 .6 17.6-.8 0 0 1 .9 2.7 1.4-15.4 4.5-32.6.4-21.8-3.1z" fill="#5382A1"/><path d="M35 27.5c3.2 3.7-.8 7-.8 7s8.1-4.2 4.4-9.4c-3.5-4.9-6.2-7.3 8.3-15.6 0 0-22.7 5.7-11.9 18z" fill="#E76F00"/><path d="M48.5 46s1.8 1.5-2 2.7c-7.3 2.2-30.4 2.9-36.8.1-2.3-1 2-2.4 3.4-2.7 1.4-.3 2.2-.3 2.2-.3-2.5-1.8-16.4 3.5-7 5 25.4 4.1 46.3-1.9 40.2-4.8z" fill="#5382A1"/>'
  ),
  swift: badge(
    '#F05138',
    '<path d="M46.5 39.5c2.2-5.3.9-12.1-4-17.2 1.7 4.7.9 9.7-1.9 13.2-4.5-3.4-10.3-7.7-16.2-13.5 3.1 4.4 6.8 9 10.7 12.6-4.1-2.1-8.5-5.2-13-9.2 2.9 4.5 6.8 8.8 11.4 11.9-4.5 1.6-10 .7-15-2.7 3.8 5.8 11 9.1 18.6 8.3 3.7-.4 6.6-1.9 8.7-3.6 2.1 1.1 3.7 2.8 4.4 4.4 1-2.3.7-3.4-3.7-4.2z" fill="#FFFFFF"/>'
  ),
  kotlin: svgDataUri(
    '<defs><linearGradient id="kg" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0095D5"/><stop offset="50%" stop-color="#7F52FF"/><stop offset="100%" stop-color="#F88909"/></linearGradient></defs><polygon points="10,10 54,10 32,32 54,54 10,54" fill="url(#kg)"/>'
  ),
  golang: svgDataUri(
    '<path d="M8 27h10M6 32h11M9 37h9" stroke="#00ADD8" stroke-width="2.8" stroke-linecap="round"/><text x="38" y="40" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-style="italic" font-size="25" fill="#00ADD8">GO</text>'
  ),
  cpp: svgDataUri(
    '<polygon points="32,8 53,20 53,44 32,56 11,44 11,20" fill="#00599C"/><path d="M32 32v24l21-12V20L32 32z" fill="#004482" opacity="0.65"/><circle cx="29" cy="32" r="11" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="52 18" transform="rotate(35 29 32)"/><path d="M40 30h6m-3-3v6M48 30h6m-3-3v6" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>'
  ),
  dotnet: badge(
    '#512BD4',
    '<text x="32" y="40" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="20" fill="#FFFFFF">.NET</text>'
  ),
  nodejs: svgDataUri(
    '<polygon points="32,8 52,19.5 52,42.5 32,54 12,42.5 12,19.5" fill="#5FA04E"/><text x="32" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="16" fill="#FFFFFF">node</text>'
  ),
};
