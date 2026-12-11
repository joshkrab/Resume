// Copy this file to config.js (git-ignored) and set your values.
//
// country: which header to show
//   'bulgaria' - Bulgaria · Authorized to work in Bulgaria (EU temporary protection) · Open to relocation
//   'sofia'    - Varna, Bulgaria (open to relocating to Sofia) · Authorized to work in Bulgaria
//   'oslo'     - Bulgaria · Relocating to Oslo, Norway (family based in Oslo)
//   'spain'    - Bulgaria · Open to relocation to Barcelona, Spain
//   'none'     - no header line (also used when config.js is missing, e.g. on GitHub Pages)
// phones: phone shown as the first contact for each country; a country without a phone shows none
// profile: which CV version to show
//   'backend'   - Software Engineer · Backend (default, also used when config.js is missing)
//   'fullstack' - Full-stack Engineer: React-first skills, summary and order of items
//   'ai'        - AI-Native Software Engineer: backend content with AI tooling first
window.CV_CONFIG = {
  country: 'bulgaria',
  profile: 'backend',
  phones: {
    // sofia: '+359 ...',
    // oslo: '+47 ...',
  },
};
