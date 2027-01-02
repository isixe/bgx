// onnxruntime-web/webgpu 内置的是 asyncify 版 WASM 胶水，必须加载与之 ABI 匹配的
// ort-wasm-simd-threaded.asyncify.wasm（由 scripts/copy-ort-wasm.mjs 以 gzip 形式生成到 public/wasm/），
// 否则后端初始化会失败。压缩是为了绕过 Cloudflare Pages 的 25 MiB 单文件限制。
// 主线程与 worker 共用同一常量与解码函数，避免两处路径或行为不一致。
export const ORT_WASM_URL = '/wasm/ort-wasm-simd-threaded.asyncify.wasm.gz';

function isWasmBinary(head: Uint8Array): boolean {
  // "\0asm"
  return (
    head.length >= 4 && head[0] === 0x00 && head[1] === 0x61 && head[2] === 0x73 && head[3] === 0x6d
  );
}

function isGzip(head: Uint8Array): boolean {
  return head.length >= 2 && head[0] === 0x1f && head[1] === 0x8b;
}

// 把 fetch 回来的 ORT WASM 负载解成明文 wasm。
// - 宿主对 .gz 自动附加 Content-Encoding: gzip 时，fetch 会透明解压，拿到的已是明文 wasm，直接返回；
// - 否则负载是 gzip 字节流，用 DecompressionStream('gzip') 解压（浏览器、Worker、Electron 均可用）。
export async function decodeOrtWasm(payload: ArrayBuffer): Promise<ArrayBuffer> {
  const head = new Uint8Array(payload, 0, Math.min(payload.byteLength, 4));
  if (isWasmBinary(head)) {
    return payload;
  }
  if (!isGzip(head)) {
    throw new Error('Unexpected ORT WASM payload: neither wasm nor gzip');
  }
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('DecompressionStream is unavailable; cannot decompress ORT WASM');
  }
  const source = new Blob([payload]).stream();
  const wasm = await new Response(
    source.pipeThrough(new DecompressionStream('gzip')),
  ).arrayBuffer();
  if (!isWasmBinary(new Uint8Array(wasm, 0, Math.min(wasm.byteLength, 4)))) {
    throw new Error('Decompressed ORT WASM payload is not a wasm binary');
  }
  return wasm;
}
