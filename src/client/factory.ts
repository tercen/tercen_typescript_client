import { TercenClientBase } from './factory_base.js';
import { URI } from '../http/HttpClientService.js';

export class TercenClient extends TercenClientBase {
  constructor(uri?: string) {
    super();
    if (uri !== undefined) {
      this.tercenURI = URI.create(uri);
    }
  }
}

