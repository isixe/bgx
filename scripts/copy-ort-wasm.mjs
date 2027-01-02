// 把 onnxruntime-web 的 asyncify 版 WASM 以 gzip 形式生成到 public/wasm/。
//
// 为什么压缩：Cloudflare Pages 限制单个静态文件不超过 25 MiB，而 onnxruntime-web 1.24.3 的
// ort-wasm-simd-threaded.asyncify.wasm 为 25.93 MiB（gzip 后约 6.1 MiB）。
// 运行时由 src/workers/ort-wasm.ts 的 decodeOrtWasm() 在 fetch 之后解压，再作为
// env.wasm.wasmBinary 交给 ORT。
//
// 升级 onnxruntime-web 后重新执行 `pnpm install`（或 `node scripts/copy-ort-wasm.mjs`）即可
// 重新生成，记得把更新后的 public/wasm/ort-wasm-simd-threaded.asyncify.wasm.gz 一起提交。
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE_NAME = 'ort-wasm-simd-threaded.asyncify.wasm';
const SRC = join(ROOT, 'node_modules', 'onnxruntime-web', 'dist', FILE_NAME);
const OUT = join(ROOT, 'public', 'wasm', `${FILE_NAME}.gz`);

if (!existsSync(SRC)) {
  console.warn(`[ort-wasm] source not found, skipping: ${SRC}`);
  process.exit(0);
}

const mib = (bytes) => `${(bytes / 1048576).toFixed(2)} MiB`;
const wasm = readFileSync(SRC);
const gz = gzipSync(wasm, { level: 9 });
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, gz);
console.log(
  `[ort-wasm] ${mib(wasm.length)} -> ${mib(gz.length)} (gzip) => public/wasm/${FILE_NAME}.gz`,
);
