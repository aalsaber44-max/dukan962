export class PayloadTooLargeError extends Error {
  constructor() {
    super('Request body exceeds the configured limit.');
    this.name = 'PayloadTooLargeError';
  }
}

/**
 * @param {Request} request
 * @param {number} maxBytes
 * @returns {Promise<unknown>}
 */
export const readLimitedJsonBody = async (request, maxBytes) => {
  const contentLength = request.headers.get('content-length');
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) throw new TypeError('Invalid Content-Length header.');
    if (Number(contentLength) > maxBytes) throw new PayloadTooLargeError();
  }

  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError('Request body is empty.');

  /** @type {Uint8Array[]} */
  const chunks = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      throw new PayloadTooLargeError();
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(body));
};
