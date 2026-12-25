import { domTransform } from './jsx-config';
import { defineConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      // Only cx is used. Skip unrelated CommonJS modules in the root barrel.
      'isa-util': 'isa-util/format',
      // 어느 파일에서나 접근 가능하도록 jsx-runtime 절대 경로 별칭 설정
      'jsx-runtime': path.resolve(__dirname, 'jsx-runtime.js'),
    },
  },
  build: {
    lib: {
      // 컴포넌트들을 한곳에서 export 하는 파일(예: lib/index.ts)을 진입점으로 설정하세요.
      entry: path.resolve(__dirname, 'lib/index.ts'),
      name: 'AsharyuDesignWeb',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => format === 'cjs' ? 'index.cjs' : `index.${format}.js`,
      cssFileName: 'asharyu-design-web',
    },
    rollupOptions: {
      // 외부 라이브러리가 있다면 여기에 추가하여 번들에 포함되지 않게 합니다.
      external: [],
    },
  },
  oxc: domTransform,
});
