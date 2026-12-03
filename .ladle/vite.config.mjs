// Ladle runs its own Vite; give it the same Tailwind plugin the site uses.
import tailwindcss from '@tailwindcss/vite';
export default { plugins: [tailwindcss()] };
