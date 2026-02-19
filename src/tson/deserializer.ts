import * as spec from './spec.js';

const textDecoder = new TextDecoder('utf-8');

export class TsonError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TsonError';
  }
}

export class TsonDeserializer {
  private view: DataView;
  private buf: Uint8Array;
  private offset: number;

  constructor(data: Uint8Array | ArrayBuffer) {
    if (data instanceof ArrayBuffer) {
      this.buf = new Uint8Array(data);
    } else {
      this.buf = data;
    }
    this.view = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength);
    this.offset = 0;
  }

  readType(): number {
    const t = this.view.getUint8(this.offset);
    this.offset += 1;
    return t;
  }

  readLength(): number {
    const len = this.view.getUint32(this.offset, true);
    this.offset += 4;
    return len;
  }

  readBool(): boolean {
    const val = this.view.getUint8(this.offset);
    this.offset += 1;
    return val > 0;
  }

  readInteger(): number {
    const val = this.view.getInt32(this.offset, true);
    this.offset += 4;
    return val;
  }

  readDouble(): number {
    const val = this.view.getFloat64(this.offset, true);
    this.offset += 8;
    return val;
  }

  readString(): string {
    const start = this.offset;
    while (this.buf[this.offset] !== 0) {
      this.offset++;
    }
    const strBytes = this.buf.subarray(start, this.offset);
    this.offset++; // skip null terminator
    return textDecoder.decode(strBytes);
  }

  readObject(): any {
    const type = this.readType();

    switch (type) {
      case spec.NULL_TYPE:
        return null;
      case spec.BOOL_TYPE:
        return this.readBool();
      case spec.INTEGER_TYPE:
        return this.readInteger();
      case spec.DOUBLE_TYPE:
        return this.readDouble();
      case spec.STRING_TYPE:
        return this.readString();
      case spec.LIST_TYPE:
        return this.readList();
      case spec.MAP_TYPE:
        return this.readMap();
      case spec.LIST_STRING_TYPE:
        return this.readStringList();
      case spec.LIST_UINT8_TYPE:
        return this.readTypedNumList(Uint8Array, 1);
      case spec.LIST_UINT16_TYPE:
        return this.readTypedNumList(Uint16Array, 2);
      case spec.LIST_UINT32_TYPE:
        return this.readTypedNumList(Uint32Array, 4);
      case spec.LIST_INT8_TYPE:
        return this.readTypedNumList(Int8Array, 1);
      case spec.LIST_INT16_TYPE:
        return this.readTypedNumList(Int16Array, 2);
      case spec.LIST_INT32_TYPE:
        return this.readTypedNumList(Int32Array, 4);
      case spec.LIST_INT64_TYPE: {
        // Read as raw bytes (BigInt64Array not universally supported in the same way)
        const len = this.readLength();
        const byteLen = len * 8;
        const copy = this.buf.slice(this.offset, this.offset + byteLen);
        this.offset += byteLen;
        return new Float64Array(copy.buffer, copy.byteOffset, len);
      }
      case spec.LIST_UINT64_TYPE: {
        const len = this.readLength();
        const byteLen = len * 8;
        const copy = this.buf.slice(this.offset, this.offset + byteLen);
        this.offset += byteLen;
        return new Float64Array(copy.buffer, copy.byteOffset, len);
      }
      case spec.LIST_FLOAT32_TYPE:
        return this.readTypedNumList(Float32Array, 4);
      case spec.LIST_FLOAT64_TYPE:
        return this.readTypedNumList(Float64Array, 8);
      default:
        throw new TsonError(`Unknown type code: ${type}`);
    }
  }

  readList(): any[] {
    const len = this.readLength();
    const result: any[] = [];
    for (let i = 0; i < len; i++) {
      result.push(this.readObject());
    }
    return result;
  }

  readMap(): Record<string, any> {
    const len = this.readLength();
    const result: Record<string, any> = {};
    for (let i = 0; i < len; i++) {
      const key = this.readObject();
      if (typeof key !== 'string') {
        throw new TsonError('Map key must be a string');
      }
      result[key] = this.readObject();
    }
    return result;
  }

  private readTypedNumList<T extends ArrayBufferView>(
    Ctor: new (buffer: ArrayBuffer, byteOffset: number, length: number) => T,
    elementSize: number
  ): T {
    const len = this.readLength();
    const byteLen = len * elementSize;
    // Copy to ensure proper alignment
    const copy = this.buf.slice(this.offset, this.offset + byteLen);
    this.offset += byteLen;
    return new Ctor(copy.buffer, copy.byteOffset, len);
  }

  readStringList(): string[] {
    const totalBytes = this.readLength();
    const result: string[] = [];
    let bytesRead = 0;
    while (bytesRead < totalBytes) {
      const start = this.offset;
      while (this.buf[this.offset] !== 0) {
        this.offset++;
      }
      const strBytes = this.buf.subarray(start, this.offset);
      this.offset++; // skip null terminator
      bytesRead += (this.offset - start);
      result.push(textDecoder.decode(strBytes));
    }
    return result;
  }
}

export function decodeTSON(data: Uint8Array | ArrayBuffer): any {
  const ds = new TsonDeserializer(data);

  // Read version
  const version = ds.readObject();
  if (version !== spec.TSON_SPEC_VERSION) {
    throw new TsonError(
      `TSON version mismatch, found: ${version}, expected: ${spec.TSON_SPEC_VERSION}`
    );
  }

  return ds.readObject();
}
