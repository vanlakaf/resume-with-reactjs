import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Déploiement « GitHub Pages projet » (https://user.github.io/repo/) :
  // remplacez la base par le nom du dépôt, ex. base: '/resume-with-reactjs/',
  base: '/',
});
