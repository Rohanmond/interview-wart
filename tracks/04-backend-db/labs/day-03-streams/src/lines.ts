import { Transform } from 'node:stream';

/**
 * Day 3 · Task A — YOUR FILE. Spec in ../README.md.
 *
 * A Transform that takes raw bytes/strings in and pushes ONE line (string, no newline) per push, in objectMode.
 * Must handle: lines split across chunks, \r\n, a last line without a trailing newline, multi-byte UTF-8
 * characters split across chunks, and it must skip empty lines.
 */
export function lineSplitter(): Transform {
  // TODO(Rohan): implement with new Transform({ readableObjectMode: true, transform(chunk, enc, cb) {...}, flush(cb) {...} })
  throw new Error('lineSplitter: not implemented yet');
}
