import * as base from './base.js';

export class CranLibraryService extends base.CranLibraryServiceBase {
  constructor() {
    super();
  }
}

export class WorkerService extends base.WorkerServiceBase {
  constructor() {
    super();
  }
}

export class GarbageCollectorService extends base.GarbageCollectorServiceBase {
  constructor() {
    super();
  }
}

export class FileService extends base.FileServiceBase {
  constructor() {
    super();
  }
}

export class LockService extends base.LockServiceBase {
  constructor() {
    super();
  }
}

export class SubscriptionPlanService extends base.SubscriptionPlanServiceBase {
  constructor() {
    super();
  }
}

export class PersistentService extends base.PersistentServiceBase {
  constructor() {
    super();
  }
}

export class ActivityService extends base.ActivityServiceBase {
  constructor() {
    super();
  }
}

export class FolderService extends base.FolderServiceBase {
  constructor() {
    super();
  }
}

export class TableSchemaService extends base.TableSchemaServiceBase {
  constructor() {
    super();
  }
}

export class TaskService extends base.TaskServiceBase {
  constructor() {
    super();
  }
}

export class UserSecretService extends base.UserSecretServiceBase {
  constructor() {
    super();
  }
}

export class PatchRecordService extends base.PatchRecordServiceBase {
  constructor() {
    super();
  }
}

export class EventService extends base.EventServiceBase {
  constructor() {
    super();
  }
}

export class WorkflowService extends base.WorkflowServiceBase {
  constructor() {
    super();
  }
}

export class UserService extends base.UserServiceBase {
  constructor() {
    super();
  }

  override async connect(usernameOrEmail: any, password: any): Promise<any> {
    return this.connect2('', usernameOrEmail, password);
  }

  override async connect2(domain: any, usernameOrEmail: any, password: any): Promise<any> {
    const session = await super.connect2(domain, usernameOrEmail, password);
    this.tercenClient.httpClient.authorization = session.token.token;
    return session;
  }
}

export class QueryService extends base.QueryServiceBase {
  constructor() {
    super();
  }
}

export class ProjectDocumentService extends base.ProjectDocumentServiceBase {
  constructor() {
    super();
  }
}

export class TeamService extends base.TeamServiceBase {
  constructor() {
    super();
  }
}

export class ProjectService extends base.ProjectServiceBase {
  constructor() {
    super();
  }
}

export class DocumentService extends base.DocumentServiceBase {
  constructor() {
    super();
  }
}

export class OperatorService extends base.OperatorServiceBase {
  constructor() {
    super();
  }
}

