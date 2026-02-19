import * as spec from './spec.js';

const textEncoder = new TextEncoder();

export class TsonError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TsonError';
  }
}

function computeSize(obj: any): number {
  if (obj === null || obj === undefined) {
    return 1; // type byte
  }
  if (typeof obj === 'boolean') {
    return 1 + 1; // type + value
  }
  if (typeof obj === 'string') {
    return 1 + textEncoder.encode(obj).byteLength + 1; // type + utf8 bytes + null
  }
  if (typeof obj === 'number') {
    if (Number.isInteger(obj) && obj >= -2147483648 && obj <= 2147483647) {
      return 1 + 4; // type + int32
    }
    return 1 + 8; // type + float64
  }
  if (Array.isArray(obj)) {
    return computeListSize(obj);
  }
  if (obj instanceof Uint8Array) {
    return 1 + 4 + obj.byteLength; // type + length + data
  }
  if (obj instanceof Int8Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (obj instanceof Int16Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (obj instanceof Uint16Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (obj instanceof Int32Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (obj instanceof Uint32Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (obj instanceof Float32Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (obj instanceof Float64Array) {
    return 1 + 4 + obj.byteLength;
  }
  if (typeof obj === 'object') {
    return computeMapSize(obj as Record<string, any>);
  }
  throw new TsonError(`Unknown object type: ${typeof obj}`);
}

function classifyList(arr: any[]): 'string' | 'int' | 'float' | 'mixed' {
  if (arr.length === 0) return 'mixed';
  let hasFloat = false;
  let allString = true;
  let allNumber = true;
  for (const item of arr) {
    if (typeof item === 'string') {
      allNumber = false;
    } else if (typeof item === 'number') {
      allString = false;
      if (!Number.isInteger(item) || !isFinite(item)) {
        hasFloat = true;
      }
    } else {
      allString = false;
      allNumber = false;
    }
  }
  if (allString) return 'string';
  if (allNumber) return hasFloat ? 'float' : 'int';
  return 'mixed';
}

function computeListSize(arr: any[]): number {
  const listClass = classifyList(arr);
  if (listClass === 'string') {
    // STRING_LIST: type(1) + totalByteLength(4) + sum(utf8 + null)
    let byteCount = 0;
    for (const s of arr) {
      byteCount += textEncoder.encode(s as string).byteLength + 1;
    }
    return 1 + 4 + byteCount;
  }
  if (listClass === 'int') {
    return 1 + 4 + arr.length * 4; // LIST_INT32: type + length + n*4
  }
  if (listClass === 'float') {
    return 1 + 4 + arr.length * 8; // LIST_FLOAT64: type + length + n*8
  }
  // mixed list
  let size = 1 + 4; // type + count
  for (const item of arr) {
    size += computeSize(item);
  }
  return size;
}

function computeMapSize(m: Record<string, any>): number {
  let size = 1 + 4; // type + count
  for (const [k, v] of Object.entries(m)) {
    size += computeSize(k); // key is a string
    size += computeSize(v);
  }
  return size;
}

class TsonWriter {
  private view: DataView;
  private buf: Uint8Array;
  private offset: number;

  constructor(size: number) {
    const ab = new ArrayBuffer(size);
    this.view = new DataView(ab);
    this.buf = new Uint8Array(ab);
    this.offset = 0;
  }

  writeType(t: number): void {
    this.view.setUint8(this.offset, t);
    this.offset += 1;
  }

  writeLength(len: number): void {
    this.view.setUint32(this.offset, len, true);
    this.offset += 4;
  }

  writeNull(): void {
    this.writeType(spec.NULL_TYPE);
  }

  writeBool(val: boolean): void {
    this.writeType(spec.BOOL_TYPE);
    this.view.setUint8(this.offset, val ? 1 : 0);
    this.offset += 1;
  }

  writeString(s: string): void {
    this.writeType(spec.STRING_TYPE);
    this.writeCString(s);
  }

  writeCString(s: string): void {
    const encoded = textEncoder.encode(s);
    this.buf.set(encoded, this.offset);
    this.offset += encoded.byteLength;
    this.view.setUint8(this.offset, 0); // null terminator
    this.offset += 1;
  }

  writeInteger(val: number): void {
    this.writeType(spec.INTEGER_TYPE);
    this.view.setInt32(this.offset, val, true);
    this.offset += 4;
  }

  writeDouble(val: number): void {
    this.writeType(spec.DOUBLE_TYPE);
    this.view.setFloat64(this.offset, val, true);
    this.offset += 8;
  }

  writeObject(obj: any): void {
    if (obj === null || obj === undefined) {
      this.writeNull();
      return;
    }
    if (typeof obj === 'boolean') {
      this.writeBool(obj);
      return;
    }
    if (typeof obj === 'string') {
      this.writeString(obj);
      return;
    }
    if (typeof obj === 'number') {
      if (Number.isInteger(obj) && obj >= -2147483648 && obj <= 2147483647) {
        this.writeInteger(obj);
      } else {
        this.writeDouble(obj);
      }
      return;
    }
    if (Array.isArray(obj)) {
      this.writeList(obj);
      return;
    }
    if (obj instanceof Int8Array) {
      this.writeTypedArray(obj, spec.LIST_INT8_TYPE);
      return;
    }
    if (obj instanceof Uint8Array) {
      this.writeTypedArray(obj, spec.LIST_UINT8_TYPE);
      return;
    }
    if (obj instanceof Int16Array) {
      this.writeTypedArray(obj, spec.LIST_INT16_TYPE);
      return;
    }
    if (obj instanceof Uint16Array) {
      this.writeTypedArray(obj, spec.LIST_UINT16_TYPE);
      return;
    }
    if (obj instanceof Int32Array) {
      this.writeTypedArray(obj, spec.LIST_INT32_TYPE);
      return;
    }
    if (obj instanceof Uint32Array) {
      this.writeTypedArray(obj, spec.LIST_UINT32_TYPE);
      return;
    }
    if (obj instanceof Float32Array) {
      this.writeTypedArray(obj, spec.LIST_FLOAT32_TYPE);
      return;
    }
    if (obj instanceof Float64Array) {
      this.writeTypedArray(obj, spec.LIST_FLOAT64_TYPE);
      return;
    }
    if (typeof obj === 'object') {
      this.writeMap(obj as Record<string, any>);
      return;
    }
    throw new TsonError(`Unknown object type: ${typeof obj}`);
  }

  writeList(arr: any[]): void {
    const listClass = classifyList(arr);
    if (listClass === 'string') {
      this.writeStringList(arr as string[]);
    } else if (listClass === 'int') {
      this.writeType(spec.LIST_INT32_TYPE);
      this.writeLength(arr.length);
      for (const val of arr) {
        this.view.setInt32(this.offset, val, true);
        this.offset += 4;
      }
    } else if (listClass === 'float') {
      this.writeType(spec.LIST_FLOAT64_TYPE);
      this.writeLength(arr.length);
      for (const val of arr) {
        this.view.setFloat64(this.offset, val, true);
        this.offset += 8;
      }
    } else {
      // mixed list
      this.writeType(spec.LIST_TYPE);
      this.writeLength(arr.length);
      for (const item of arr) {
        this.writeObject(item);
      }
    }
  }

  writeStringList(arr: string[]): void {
    let byteCount = 0;
    for (const s of arr) {
      byteCount += textEncoder.encode(s).byteLength + 1;
    }
    this.writeType(spec.LIST_STRING_TYPE);
    this.writeLength(byteCount);
    for (const s of arr) {
      this.writeCString(s);
    }
  }

  writeTypedArray(arr: ArrayBufferView, typeCode: number): void {
    this.writeType(typeCode);
    const byteLen = arr.byteLength;
    const elemSize = byteLen / (arr as any).length;
    this.writeLength((arr as any).length);
    const src = new Uint8Array(arr.buffer, arr.byteOffset, byteLen);
    this.buf.set(src, this.offset);
    this.offset += byteLen;
  }

  writeMap(m: Record<string, any>): void {
    const entries = Object.entries(m);
    this.writeType(spec.MAP_TYPE);
    this.writeLength(entries.length);
    for (const [k, v] of entries) {
      this.writeString(k);
      this.writeObject(v);
    }
  }

  getResult(): Uint8Array {
    return this.buf;
  }
}

export function encodeTSON(obj: any): Uint8Array {
  // version string + object
  const versionStr = spec.TSON_SPEC_VERSION;
  const versionSize = computeSize(versionStr);
  const objectSize = computeSize(obj);
  const totalSize = versionSize + objectSize;

  const writer = new TsonWriter(totalSize);
  writer.writeString(versionStr);
  writer.writeObject(obj);
  return writer.getResult();
}
