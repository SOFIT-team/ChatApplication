import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

if (process.platform === 'win32' && !process.env.ESBUILD_BINARY_PATH) {
    process.env.ESBUILD_BINARY_PATH = path.join(
        rootDir,
        'node_modules',
        '@esbuild',
        'win32-x64',
        'esbuild.exe'
    );
}

const viteCliPath = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
await import(pathToFileURL(viteCliPath).href);
