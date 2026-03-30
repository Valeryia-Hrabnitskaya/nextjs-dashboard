import nextVitals from 'eslint-config-next/core-web-vitals';

// For ESLint 8, flat config is still experimental
// You may need to install @eslint/js if you want recommended rules
const config = [
  // Convert the Next.js config to flat config format
  ...(Array.isArray(nextVitals) ? nextVitals : [nextVitals]),
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts']
  }
];

export default config;