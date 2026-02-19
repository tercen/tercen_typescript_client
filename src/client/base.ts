import * as modelBase from '../model/base.js';
import * as modelImpl from '../model/impl.js';
import { HttpClientService, URI, encodeTSON, decodeTSON, MultiPart, MultiPartMixTransformer } from '../http/HttpClientService.js';

export { HttpClientService };

export class CranLibraryServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/rlib');
  }

  override getServiceName(): string {
    return 'RLibrary';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.RLibraryBase.createFromJson(m);
    } else {
      return new modelImpl.RLibrary(m);
    }
  }

  async findByOwnerNameVersion(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByOwnerNameVersion', startKey, endKey, limit, skip, descending, useFactory);
  }

  async packagesGz(repoName: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/rlib' + '/' + 'packagesGz');
      const params: Record<string, any> = {};
      params['repoName'] = repoName;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async packagesRds(repoName: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/rlib' + '/' + 'packagesRds');
      const params: Record<string, any> = {};
      params['repoName'] = repoName;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async packages(repoName: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/rlib' + '/' + 'packages');
      const params: Record<string, any> = {};
      params['repoName'] = repoName;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async archive(repoName: any, package_: any, filename: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/rlib' + '/' + 'archive');
      const params: Record<string, any> = {};
      params['repoName'] = repoName;
      params['package'] = package_;
      params['filename'] = filename;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async package(repoName: any, package_: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/rlib' + '/' + 'package');
      const params: Record<string, any> = {};
      params['repoName'] = repoName;
      params['package'] = package_;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class WorkerServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/worker');
  }

  override getServiceName(): string {
    return 'Task';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.TaskBase.createFromJson(m);
    } else {
      return new modelImpl.Task(m);
    }
  }

  async exec(task: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'exec');
      const params: Record<string, any> = {};
      params['task'] = task.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setPriority(priority: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'setPriority');
      const params: Record<string, any> = {};
      params['priority'] = priority;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setStatus(status: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'setStatus');
      const params: Record<string, any> = {};
      params['status'] = status;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setHeartBeat(heartBeat: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'setHeartBeat');
      const params: Record<string, any> = {};
      params['heartBeat'] = heartBeat;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getState(all: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'getState');
      const params: Record<string, any> = {};
      params['all'] = all;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.WorkerBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async updateTaskEnv(taskId: any, env: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'updateTaskEnv');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      params['env'] = env.map((x: any) => x.toJson());
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.PairBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTaskStats(taskId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/worker' + '/' + 'getTaskStats');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.TableBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class GarbageCollectorServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/gc');
  }

  override getServiceName(): string {
    return 'GarbageObject';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.GarbageObjectBase.createFromJson(m);
    } else {
      return new modelImpl.GarbageObject(m);
    }
  }

  async findGarbageTasks2ByDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findGarbageTasks2ByDate', startKey, endKey, limit, skip, descending, useFactory);
  }
}

export class FileServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/file');
  }

  override getServiceName(): string {
    return 'FileDocument';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.FileDocumentBase.createFromJson(m);
    } else {
      return new modelImpl.FileDocument(m);
    }
  }

  async findFileByWorkflowIdAndStepId(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findFileByWorkflowIdAndStepId', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findByDataUri(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByDataUri', startKey, endKey, limit, skip, descending, useFactory);
  }

  async upload(file: any, bytes: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'upload');
      const parts: MultiPart[] = [];
      const te = new TextEncoder();
      parts.push(new MultiPart({'Content-Type': 'application/json'}, te.encode(JSON.stringify([file.toJson()]))));
      parts.push(new MultiPart({'Content-Type': 'application/octet-stream'}, bytes));
      response = await this.getHttpClient().multipart(this.getServiceUri(uri).toString(), null, parts);
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.FileDocumentBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async append(file: any, bytes: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'append');
      const parts: MultiPart[] = [];
      const te = new TextEncoder();
      parts.push(new MultiPart({'Content-Type': 'application/json'}, te.encode(JSON.stringify([file.toJson()]))));
      parts.push(new MultiPart({'Content-Type': 'application/octet-stream'}, bytes));
      response = await this.getHttpClient().multipart(this.getServiceUri(uri).toString(), null, parts);
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.FileDocumentBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async download(fileDocumentId: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'download');
      const params: Record<string, any> = {};
      params['fileDocumentId'] = fileDocumentId;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async listZipContents(fileDocumentId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'listZipContents');
      const params: Record<string, any> = {};
      params['fileDocumentId'] = fileDocumentId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.ZipEntryBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async downloadZipEntry(fileDocumentId: any, entryPath: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'downloadZipEntry');
      const params: Record<string, any> = {};
      params['fileDocumentId'] = fileDocumentId;
      params['entryPath'] = entryPath;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async zipEntryExists(fileDocumentId: any, entryPath: any): Promise<any> {
    let answer: any = true;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'zipEntryExists');
      const params: Record<string, any> = {};
      params['fileDocumentId'] = fileDocumentId;
      params['entryPath'] = entryPath;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getZipSummary(fileDocumentId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/file' + '/' + 'getZipSummary');
      const params: Record<string, any> = {};
      params['fileDocumentId'] = fileDocumentId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ZipSummaryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class LockServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/lock');
  }

  override getServiceName(): string {
    return 'Lock';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.LockBase.createFromJson(m);
    } else {
      return new modelImpl.Lock(m);
    }
  }

  async lock(name: any, wait: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/lock' + '/' + 'lock');
      const params: Record<string, any> = {};
      params['name'] = name;
      params['wait'] = wait;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.LockBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async releaseLock(lock: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/lock' + '/' + 'releaseLock');
      const params: Record<string, any> = {};
      params['lock'] = lock.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class SubscriptionPlanServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/subscription');
  }

  override getServiceName(): string {
    return 'SubscriptionPlan';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.SubscriptionPlanBase.createFromJson(m);
    } else {
      return new modelImpl.SubscriptionPlan(m);
    }
  }

  async findByOwner(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('findByOwner', keys, useFactory);
  }

  async findSubscriptionPlanByCheckoutSessionId(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('checkoutSessionId', keys, useFactory);
  }

  async getSubscriptionPlans(userId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'getSubscriptionPlans');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.SubscriptionPlanBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getPlans(userId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'getPlans');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.PlanBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async createSubscriptionPlan(userId: any, plan: any, successUrl: any, cancelUrl: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'createSubscriptionPlan');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      params['plan'] = plan;
      params['successUrl'] = successUrl;
      params['cancelUrl'] = cancelUrl;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.SubscriptionPlanBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setSubscriptionPlanStatus(subscriptionPlanId: any, status: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'setSubscriptionPlanStatus');
      const params: Record<string, any> = {};
      params['subscriptionPlanId'] = subscriptionPlanId;
      params['status'] = status;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async updatePaymentMethod(subscriptionPlanId: any, successUrl: any, cancelUrl: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'updatePaymentMethod');
      const params: Record<string, any> = {};
      params['subscriptionPlanId'] = subscriptionPlanId;
      params['successUrl'] = successUrl;
      params['cancelUrl'] = cancelUrl;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.SubscriptionPlanBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setUpdatePaymentMethodStatus(subscriptionPlanId: any, status: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'setUpdatePaymentMethodStatus');
      const params: Record<string, any> = {};
      params['subscriptionPlanId'] = subscriptionPlanId;
      params['status'] = status;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async cancelSubscription(subscriptionPlanId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'cancelSubscription');
      const params: Record<string, any> = {};
      params['subscriptionPlanId'] = subscriptionPlanId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async upgradeSubscription(subscriptionPlanId: any, plan: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/subscription' + '/' + 'upgradeSubscription');
      const params: Record<string, any> = {};
      params['subscriptionPlanId'] = subscriptionPlanId;
      params['plan'] = plan;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class PersistentServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/po');
  }

  override getServiceName(): string {
    return 'PersistentObject';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.PersistentObjectBase.createFromJson(m);
    } else {
      return new modelImpl.PersistentObject(m);
    }
  }

  async findDeleted(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('findDeleted', keys, useFactory);
  }

  async findByKind(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('findByKind', keys, useFactory);
  }

  async createNewIds(n: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/po' + '/' + 'createNewIds');
      const params: Record<string, any> = {};
      params['n'] = n;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async summary(teamOrProjectId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/po' + '/' + 'summary');
      const params: Record<string, any> = {};
      params['teamOrProjectId'] = teamOrProjectId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.SummaryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getDependentObjects(id: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/po' + '/' + 'getDependentObjects');
      const params: Record<string, any> = {};
      params['id'] = id;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.PersistentObjectBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getDependentObjectIds(id: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/po' + '/' + 'getDependentObjectIds');
      const params: Record<string, any> = {};
      params['id'] = id;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getObjects(startId: any, endId: any, limit: any, useFactory: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/po' + '/' + 'getObjects');
      const params: Record<string, any> = {};
      params['startId'] = startId;
      params['endId'] = endId;
      params['limit'] = limit;
      params['useFactory'] = useFactory;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.PersistentObjectBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class ActivityServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/activity');
  }

  override getServiceName(): string {
    return 'Activity';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.ActivityBase.createFromJson(m);
    } else {
      return new modelImpl.Activity(m);
    }
  }

  async findByUserAndDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByUserAndDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findByTeamAndDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByTeamAndDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findByProjectAndDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByProjectAndDate', startKey, endKey, limit, skip, descending, useFactory);
  }
}

export class FolderServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/folder');
  }

  override getServiceName(): string {
    return 'FolderDocument';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.FolderDocumentBase.createFromJson(m);
    } else {
      return new modelImpl.FolderDocument(m);
    }
  }

  async findFolderByParentFolderAndName(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findFolderByParentFolderAndName', startKey, endKey, limit, skip, descending, useFactory);
  }

  async getOrCreate(projectId: any, path: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/folder' + '/' + 'getOrCreate');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      params['path'] = path;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.FolderDocumentBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getExternalStorageFolders(projectId: any, volume: any, path: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/folder' + '/' + 'getExternalStorageFolders');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      params['volume'] = volume;
      params['path'] = path;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.FolderDocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class TableSchemaServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/schema');
  }

  override getServiceName(): string {
    return 'Schema';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.SchemaBase.createFromJson(m);
    } else {
      return new modelImpl.Schema(m);
    }
  }

  async findSchemaByDataDirectory(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findSchemaByDataDirectory', startKey, endKey, limit, skip, descending, useFactory);
  }

  async uploadTable(file: any, bytes: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'uploadTable');
      const parts: MultiPart[] = [];
      const te = new TextEncoder();
      parts.push(new MultiPart({'Content-Type': 'application/json'}, te.encode(JSON.stringify([file.toJson()]))));
      parts.push(new MultiPart({'Content-Type': 'application/octet-stream'}, bytes));
      response = await this.getHttpClient().multipart(this.getServiceUri(uri).toString(), null, parts);
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.SchemaBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async findByQueryHash(ids: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'findByQueryHash');
      const params: Record<string, any> = {};
      params['ids'] = ids;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.SchemaBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async select(tableId: any, cnames: any, offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'select');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['cnames'] = cnames;
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.TableBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async selectPairwise(tableId: any, cnames: any, offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'selectPairwise');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['cnames'] = cnames;
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.TableBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async selectStream(tableId: any, cnames: any, offset: any, limit: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'selectStream');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['cnames'] = cnames;
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async streamTable(tableId: any, cnames: any, offset: any, limit: any, binaryFormat: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'streamTable');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['cnames'] = cnames;
      params['offset'] = offset;
      params['limit'] = limit;
      params['binaryFormat'] = binaryFormat;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async selectFileContentStream(tableId: any, filename: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'selectFileContentStream');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['filename'] = filename;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getFileMimetypeStream(tableId: any, filename: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'getFileMimetypeStream');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['filename'] = filename;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async selectCSV(tableId: any, cnames: any, offset: any, limit: any, separator: any, quote: any, encoding: any): Promise<ReadableStream<Uint8Array> | null> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/schema' + '/' + 'selectCSV');
      const params: Record<string, any> = {};
      params['tableId'] = tableId;
      params['cnames'] = cnames;
      params['offset'] = offset;
      params['limit'] = limit;
      params['separator'] = separator;
      params['quote'] = quote;
      params['encoding'] = encoding;
      const geturi = this.getServiceUri(uri).replaceQueryParameters({'params': JSON.stringify(params)});
      response = await this.getHttpClient().get(geturi.toString());
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = response.stream;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class TaskServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/task');
  }

  override getServiceName(): string {
    return 'Task';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.TaskBase.createFromJson(m);
    } else {
      return new modelImpl.Task(m);
    }
  }

  async findByHash(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByHash', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findGCTaskByLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findGCTaskByLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async runTask(taskId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'runTask');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async cancelTask(taskId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'cancelTask');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async waitDone(taskId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'waitDone');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.TaskBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async updateWorker(worker: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'updateWorker');
      const params: Record<string, any> = {};
      params['worker'] = worker.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async taskDurationByTeam(teamId: any, year: any, month: any): Promise<any> {
    let answer: any = 0.0;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'taskDurationByTeam');
      const params: Record<string, any> = {};
      params['teamId'] = teamId;
      params['year'] = year;
      params['month'] = month;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getWorkers(names: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'getWorkers');
      const params: Record<string, any> = {};
      params['names'] = names;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.WorkerBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTasks(names: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'getTasks');
      const params: Record<string, any> = {};
      params['names'] = names;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.TaskBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setTaskEnvironment(taskId: any, environment: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'setTaskEnvironment');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      params['environment'] = environment.map((x: any) => x.toJson());
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async collectTaskStats(taskId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/task' + '/' + 'collectTaskStats');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class UserSecretServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/userSecret');
  }

  override getServiceName(): string {
    return 'UserSecret';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.UserSecretBase.createFromJson(m);
    } else {
      return new modelImpl.UserSecret(m);
    }
  }

  async findSecretByUserId(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('secret', keys, useFactory);
  }

  async getSecret(id: any, name: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/userSecret' + '/' + 'getSecret');
      const params: Record<string, any> = {};
      params['id'] = id;
      params['name'] = name;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class PatchRecordServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/pr');
  }

  override getServiceName(): string {
    return 'PatchRecords';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.PatchRecordsBase.createFromJson(m);
    } else {
      return new modelImpl.PatchRecords(m);
    }
  }

  async findByChannelIdAndSequence(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByChannelIdAndSequence', startKey, endKey, limit, skip, descending, useFactory);
  }
}

export class EventServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/evt');
  }

  override getServiceName(): string {
    return 'Event';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.EventBase.createFromJson(m);
    } else {
      return new modelImpl.Event(m);
    }
  }

  async findByChannelAndDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByChannelAndDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async sendPersistentChannel(channel: any, evt: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/evt' + '/' + 'sendPersistentChannel');
      const params: Record<string, any> = {};
      params['channel'] = channel;
      params['evt'] = evt.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async sendChannel(channel: any, evt: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/evt' + '/' + 'sendChannel');
      const params: Record<string, any> = {};
      params['channel'] = channel;
      params['evt'] = evt.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }




  async taskListenerCount(taskId: any): Promise<any> {
    let answer: any = 0;
    let response: any;
    try {
      const uri = URI.create('api/v1/evt' + '/' + 'taskListenerCount');
      const params: Record<string, any> = {};
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class WorkflowServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/workflow');
  }

  override getServiceName(): string {
    return 'Workflow';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.WorkflowBase.createFromJson(m);
    } else {
      return new modelImpl.Workflow(m);
    }
  }

  async getCubeQuery(workflowId: any, stepId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/workflow' + '/' + 'getCubeQuery');
      const params: Record<string, any> = {};
      params['workflowId'] = workflowId;
      params['stepId'] = stepId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.CubeQueryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async copyApp(workflowId: any, projectId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/workflow' + '/' + 'copyApp');
      const params: Record<string, any> = {};
      params['workflowId'] = workflowId;
      params['projectId'] = projectId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.WorkflowBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class UserServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/user');
  }

  override getServiceName(): string {
    return 'User';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.UserBase.createFromJson(m);
    } else {
      return new modelImpl.User(m);
    }
  }

  async findTeamMembers(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('teamMembers', keys, useFactory);
  }

  async findUserByCreatedDateAndName(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findUserByCreatedDateAndName', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findUserByEmail(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('userByEmail', keys, useFactory);
  }

  async getSamlMessage(type: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'getSamlMessage');
      const params: Record<string, any> = {};
      params['type'] = type;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async cookieConsent(dummy: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'cookieConsent');
      const params: Record<string, any> = {};
      params['dummy'] = dummy;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async logout(reason: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'logout');
      const params: Record<string, any> = {};
      params['reason'] = reason;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async connect(usernameOrEmail: any, password: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'connect');
      const params: Record<string, any> = {};
      params['usernameOrEmail'] = usernameOrEmail;
      params['password'] = password;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.UserSessionBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async connect2(domain: any, usernameOrEmail: any, password: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'connect2');
      const params: Record<string, any> = {};
      params['domain'] = domain;
      params['usernameOrEmail'] = usernameOrEmail;
      params['password'] = password;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.UserSessionBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async createUser(user: any, password: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'createUser');
      const params: Record<string, any> = {};
      params['user'] = user.toJson();
      params['password'] = password;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.UserBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async hasUserName(username: any): Promise<any> {
    let answer: any = true;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'hasUserName');
      const params: Record<string, any> = {};
      params['username'] = username;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async updatePassword(userId: any, password: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'updatePassword');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      params['password'] = password;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async updateBillingInfo(userId: any, billingInfo: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'updateBillingInfo');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      params['billingInfo'] = billingInfo.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.BillingInfoBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async viesInfo(country_code: any, vatNumber: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'viesInfo');
      const params: Record<string, any> = {};
      params['country_code'] = country_code;
      params['vatNumber'] = vatNumber;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ViesInfoBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async summary(userId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'summary');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.SummaryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async resourceSummary(userId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'resourceSummary');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ResourceSummaryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async profiles(userId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'profiles');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ProfilesBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async createToken(userId: any, validityInSeconds: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'createToken');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      params['validityInSeconds'] = validityInSeconds;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async createTokenForTask(userId: any, validityInSeconds: any, taskId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'createTokenForTask');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      params['validityInSeconds'] = validityInSeconds;
      params['taskId'] = taskId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async isTokenValid(token: any): Promise<any> {
    let answer: any = true;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'isTokenValid');
      const params: Record<string, any> = {};
      params['token'] = token;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async setTeamPrivilege(username: any, principal: any, privilege: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'setTeamPrivilege');
      const params: Record<string, any> = {};
      params['username'] = username;
      params['principal'] = principal.toJson();
      params['privilege'] = privilege.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getServerVersion(module: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'getServerVersion');
      const params: Record<string, any> = {};
      params['module'] = module;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.VersionBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getClientConfig(keys: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'getClientConfig');
      const params: Record<string, any> = {};
      params['keys'] = keys;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.PairBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getInvited(email: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'getInvited');
      const params: Record<string, any> = {};
      params['email'] = email;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async sendValidationMail(email: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'sendValidationMail');
      const params: Record<string, any> = {};
      params['email'] = email;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async sendResetPasswordEmail(email: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'sendResetPasswordEmail');
      const params: Record<string, any> = {};
      params['email'] = email;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async changeUserPassword(token: any, password: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'changeUserPassword');
      const params: Record<string, any> = {};
      params['token'] = token;
      params['password'] = password;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async validateUser(token: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'validateUser');
      const params: Record<string, any> = {};
      params['token'] = token;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async canCreatePrivateProject(teamOrUserId: any): Promise<any> {
    let answer: any = true;
    let response: any;
    try {
      const uri = URI.create('api/v1/user' + '/' + 'canCreatePrivateProject');
      const params: Record<string, any> = {};
      params['teamOrUserId'] = teamOrUserId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = decodeTSON(new Uint8Array(await response.bytes()))[0];
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class QueryServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/query');
  }

  override getServiceName(): string {
    return 'PersistentObject';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.PersistentObjectBase.createFromJson(m);
    } else {
      return new modelImpl.PersistentObject(m);
    }
  }

  async findByOwnerAndKindAndDate(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('findByOwnerAndKindAndDate', keys, useFactory);
  }

  async findByOwnerAndProjectAndKindAndDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByOwnerAndProjectAndKindAndDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findByOwnerAndKind(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('findByOwnerAndKind', keys, useFactory);
  }

  async findPublicByKind(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('findPublicByKind', keys, useFactory);
  }

  async findByProjectAndKindAndDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByProjectAndKindAndDate', startKey, endKey, limit, skip, descending, useFactory);
  }


}

export class ProjectDocumentServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/pd');
  }

  override getServiceName(): string {
    return 'ProjectDocument';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.ProjectDocumentBase.createFromJson(m);
    } else {
      return new modelImpl.ProjectDocument(m);
    }
  }

  async findProjectObjectsByLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findProjectObjectsByLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findProjectObjectsByFolderAndName(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findProjectObjectsByFolderAndName', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findFileByLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findFileByLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findSchemaByLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findSchemaByLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findSchemaByOwnerAndLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findSchemaByOwnerAndLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findFileByOwnerAndLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findFileByOwnerAndLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async getParentFolders(documentId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/pd' + '/' + 'getParentFolders');
      const params: Record<string, any> = {};
      params['documentId'] = documentId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.FolderDocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async cloneProjectDocument(documentId: any, projectId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/pd' + '/' + 'cloneProjectDocument');
      const params: Record<string, any> = {};
      params['documentId'] = documentId;
      params['projectId'] = projectId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ProjectDocumentBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getFromPath(projectId: any, path: any, useFactory: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/pd' + '/' + 'getFromPath');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      params['path'] = path;
      params['useFactory'] = useFactory;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ProjectDocumentBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class TeamServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/team');
  }

  override getServiceName(): string {
    return 'Team';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.TeamBase.createFromJson(m);
    } else {
      return new modelImpl.Team(m);
    }
  }

  async findTeamByOwner(keys: any[], useFactory = false): Promise<any[]> {
    return this.findKeys('teamByOwner', keys, useFactory);
  }

  async profiles(teamId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/team' + '/' + 'profiles');
      const params: Record<string, any> = {};
      params['teamId'] = teamId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ProfilesBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async resourceSummary(teamId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/team' + '/' + 'resourceSummary');
      const params: Record<string, any> = {};
      params['teamId'] = teamId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ResourceSummaryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async transferOwnership(teamIds: any, newOwner: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/team' + '/' + 'transferOwnership');
      const params: Record<string, any> = {};
      params['teamIds'] = teamIds;
      params['newOwner'] = newOwner;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = null;
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class ProjectServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/project');
  }

  override getServiceName(): string {
    return 'Project';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.ProjectBase.createFromJson(m);
    } else {
      return new modelImpl.Project(m);
    }
  }

  async findByIsPublicAndLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByIsPublicAndLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findByTeamAndIsPublicAndLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findByTeamAndIsPublicAndLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async profiles(projectId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/project' + '/' + 'profiles');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ProfilesBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async resourceSummary(projectId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/project' + '/' + 'resourceSummary');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ResourceSummaryBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async explore(category: any, start: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/project' + '/' + 'explore');
      const params: Record<string, any> = {};
      params['category'] = category;
      params['start'] = start;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.ProjectBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async recentProjects(userId: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/project' + '/' + 'recentProjects');
      const params: Record<string, any> = {};
      params['userId'] = userId;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.ProjectBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async cloneProject(projectId: any, project: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/project' + '/' + 'cloneProject');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      params['project'] = project.toJson();
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.ProjectBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class DocumentServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/d');
  }

  override getServiceName(): string {
    return 'Document';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.DocumentBase.createFromJson(m);
    } else {
      return new modelImpl.Document(m);
    }
  }

  async findWorkflowByTagOwnerCreatedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findWorkflowByTagOwnerCreatedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findProjectByOwnersAndName(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findProjectByOwnersAndName', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findProjectByOwnersAndCreatedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findProjectByOwnersAndCreatedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findOperatorByOwnerLastModifiedDate(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findOperatorByOwnerLastModifiedDate', startKey, endKey, limit, skip, descending, useFactory);
  }

  async findOperatorByUrlAndVersion(startKey: any, endKey: any, limit = 200, skip = 0, descending = true, useFactory = false): Promise<any[]> {
    return this.findStartKeys('findOperatorByUrlAndVersion', startKey, endKey, limit, skip, descending, useFactory);
  }

  async search(query: any, limit: any, useFactory: any, bookmark: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'search');
      const params: Record<string, any> = {};
      params['query'] = query;
      params['limit'] = limit;
      params['useFactory'] = useFactory;
      params['bookmark'] = bookmark;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = modelBase.SearchResultBase.createFromJson(decodeTSON(new Uint8Array(await response.bytes())));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getLibrary(projectId: any, teamIds: any, docTypes: any, tags: any, offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'getLibrary');
      const params: Record<string, any> = {};
      params['projectId'] = projectId;
      params['teamIds'] = teamIds;
      params['docTypes'] = docTypes;
      params['tags'] = tags;
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.DocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTercenLibrary(offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'getTercenLibrary');
      const params: Record<string, any> = {};
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.DocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTercenOperatorLibrary(offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'getTercenOperatorLibrary');
      const params: Record<string, any> = {};
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.OperatorBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTercenWorkflowLibrary(offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'getTercenWorkflowLibrary');
      const params: Record<string, any> = {};
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.DocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTercenAppLibrary(offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'getTercenAppLibrary');
      const params: Record<string, any> = {};
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.DocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }

  async getTercenDatasetLibrary(offset: any, limit: any): Promise<any> {
    let answer: any = null;
    let response: any;
    try {
      const uri = URI.create('api/v1/d' + '/' + 'getTercenDatasetLibrary');
      const params: Record<string, any> = {};
      params['offset'] = offset;
      params['limit'] = limit;
      response = await this.getHttpClient().post(this.getServiceUri(uri).toString(), null, encodeTSON(params));
      if (response.code() !== 200) {
        await this.onResponseError(response);
      } else {
        answer = (decodeTSON(new Uint8Array(await response.bytes())) as any[]).map((sch: any) => modelBase.DocumentBase.createFromJson(sch));
      }
    } catch (e) {
      this.onError(e);
    }
    return answer;
  }
}

export class OperatorServiceBase extends HttpClientService {

  override getBaseUri(): URI {
    return URI.create('api/v1/operator');
  }

  override getServiceName(): string {
    return 'Operator';
  }

  toJson(object: any): Record<string, any> {
    return object.toJson();
  }

  override fromJson(m: any, useFactory = true): any {
    if (m == null) return null;
    if (useFactory) {
      return modelBase.OperatorBase.createFromJson(m);
    } else {
      return new modelImpl.Operator(m);
    }
  }
}

