/** @type {import('@ladle/react').UserConfig} */
export default {
  stories: 'src/components/**/*.stories.tsx',
  viteConfig: '.ladle/vite.config.mjs',
  outDir: 'dist-ladle',
  defaultStory: 'site--home',
};
