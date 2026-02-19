import * as impl from './impl.js';
import { HttpClient, URI } from '../http/HttpClientService.js';

export class TercenClientBase {
  httpClient: HttpClient;
  tercenURI: URI;
  cranLibraryService: impl.CranLibraryService;
  workerService: impl.WorkerService;
  garbageCollectorService: impl.GarbageCollectorService;
  fileService: impl.FileService;
  lockService: impl.LockService;
  subscriptionPlanService: impl.SubscriptionPlanService;
  persistentService: impl.PersistentService;
  activityService: impl.ActivityService;
  folderService: impl.FolderService;
  tableSchemaService: impl.TableSchemaService;
  taskService: impl.TaskService;
  userSecretService: impl.UserSecretService;
  patchRecordService: impl.PatchRecordService;
  eventService: impl.EventService;
  workflowService: impl.WorkflowService;
  userService: impl.UserService;
  queryService: impl.QueryService;
  projectDocumentService: impl.ProjectDocumentService;
  teamService: impl.TeamService;
  projectService: impl.ProjectService;
  documentService: impl.DocumentService;
  operatorService: impl.OperatorService;

  constructor() {
    this.httpClient = new HttpClient();
    this.tercenURI = URI.create('https://tercen.com/');
    this.cranLibraryService = new impl.CranLibraryService();
    this.cranLibraryService.tercenClient = this;
    this.workerService = new impl.WorkerService();
    this.workerService.tercenClient = this;
    this.garbageCollectorService = new impl.GarbageCollectorService();
    this.garbageCollectorService.tercenClient = this;
    this.fileService = new impl.FileService();
    this.fileService.tercenClient = this;
    this.lockService = new impl.LockService();
    this.lockService.tercenClient = this;
    this.subscriptionPlanService = new impl.SubscriptionPlanService();
    this.subscriptionPlanService.tercenClient = this;
    this.persistentService = new impl.PersistentService();
    this.persistentService.tercenClient = this;
    this.activityService = new impl.ActivityService();
    this.activityService.tercenClient = this;
    this.folderService = new impl.FolderService();
    this.folderService.tercenClient = this;
    this.tableSchemaService = new impl.TableSchemaService();
    this.tableSchemaService.tercenClient = this;
    this.taskService = new impl.TaskService();
    this.taskService.tercenClient = this;
    this.userSecretService = new impl.UserSecretService();
    this.userSecretService.tercenClient = this;
    this.patchRecordService = new impl.PatchRecordService();
    this.patchRecordService.tercenClient = this;
    this.eventService = new impl.EventService();
    this.eventService.tercenClient = this;
    this.workflowService = new impl.WorkflowService();
    this.workflowService.tercenClient = this;
    this.userService = new impl.UserService();
    this.userService.tercenClient = this;
    this.queryService = new impl.QueryService();
    this.queryService.tercenClient = this;
    this.projectDocumentService = new impl.ProjectDocumentService();
    this.projectDocumentService.tercenClient = this;
    this.teamService = new impl.TeamService();
    this.teamService.tercenClient = this;
    this.projectService = new impl.ProjectService();
    this.projectService.tercenClient = this;
    this.documentService = new impl.DocumentService();
    this.documentService.tercenClient = this;
    this.operatorService = new impl.OperatorService();
    this.operatorService.tercenClient = this;
  }
}

