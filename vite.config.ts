import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// 빌드 결과(docs/index.html)는 CSS·JS가 모두 들어간 파일 하나입니다.
// GitHub Pages(main 브랜치 /docs 폴더)로 배포되고, 그 파일을 그대로 메신저로 보내도 됩니다.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: { outDir: 'docs', emptyOutDir: true },
});
