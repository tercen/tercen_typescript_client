import { encodeTSON, decodeTSON } from '../tson/index.js';
import { BaseObject } from '../base/BaseObject.js';

export { encodeTSON, decodeTSON };

export class TercenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TercenError';
  }
}

export class URI {
  readonly uri: string;

  constructor(baseUrl: string, path?: string, argsDict?: Record<string, string>) {
    let url: URL;
    try {
      url = new URL(baseUrl);
    } catch {
      // Handle relative URIs
      url = new URL(baseUrl, 'http://placeholder');
      this.uri = url.pathname + (url.search || '');
      if (path !== undefined) {
        this.uri = path;
      }
      if (argsDict !== undefined) {
        const params = new URLSearchParams(argsDict);
        this.uri = this.uri.split('?')[0] + '?' + params.toString();
      }
      return;
    }

    if (path !== undefined) {
      url.pathname = path;
    }
    if (argsDict !== undefined) {
      url.search = new URLSearchParams(argsDict).toString();
    }
    this.uri = url.toString();
  }

  toString(): string {
    return this.uri;
  }

  replaceQueryParameters(argsDict: Record<string, string>): URI {
    const url = new URL(this.uri);
    url.search = new URLSearchParams(argsDict).toString();
    return new URI(url.toString());
  }

  resolve(other: URI): URI {
    const base = this.uri.endsWith('/') ? this.uri.slice(0, -1) : this.uri;
    const child = other.uri.startsWith('/') ? other.uri : '/' + other.uri;
    return new URI(base + child);
  }

  static create(param: string): URI {
    return new URI(param);
  }
}

type FetchResponse = globalThis.Response;

export class Response {
  readonly status: number;
  readonly stream: ReadableStream<Uint8Array> | null;
  private _body: ArrayBuffer | null = null;
  private _response: FetchResponse;

  constructor(response: FetchResponse) {
    this._response = response;
    this.status = response.status;
    this.stream = response.body;
  }

  code(): number {
    return this.status;
  }

  async bytes(): Promise<ArrayBuffer> {
    if (this._body === null) {
      this._body = await this._response.arrayBuffer();
    }
    return this._body!;
  }
}

export class MultiPart {
  headers: Record<string, string>;
  bytesData: Uint8Array;

  constructor(headers: Record<string, string>, bytesData: Uint8Array) {
    this.headers = headers;
    this.bytesData = bytesData;
  }
}

export class HttpClient {
  authorization: string | null = null;

  private buildHeaders(headers?: Record<string, string> | null): Record<string, string> {
    const result: Record<string, string> = headers ? { ...headers } : {};
    if (this.authorization !== null) {
      result['authorization'] = this.authorization;
    }
    return result;
  }

  async get(uri: string, headers?: Record<string, string> | null): Promise<Response> {
    const resp = await fetch(uri, {
      method: 'GET',
      headers: this.buildHeaders(headers),
    });
    return new Response(resp);
  }

  async post(uri: string, headers: Record<string, string> | null, body?: Uint8Array | null): Promise<Response> {
    const resp = await fetch(uri, {
      method: 'POST',
      headers: this.buildHeaders(headers),
      body: body ? new Uint8Array(body).buffer as ArrayBuffer : undefined,
    });
    return new Response(resp);
  }

  async put(uri: string, headers: Record<string, string> | null, body?: Uint8Array | null): Promise<Response> {
    const resp = await fetch(uri, {
      method: 'PUT',
      headers: this.buildHeaders(headers),
      body: body ? new Uint8Array(body).buffer as ArrayBuffer : undefined,
    });
    return new Response(resp);
  }

  async delete(uri: string, headers?: Record<string, string> | null): Promise<Response> {
    const resp = await fetch(uri, {
      method: 'DELETE',
      headers: this.buildHeaders(headers),
    });
    return new Response(resp);
  }

  async multipart(uri: string, headers: Record<string, string> | null, parts: MultiPart[]): Promise<Response> {
    const boundary = 'ab63a1363ab349aa8627be56b0479de2';
    const chunks: Uint8Array[] = [];
    const te = new TextEncoder();

    for (const part of parts) {
      chunks.push(te.encode('--' + boundary + '\r\n'));
      for (const [key, value] of Object.entries(part.headers)) {
        chunks.push(te.encode(key + ': ' + value + '\r\n'));
      }
      chunks.push(te.encode('\r\n'));
      chunks.push(part.bytesData);
      chunks.push(te.encode('\r\n'));
    }
    chunks.push(te.encode('--' + boundary + '--\r\n'));

    let totalLen = 0;
    for (const c of chunks) totalLen += c.byteLength;
    const body = new Uint8Array(totalLen);
    let off = 0;
    for (const c of chunks) {
      body.set(c, off);
      off += c.byteLength;
    }

    const h = this.buildHeaders(headers);
    h['Content-Type'] = 'multipart/mixed; boundary=' + boundary;

    const resp = await fetch(uri, {
      method: 'POST',
      headers: h,
      body: new Uint8Array(body).buffer as ArrayBuffer,
    });
    return new Response(resp);
  }
}

export class HttpClientService {
  tercenClient: any = null;

  getHttpClient(): HttpClient {
    return this.tercenClient.httpClient;
  }

  getBaseUri(): URI {
    throw new Error('Not implemented');
  }

  getServiceName(): string {
    throw new Error('Not implemented');
  }

  getServiceUri(uri: URI): URI {
    return this.tercenClient.tercenURI.resolve(uri);
  }

  async onResponseError(response: Response): Promise<never> {
    try {
      const data = await response.bytes();
      const obj = decodeTSON(new Uint8Array(data));
      throw new TercenError(JSON.stringify(obj));
    } catch (e) {
      if (e instanceof TercenError) throw e;
      throw new TercenError('unknown : failed to decode');
    }
  }

  onError(error: unknown): never {
    throw error;
  }

  fromJson(m: any, _useFactory = true): any {
    return null;
  }

  async get(id: string, useFactory = true): Promise<any> {
    try {
      const params: Record<string, string> = { id, useFactory: String(useFactory) };
      const url = this.getServiceUri(this.getBaseUri()).replaceQueryParameters(params);
      const response = await this.getHttpClient().get(url.uri);
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
      const data = await response.bytes();
      return this.fromJson(decodeTSON(new Uint8Array(data)));
    } catch (e) {
      this.onError(e);
    }
  }

  async create(obj: BaseObject): Promise<any> {
    try {
      const response = await this.getHttpClient().put(
        this.getServiceUri(this.getBaseUri()).toString(),
        null,
        encodeTSON(obj.toJson())
      );
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
      const data = await response.bytes();
      return this.fromJson(decodeTSON(new Uint8Array(data)));
    } catch (e) {
      this.onError(e);
    }
  }

  async update(obj: any): Promise<void> {
    try {
      const response = await this.getHttpClient().post(
        this.getServiceUri(this.getBaseUri()).toString(),
        null,
        encodeTSON(obj.toJson())
      );
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
      const data = await response.bytes();
      obj.rev = decodeTSON(new Uint8Array(data))[0];
    } catch (e) {
      this.onError(e);
    }
  }

  async delete(objId: string, rev: string): Promise<void> {
    try {
      const params: Record<string, string> = { id: objId, rev };
      const url = this.getServiceUri(this.getBaseUri()).replaceQueryParameters(params);
      const response = await this.getHttpClient().delete(url.uri, null);
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
    } catch (e) {
      this.onError(e);
    }
  }

  async list(ids: string[], useFactory = true): Promise<any[]> {
    try {
      const params: Record<string, string> = { useFactory: String(useFactory) };
      const url = this.getServiceUri(this.getBaseUri())
        .resolve(URI.create('list'))
        .replaceQueryParameters(params);
      const response = await this.getHttpClient().post(
        url.toString(),
        null,
        encodeTSON(ids)
      );
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
      const data = await response.bytes();
      const items = decodeTSON(new Uint8Array(data)) as any[];
      return items.map((x: any) => this.fromJson(x));
    } catch (e) {
      this.onError(e);
    }
  }

  async findKeys(viewName: string, keys: any[], useFactory = false): Promise<any[]> {
    try {
      const params: Record<string, string> = { useFactory: String(useFactory) };
      const url = this.getServiceUri(this.getBaseUri())
        .resolve(URI.create(viewName))
        .replaceQueryParameters(params);
      const response = await this.getHttpClient().post(url.toString(), null, encodeTSON(keys));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
      const data = await response.bytes();
      const items = decodeTSON(new Uint8Array(data)) as any[];
      return items.map((x: any) => this.fromJson(x));
    } catch (e) {
      this.onError(e);
    }
  }

  async findStartKeys(
    viewName: string,
    startKey: any,
    endKey: any,
    limit = 20,
    skip = 0,
    descending = true,
    useFactory = false
  ): Promise<any[]> {
    try {
      const params: Record<string, string> = { useFactory: String(useFactory) };
      const url = this.getServiceUri(this.getBaseUri())
        .resolve(URI.create(viewName))
        .replaceQueryParameters(params);
      const response = await this.getHttpClient().post(
        url.toString(),
        null,
        encodeTSON({ startKey, endKey, limit, skip, descending })
      );
      if (response.code() !== 200) {
        await this.onResponseError(response);
      }
      const data = await response.bytes();
      const items = decodeTSON(new Uint8Array(data)) as any[];
      return items.map((x: any) => this.fromJson(x));
    } catch (e) {
      this.onError(e);
    }
  }
}

export class MultiPartMixTransformer {
  private boundary: string;
  private parts: MultiPart[];

  constructor(boundary: string, parts: MultiPart[]) {
    this.boundary = boundary;
    this.parts = parts;
  }

  encode(): Uint8Array {
    const te = new TextEncoder();
    const chunks: Uint8Array[] = [];

    for (const part of this.parts) {
      chunks.push(te.encode('--' + this.boundary + '\r\n'));
      for (const [key, value] of Object.entries(part.headers)) {
        chunks.push(te.encode(key + ': ' + value + '\r\n'));
      }
      chunks.push(te.encode('\r\n'));
      chunks.push(part.bytesData);
      chunks.push(te.encode('\r\n'));
    }
    chunks.push(te.encode('--' + this.boundary + '--\r\n'));

    let totalLen = 0;
    for (const c of chunks) totalLen += c.byteLength;
    const result = new Uint8Array(totalLen);
    let off = 0;
    for (const c of chunks) {
      result.set(c, off);
      off += c.byteLength;
    }
    return result;
  }
}
