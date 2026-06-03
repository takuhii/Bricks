declare module 'pixelmatch' {
  function pixelmatch(
    img1: Uint8Array | Buffer,
    img2: Uint8Array | Buffer,
    output: Uint8Array | Buffer | null,
    width: number,
    height: number,
    options?: {
      threshold?: number;
      includeAA?: boolean;
      alpha?: number;
      aaColor?: [number, number, number];
      diffColor?: [number, number, number];
      diffColorAlt?: [number, number, number];
      diffMask?: boolean;
    }
  ): number;
  export default pixelmatch;
}

declare module 'pngjs' {
  import { Buffer } from 'node:buffer';

  interface PNGOptions {
    width?: number;
    height?: number;
    fill?: boolean;
    checkCRC?: boolean;
    deflateChunkSize?: number;
    deflateLevel?: number;
    deflateStrategy?: number;
    filterType?: number | number[];
    colorType?: number;
    inputColorType?: number;
    bitDepth?: number;
    inputHasAlpha?: boolean;
    bgColor?: { red: number; green: number; blue: number };
  }

  class PNG {
    width: number;
    height: number;
    data: Buffer;
    constructor(options?: PNGOptions);
    static sync: {
      read(buffer: Buffer, options?: PNGOptions): PNG;
      write(png: PNG): Buffer;
    };
  }

  export { PNG };
}
