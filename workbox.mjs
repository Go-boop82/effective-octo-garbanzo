import pkg from npx workbox-cli wizard;
const { injectManifest } = pkg;npx workbox-cli wizard

injectManifest({
  globDirectory: 'dist',
  globPatterns: [
    '**/*.{html,js,css,png,webp,jpg}',
  ],
  swSrc: 'dist/pwabuilder-sw.js',
  swDest: 'dist/pwabuilder-sw.js',
});