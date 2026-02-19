import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';
import { encodeTSON, decodeTSON } from '../tson/index.js';

function roundTrip(obj: any): any {
  const encoded = encodeTSON(obj);
  return decodeTSON(encoded);
}

describe('TSON', () => {
  describe('primitive types', () => {
    it('should round-trip null', () => {
      assert.strictEqual(roundTrip(null), null);
    });

    it('should round-trip undefined as null', () => {
      assert.strictEqual(roundTrip(undefined), null);
    });

    it('should round-trip true', () => {
      assert.strictEqual(roundTrip(true), true);
    });

    it('should round-trip false', () => {
      assert.strictEqual(roundTrip(false), false);
    });

    it('should round-trip empty string', () => {
      assert.strictEqual(roundTrip(''), '');
    });

    it('should round-trip string', () => {
      assert.strictEqual(roundTrip('hello world'), 'hello world');
    });

    it('should round-trip unicode string', () => {
      assert.strictEqual(roundTrip('café ñ 日本語'), 'café ñ 日本語');
    });

    it('should round-trip integer zero', () => {
      assert.strictEqual(roundTrip(0), 0);
    });

    it('should round-trip positive integer', () => {
      assert.strictEqual(roundTrip(42), 42);
    });

    it('should round-trip negative integer', () => {
      assert.strictEqual(roundTrip(-100), -100);
    });

    it('should round-trip max int32', () => {
      assert.strictEqual(roundTrip(2147483647), 2147483647);
    });

    it('should round-trip min int32', () => {
      assert.strictEqual(roundTrip(-2147483648), -2147483648);
    });

    it('should round-trip float64', () => {
      assert.strictEqual(roundTrip(3.14159), 3.14159);
    });

    it('should round-trip negative float', () => {
      assert.strictEqual(roundTrip(-0.001), -0.001);
    });

    it('should round-trip very large number as double', () => {
      const val = 1e15;
      assert.strictEqual(roundTrip(val), val);
    });
  });

  describe('lists', () => {
    it('should round-trip empty list', () => {
      assert.deepStrictEqual(roundTrip([]), []);
    });

    it('should round-trip mixed list', () => {
      const result = roundTrip([1, 'hello', true, null]);
      assert.strictEqual(result[0], 1);
      assert.strictEqual(result[1], 'hello');
      assert.strictEqual(result[2], true);
      assert.strictEqual(result[3], null);
    });

    it('should round-trip string list as typed string list', () => {
      const input = ['alpha', 'beta', 'gamma'];
      const result = roundTrip(input);
      assert.deepStrictEqual(result, input);
    });

    it('should round-trip empty string in string list', () => {
      const input = ['', 'a', ''];
      const result = roundTrip(input);
      assert.deepStrictEqual(result, input);
    });

    it('should round-trip integer list as typed int32 list', () => {
      const input = [1, 2, 3, 4, 5];
      const result = roundTrip(input);
      // Returns Int32Array
      assert.ok(result instanceof Int32Array);
      assert.strictEqual(result.length, 5);
      assert.strictEqual(result[0], 1);
      assert.strictEqual(result[4], 5);
    });

    it('should round-trip float list as typed float64 list', () => {
      const input = [1.1, 2.2, 3.3];
      const result = roundTrip(input);
      assert.ok(result instanceof Float64Array);
      assert.strictEqual(result.length, 3);
      assert.ok(Math.abs(result[0] - 1.1) < 1e-10);
      assert.ok(Math.abs(result[2] - 3.3) < 1e-10);
    });

    it('should round-trip nested list', () => {
      const input = [['a', 'b'], ['c', 'd']];
      const result = roundTrip(input);
      assert.deepStrictEqual(result, input);
    });
  });

  describe('typed arrays', () => {
    it('should round-trip Uint8Array', () => {
      const input = new Uint8Array([0, 127, 255]);
      const result = roundTrip(input);
      assert.ok(result instanceof Uint8Array);
      assert.strictEqual(result.length, 3);
      assert.strictEqual(result[0], 0);
      assert.strictEqual(result[1], 127);
      assert.strictEqual(result[2], 255);
    });

    it('should round-trip Int32Array', () => {
      const input = new Int32Array([-1, 0, 1, 2147483647]);
      const result = roundTrip(input);
      assert.ok(result instanceof Int32Array);
      assert.strictEqual(result.length, 4);
      assert.strictEqual(result[0], -1);
      assert.strictEqual(result[3], 2147483647);
    });

    it('should round-trip Float64Array', () => {
      const input = new Float64Array([1.1, -2.2, 3.3]);
      const result = roundTrip(input);
      assert.ok(result instanceof Float64Array);
      assert.strictEqual(result.length, 3);
      assert.ok(Math.abs(result[0] - 1.1) < 1e-10);
    });

    it('should round-trip Float32Array', () => {
      const input = new Float32Array([1.5, -2.5, 3.5]);
      const result = roundTrip(input);
      assert.ok(result instanceof Float32Array);
      assert.strictEqual(result.length, 3);
      assert.ok(Math.abs(result[0] - 1.5) < 1e-6);
    });

    it('should round-trip Int16Array', () => {
      const input = new Int16Array([-32768, 0, 32767]);
      const result = roundTrip(input);
      assert.ok(result instanceof Int16Array);
      assert.strictEqual(result.length, 3);
      assert.strictEqual(result[0], -32768);
      assert.strictEqual(result[2], 32767);
    });

    it('should round-trip Uint16Array', () => {
      const input = new Uint16Array([0, 1000, 65535]);
      const result = roundTrip(input);
      assert.ok(result instanceof Uint16Array);
      assert.strictEqual(result.length, 3);
      assert.strictEqual(result[2], 65535);
    });

    it('should round-trip Uint32Array', () => {
      const input = new Uint32Array([0, 100000, 4294967295]);
      const result = roundTrip(input);
      assert.ok(result instanceof Uint32Array);
      assert.strictEqual(result.length, 3);
      assert.strictEqual(result[2], 4294967295);
    });

    it('should round-trip Int8Array', () => {
      const input = new Int8Array([-128, 0, 127]);
      const result = roundTrip(input);
      assert.ok(result instanceof Int8Array);
      assert.strictEqual(result[0], -128);
      assert.strictEqual(result[2], 127);
    });

    it('should round-trip empty typed array', () => {
      const input = new Float64Array([]);
      const result = roundTrip(input);
      assert.ok(result instanceof Float64Array);
      assert.strictEqual(result.length, 0);
    });
  });

  describe('maps', () => {
    it('should round-trip empty map', () => {
      assert.deepStrictEqual(roundTrip({}), {});
    });

    it('should round-trip simple map', () => {
      const input = { name: 'test', value: 42 };
      const result = roundTrip(input);
      assert.strictEqual(result.name, 'test');
      assert.strictEqual(result.value, 42);
    });

    it('should round-trip nested map', () => {
      const input = { a: { b: { c: 'deep' } } };
      const result = roundTrip(input);
      assert.strictEqual(result.a.b.c, 'deep');
    });

    it('should round-trip map with null value', () => {
      const input = { key: null };
      const result = roundTrip(input);
      assert.strictEqual(result.key, null);
    });

    it('should round-trip map with array values', () => {
      const input = { tags: ['a', 'b', 'c'], scores: [1, 2, 3] };
      const result = roundTrip(input);
      assert.deepStrictEqual(result.tags, ['a', 'b', 'c']);
      assert.ok(result.scores instanceof Int32Array);
      assert.strictEqual(result.scores[0], 1);
    });

    it('should round-trip map with mixed types', () => {
      const input = {
        str: 'hello',
        num: 42,
        float: 3.14,
        bool: true,
        nil: null,
        list: [1, 2, 3],
      };
      const result = roundTrip(input);
      assert.strictEqual(result.str, 'hello');
      assert.strictEqual(result.num, 42);
      assert.ok(Math.abs(result.float - 3.14) < 1e-10);
      assert.strictEqual(result.bool, true);
      assert.strictEqual(result.nil, null);
    });
  });

  describe('complex structures', () => {
    it('should round-trip Tercen-like object', () => {
      const input = {
        kind: 'Project',
        id: 'abc123',
        name: 'My Project',
        description: 'A test project',
        isDeleted: false,
        rev: '1-xyz',
        isPublic: true,
        tags: ['tag1', 'tag2'],
        acl: {
          kind: 'Acl',
          owner: 'test',
          aces: [],
        },
      };
      const result = roundTrip(input);
      assert.strictEqual(result.kind, 'Project');
      assert.strictEqual(result.id, 'abc123');
      assert.strictEqual(result.name, 'My Project');
      assert.strictEqual(result.isDeleted, false);
      assert.strictEqual(result.isPublic, true);
      assert.deepStrictEqual(result.tags, ['tag1', 'tag2']);
      assert.strictEqual(result.acl.kind, 'Acl');
      assert.strictEqual(result.acl.owner, 'test');
    });

    it('should round-trip large numeric array', () => {
      const arr = new Float64Array(10000);
      for (let i = 0; i < arr.length; i++) arr[i] = Math.random();
      const result = roundTrip(arr);
      assert.ok(result instanceof Float64Array);
      assert.strictEqual(result.length, 10000);
      for (let i = 0; i < 100; i++) {
        assert.ok(Math.abs(result[i] - arr[i]) < 1e-10);
      }
    });

    it('should round-trip large string list', () => {
      const arr = Array.from({ length: 1000 }, (_, i) => `item_${i}`);
      const result = roundTrip(arr);
      assert.strictEqual(result.length, 1000);
      assert.strictEqual(result[0], 'item_0');
      assert.strictEqual(result[999], 'item_999');
    });
  });

  describe('version check', () => {
    it('should reject invalid version', () => {
      // Manually create bytes with wrong version
      const te = new TextEncoder();
      const version = '0.0.0';
      const versionBytes = te.encode(version);
      // type(1) + string bytes + null(1) + type(1) for null value
      const buf = new Uint8Array(1 + versionBytes.length + 1 + 1);
      buf[0] = 1; // STRING_TYPE
      buf.set(versionBytes, 1);
      buf[1 + versionBytes.length] = 0; // null terminator
      buf[1 + versionBytes.length + 1] = 0; // NULL_TYPE
      assert.throws(() => decodeTSON(buf), /version mismatch/);
    });
  });

  describe('encode output', () => {
    it('should return Uint8Array', () => {
      const result = encodeTSON('test');
      assert.ok(result instanceof Uint8Array);
      assert.ok(result.byteLength > 0);
    });

    it('should accept ArrayBuffer in decodeTSON', () => {
      const encoded = encodeTSON(42);
      const result = decodeTSON(encoded.buffer as ArrayBuffer);
      assert.strictEqual(result, 42);
    });
  });
});
