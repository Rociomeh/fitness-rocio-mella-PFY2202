const { TextDecoder, TextEncoder } = require('node:util');
const { ReadableStream, WritableStream, TransformStream } = require('node:stream/web');
const { BroadcastChannel } = require('node:worker_threads');

const polyfills = {
  TextDecoder,
  TextEncoder,
  ReadableStream,
  WritableStream,
  TransformStream,
  BroadcastChannel
};

for (const [name, value] of Object.entries(polyfills)) {
  if (typeof globalThis[name] === 'undefined') {
    Object.defineProperty(globalThis, name, {
      value,
      writable: true,
      configurable: true
    });
  }
}