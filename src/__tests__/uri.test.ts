import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';
import { URI } from '../http/HttpClientService.js';

describe('URI', () => {
  describe('create', () => {
    it('should create URI from string', () => {
      const uri = URI.create('https://tercen.com/api/v1/d');
      assert.strictEqual(uri.toString(), 'https://tercen.com/api/v1/d');
    });

    it('should create URI from relative path', () => {
      const uri = URI.create('api/v1/d');
      assert.strictEqual(uri.uri, '/api/v1/d');
    });
  });

  describe('resolve', () => {
    it('should resolve relative URI', () => {
      const base = URI.create('https://tercen.com/api/v1');
      const child = URI.create('list');
      const resolved = base.resolve(child);
      assert.strictEqual(resolved.toString(), 'https://tercen.com/api/v1/list');
    });

    it('should resolve when base has trailing slash', () => {
      const base = URI.create('https://tercen.com/api/');
      const child = URI.create('list');
      const resolved = base.resolve(child);
      assert.strictEqual(resolved.toString(), 'https://tercen.com/api/list');
    });
  });

  describe('replaceQueryParameters', () => {
    it('should set query parameters', () => {
      const uri = URI.create('https://tercen.com/api');
      const result = uri.replaceQueryParameters({ id: '123', rev: 'abc' });
      const url = new URL(result.toString());
      assert.strictEqual(url.searchParams.get('id'), '123');
      assert.strictEqual(url.searchParams.get('rev'), 'abc');
    });

    it('should replace existing query parameters', () => {
      const uri = URI.create('https://tercen.com/api?old=1');
      const result = uri.replaceQueryParameters({ new: '2' });
      const url = new URL(result.toString());
      assert.strictEqual(url.searchParams.get('new'), '2');
      assert.strictEqual(url.searchParams.get('old'), null);
    });
  });

  describe('toString', () => {
    it('should return URI string', () => {
      const uri = URI.create('https://tercen.com');
      assert.strictEqual(typeof uri.toString(), 'string');
    });
  });
});
