import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Tailwind preflight는 img 등에 display:block과 vertical-align:middle를 함께 넣는다.
// block에서는 vertical-align이 무시되므로, 빌드 CSS에서 그 선언만 뺀다.
const IGNORED_VERTICAL_ALIGN =
  'img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}';
const BLOCK_REPLACED =
  'img,svg,video,canvas,audio,iframe,embed,object{display:block}';

function stripIgnoredVerticalAlign(): Plugin {
  const strip = (code: string) => code.replaceAll(IGNORED_VERTICAL_ALIGN, BLOCK_REPLACED);
  return {
    name: 'strip-ignored-vertical-align',
    enforce: 'post',
    transform(code) {
      if (!code.includes(IGNORED_VERTICAL_ALIGN)) return null;
      return strip(code);
    },
    generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === 'asset' && typeof item.source === 'string') {
          item.source = strip(item.source);
        } else if (item.type === 'chunk') {
          item.code = strip(item.code);
        }
      }
    },
  };
}

// 빌드 결과(docs/index.html)는 CSS·JS가 모두 들어간 파일 하나입니다.
// GitHub Pages(main 브랜치 /docs 폴더)로 배포되고, 그 파일을 그대로 메신저로 보내도 됩니다.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile(), stripIgnoredVerticalAlign()],
  build: { outDir: 'docs', emptyOutDir: true },
});
