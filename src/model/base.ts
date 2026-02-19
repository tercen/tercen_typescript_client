import * as Vocabulary from './vocabulary.js';
import { BaseObject } from '../base/BaseObject.js';

const _registry: Record<string, new (m?: any) => BaseObject> = {};
export function registerClass(kind: string, ctor: new (m?: any) => BaseObject): void { _registry[kind] = ctor; }
export function createFromRegistry(kind: string, m: any): BaseObject { const Ctor = _registry[kind]; if (!Ctor) throw new Error('Unknown kind: ' + kind); return new Ctor(m); }

export class SciObjectBase extends BaseObject {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.SciObject_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): SciObjectBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.SciObject_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.EnumeratedProperty_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FactorsProperty_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FormulaProperty_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DoubleProperty_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.StringProperty_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.BooleanProperty_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GateOperatorModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.AnnotationOperatorModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.NamedFilter_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FilterExpr2d_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Filter_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FilterExpr_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RunningState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RunningDependentState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FailedState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CanceledState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DoneState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.InitState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PendingState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.StorageProfile_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RunProfile_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CpuTimeProfile_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableProfile_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ApiCallProfile_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.WhereRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DistinctRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.SelectPairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ReferenceRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.InMemoryRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RenameRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.UnionRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RangeRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.SimpleRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GatherRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CompositeRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GroupByRelation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GroupStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.InStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OutStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.NamespaceStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RelationStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ExportStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ModelStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ViewStep_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.InputPort_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OutputPort_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks2_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Team_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RSourceLibrary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RenvInstalledLibrary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GitOperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FileDocument_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FolderDocument_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Schema_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Workflow_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.User_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RLibrary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Operator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.WorkerEndpoint_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ProjectDocument_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Project_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.SubscriptionPlan_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ExportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CSVTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CubeQueryTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ImportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TestOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ImportGitDatasetTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RunWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RunWebAppTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ExportTableTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ProjectTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GlTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.LibraryTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CreateGitOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GitProjectTask_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaskLogEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaskProgressEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaskDataEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaskStateEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PatchRecords_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaskEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GenericEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PersistentChannelEvent_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GarbageObject_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Activity_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Document_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Lock_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Task_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Event_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.UserSecret_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Column_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.StartProcess_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Relation_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Step_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Port_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PersistentObject_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Link_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ColumnSchema_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CSVFileMetadata_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.JetPalette_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RampPalette_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CategoryPalette_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.DoubleColorElement_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.StringColorElement_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableStepModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Crosstab_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.JoinStepModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.WizardStepModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.MeltStepModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ExportModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.MappingFactor_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.MetaFactor_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Attribute_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ChartLine_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ChartPoint_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ChartHeatmap_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ChartBar_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ChartSize_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Rectangle_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ResourceSummary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.BillingInfo_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Property_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Version_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Filters_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CubeQuery_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Feature_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.UserSession_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Table_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Acl_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GateNode_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaskSummary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Token_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ZipEntry_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.JoinOperator_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CrosstabTable_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.XYAxisList_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FilterTopExpr_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.State_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PatchRecord_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ColumnSchemaMetaData_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Privilege_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ViesInfo_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RDescription_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Profile_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Date_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.StepState_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorResult_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Address_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.XYAxis_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.IdObject_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Principal_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorEstimateModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Url_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.RProxy_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorSpec_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Pair_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FileMetadata_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Worker_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Ace_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Labels_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorSettings_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableSummary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Point_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Summary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Errors_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Palette_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.GraphicalFactor_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ColorList_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.SearchResult_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.AnnotationModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ColorElement_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PreProcessor_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.FileSummary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Properties_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.PropertyValue_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.AclContext_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorUnitTest_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.StepModel_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Profiles_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.OperatorRef_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Factor_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ColumnPair_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TaxId_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Plan_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.CSVParserParam_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.AppDesign_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Axis_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Colors_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.TableProperties_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.Chart_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    if (kind === Vocabulary.ZipSummary_CLASS) {
      return createFromRegistry(kind, m) as SciObjectBase;
    }
    throw new Error("bad kind: " + kind + " for class SciObject in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.SciObject_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.SciObject_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class IdObjectBase extends SciObjectBase {
  id!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.id = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.IdObject_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.id = m[Vocabulary.id_DP];
  }

  static createFromJson(m: Record<string, any>): IdObjectBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.IdObject_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TableRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.WhereRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.DistinctRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.SelectPairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ReferenceRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.InMemoryRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.PairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RenameRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.UnionRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RangeRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.SimpleRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GatherRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.CompositeRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GroupByRelation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GroupStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.InStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.OutStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TableStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.NamespaceStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RelationStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ExportStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ModelStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ViewStep_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.InputPort_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.OutputPort_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks2_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Team_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RSourceLibrary_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RenvInstalledLibrary_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GitOperator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.FileDocument_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.FolderDocument_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Schema_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Workflow_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.User_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RLibrary_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Operator_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.WorkerEndpoint_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ProjectDocument_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Project_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.SubscriptionPlan_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ExportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.CSVTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.CubeQueryTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ImportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TestOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ImportGitDatasetTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RunWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.RunWebAppTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ExportTableTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ProjectTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GlTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.LibraryTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.CreateGitOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GitProjectTask_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TaskLogEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TaskProgressEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TaskDataEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TaskStateEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.PatchRecords_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.TaskEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GenericEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.PersistentChannelEvent_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.GarbageObject_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Activity_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Document_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Lock_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Task_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Event_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.UserSecret_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Column_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.StartProcess_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Relation_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Step_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Port_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.PersistentObject_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.Link_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    if (kind === Vocabulary.ColumnSchema_CLASS) {
      return createFromRegistry(kind, m) as IdObjectBase;
    }
    throw new Error("bad kind: " + kind + " for class IdObject in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.IdObject_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.IdObject_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.id_DP] = this.id;
    return m;
  }

}

export class PersistentObjectBase extends IdObjectBase {
  isDeleted!: boolean;
  rev!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.isDeleted = false;
      this.rev = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PersistentObject_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.isDeleted = m[Vocabulary.isDeleted_DP];
    this.rev = m[Vocabulary.rev_DP];
  }

  static createFromJson(m: Record<string, any>): PersistentObjectBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PersistentObject_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks2_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Team_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.RSourceLibrary_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.RenvInstalledLibrary_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GitOperator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.FileDocument_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.FolderDocument_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Schema_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Workflow_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.User_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.RLibrary_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Operator_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.WorkerEndpoint_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ProjectDocument_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Project_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.SubscriptionPlan_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ExportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.CSVTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.CubeQueryTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ImportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TestOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ImportGitDatasetTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.RunWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.RunWebAppTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ExportTableTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.ProjectTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GlTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.LibraryTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.CreateGitOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GitProjectTask_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TaskLogEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TaskProgressEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TaskDataEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TaskStateEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.PatchRecords_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.TaskEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GenericEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.PersistentChannelEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.GarbageObject_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Activity_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Document_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Lock_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Task_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.Event_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    if (kind === Vocabulary.UserSecret_CLASS) {
      return createFromRegistry(kind, m) as PersistentObjectBase;
    }
    throw new Error("bad kind: " + kind + " for class PersistentObject in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PersistentObject_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PersistentObject_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.isDeleted_DP] = this.isDeleted;
    m[Vocabulary.rev_DP] = this.rev;
    return m;
  }

}

export class DocumentBase extends PersistentObjectBase {
  description!: string;
  name!: string;
  tags!: string[];
  version!: string;
  isPublic!: boolean;
  acl!: AclBase;
  createdDate!: DateBase;
  lastModifiedDate!: DateBase;
  urls!: UrlBase[];
  meta!: PairBase[];
  url!: UrlBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.description = '';
      this.name = '';
      this.tags = [];
      this.version = '';
      this.isPublic = true;
      this.acl = createFromRegistry(Vocabulary.Acl_CLASS, undefined) as AclBase;
      this.createdDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.lastModifiedDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.urls = [];
      this.meta = [];
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Document_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.description = m[Vocabulary.description_DP];
    this.name = m[Vocabulary.name_DP];
    if (m[Vocabulary.tags_DP] == null) {
      this.tags = [];
    } else {
      this.tags = m[Vocabulary.tags_DP];
    }
    this.version = m[Vocabulary.version_DP];
    this.isPublic = m[Vocabulary.isPublic_DP];
    if (m[Vocabulary.acl_OP] == null) {
      this.acl = createFromRegistry(Vocabulary.Acl_CLASS, undefined) as AclBase;
    } else {
      this.acl = AclBase.createFromJson(m[Vocabulary.acl_OP]) as AclBase;
    }
    if (m[Vocabulary.createdDate_OP] == null) {
      this.createdDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.createdDate = DateBase.createFromJson(m[Vocabulary.createdDate_OP]) as DateBase;
    }
    if (m[Vocabulary.lastModifiedDate_OP] == null) {
      this.lastModifiedDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.lastModifiedDate = DateBase.createFromJson(m[Vocabulary.lastModifiedDate_OP]) as DateBase;
    }
    if (m[Vocabulary.urls_OP] == null) {
      this.urls = [];
    } else {
      this.urls = [];
      for (const o of m[Vocabulary.urls_OP]) {
        this.urls.push(UrlBase.createFromJson(o) as UrlBase);
      }
    }
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
    if (m[Vocabulary.url_OP] == null) {
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      this.url = UrlBase.createFromJson(m[Vocabulary.url_OP]) as UrlBase;
    }
  }

  static createFromJson(m: Record<string, any>): DocumentBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Document_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.Team_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.RSourceLibrary_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.RenvInstalledLibrary_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.GitOperator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.FileDocument_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.FolderDocument_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.Schema_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.Workflow_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.User_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.RLibrary_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.Operator_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.WorkerEndpoint_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.ProjectDocument_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.Project_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    if (kind === Vocabulary.SubscriptionPlan_CLASS) {
      return createFromRegistry(kind, m) as DocumentBase;
    }
    throw new Error("bad kind: " + kind + " for class Document in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Document_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Document_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.description_DP] = this.description;
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.acl_OP] = this.acl === null ? null : this.acl.toJson();
    m[Vocabulary.createdDate_OP] = this.createdDate === null ? null : this.createdDate.toJson();
    m[Vocabulary.lastModifiedDate_OP] = this.lastModifiedDate === null ? null : this.lastModifiedDate.toJson();
    m[Vocabulary.urls_OP] = this.urls.map((x: any) => x.toJson());
    m[Vocabulary.tags_DP] = this.tags;
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    m[Vocabulary.url_OP] = this.url === null ? null : this.url.toJson();
    m[Vocabulary.version_DP] = this.version;
    m[Vocabulary.isPublic_DP] = this.isPublic;
    return m;
  }

}

export class UserBase extends DocumentBase {
  email!: string;
  isValidated!: boolean;
  domain!: string;
  roles!: string[];
  invitedByUsername!: string;
  invitationCounts!: number;
  maxInvitation!: number;
  teamAcl!: AclBase;
  billingInfo!: BillingInfoBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.email = '';
      this.isValidated = true;
      this.domain = '';
      this.roles = [];
      this.invitedByUsername = '';
      this.invitationCounts = 0;
      this.maxInvitation = 0;
      this.teamAcl = createFromRegistry(Vocabulary.Acl_CLASS, undefined) as AclBase;
      this.billingInfo = createFromRegistry(Vocabulary.BillingInfo_CLASS, undefined) as BillingInfoBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.User_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.email = m[Vocabulary.email_DP];
    this.isValidated = m[Vocabulary.isValidated_DP];
    this.domain = m[Vocabulary.domain_DP];
    if (m[Vocabulary.roles_DP] == null) {
      this.roles = [];
    } else {
      this.roles = m[Vocabulary.roles_DP];
    }
    this.invitedByUsername = m[Vocabulary.invitedByUsername_DP];
    this.invitationCounts = m[Vocabulary.invitationCounts_DP];
    this.maxInvitation = m[Vocabulary.maxInvitation_DP];
    if (m[Vocabulary.teamAcl_OP] == null) {
      this.teamAcl = createFromRegistry(Vocabulary.Acl_CLASS, undefined) as AclBase;
    } else {
      this.teamAcl = AclBase.createFromJson(m[Vocabulary.teamAcl_OP]) as AclBase;
    }
    if (m[Vocabulary.billingInfo_OP] == null) {
      this.billingInfo = createFromRegistry(Vocabulary.BillingInfo_CLASS, undefined) as BillingInfoBase;
    } else {
      this.billingInfo = BillingInfoBase.createFromJson(m[Vocabulary.billingInfo_OP]) as BillingInfoBase;
    }
  }

  static createFromJson(m: Record<string, any>): UserBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.User_CLASS) {
      return createFromRegistry(kind, m) as UserBase;
    }
    if (kind === Vocabulary.Team_CLASS) {
      return createFromRegistry(kind, m) as UserBase;
    }
    throw new Error("bad kind: " + kind + " for class User in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.User_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.User_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.email_DP] = this.email;
    m[Vocabulary.isValidated_DP] = this.isValidated;
    m[Vocabulary.domain_DP] = this.domain;
    m[Vocabulary.roles_DP] = this.roles;
    m[Vocabulary.teamAcl_OP] = this.teamAcl === null ? null : this.teamAcl.toJson();
    m[Vocabulary.invitedByUsername_DP] = this.invitedByUsername;
    m[Vocabulary.invitationCounts_DP] = this.invitationCounts;
    m[Vocabulary.maxInvitation_DP] = this.maxInvitation;
    m[Vocabulary.billingInfo_OP] = this.billingInfo === null ? null : this.billingInfo.toJson();
    return m;
  }

}

export class TeamBase extends UserBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Team_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): TeamBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Team_CLASS) {
      return createFromRegistry(kind, m) as TeamBase;
    }
    throw new Error("bad kind: " + kind + " for class Team in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Team_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Team_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PropertyBase extends SciObjectBase {
  name!: string;
  description!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.description = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Property_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.description = m[Vocabulary.description_DP];
  }

  static createFromJson(m: Record<string, any>): PropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Property_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    if (kind === Vocabulary.EnumeratedProperty_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    if (kind === Vocabulary.FactorsProperty_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    if (kind === Vocabulary.FormulaProperty_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    if (kind === Vocabulary.DoubleProperty_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    if (kind === Vocabulary.StringProperty_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    if (kind === Vocabulary.BooleanProperty_CLASS) {
      return createFromRegistry(kind, m) as PropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class Property in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Property_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Property_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.description_DP] = this.description;
    return m;
  }

}

export class DoublePropertyBase extends PropertyBase {
  defaultValue!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.defaultValue = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DoubleProperty_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.defaultValue = m[Vocabulary.defaultValue_DP];
  }

  static createFromJson(m: Record<string, any>): DoublePropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DoubleProperty_CLASS) {
      return createFromRegistry(kind, m) as DoublePropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class DoubleProperty in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DoubleProperty_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DoubleProperty_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.defaultValue_DP] = this.defaultValue;
    return m;
  }

}

export class RectangleBase extends SciObjectBase {
  extent!: PointBase;
  topLeft!: PointBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.extent = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
      this.topLeft = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Rectangle_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.extent_OP] == null) {
      this.extent = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.extent = PointBase.createFromJson(m[Vocabulary.extent_OP]) as PointBase;
    }
    if (m[Vocabulary.topLeft_OP] == null) {
      this.topLeft = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.topLeft = PointBase.createFromJson(m[Vocabulary.topLeft_OP]) as PointBase;
    }
  }

  static createFromJson(m: Record<string, any>): RectangleBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Rectangle_CLASS) {
      return createFromRegistry(kind, m) as RectangleBase;
    }
    throw new Error("bad kind: " + kind + " for class Rectangle in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Rectangle_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Rectangle_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.extent_OP] = this.extent === null ? null : this.extent.toJson();
    m[Vocabulary.topLeft_OP] = this.topLeft === null ? null : this.topLeft.toJson();
    return m;
  }

}

export class StateBase extends SciObjectBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.State_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): StateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.State_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.RunningState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.RunningDependentState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.FailedState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.CanceledState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.DoneState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.InitState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    if (kind === Vocabulary.PendingState_CLASS) {
      return createFromRegistry(kind, m) as StateBase;
    }
    throw new Error("bad kind: " + kind + " for class State in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.State_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.State_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class RunningStateBase extends StateBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RunningState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): RunningStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RunningState_CLASS) {
      return createFromRegistry(kind, m) as RunningStateBase;
    }
    throw new Error("bad kind: " + kind + " for class RunningState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RunningState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RunningState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PatchRecordTypeBase extends BaseObject {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecordType_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordTypeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecordType_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordTypeBase;
    }
    if (kind === Vocabulary.PatchRecordListRemove_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordTypeBase;
    }
    if (kind === Vocabulary.PatchRecordListAdd_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordTypeBase;
    }
    if (kind === Vocabulary.PatchRecordListClear_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordTypeBase;
    }
    if (kind === Vocabulary.PatchRecordListInsert_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordTypeBase;
    }
    if (kind === Vocabulary.PatchRecordSet_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordTypeBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecordType in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecordType_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecordType_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PatchRecordListRemoveBase extends PatchRecordTypeBase {
  indexes!: number[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.indexes = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecordListRemove_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.indexes_DP] == null) {
      this.indexes = [];
    } else {
      this.indexes = m[Vocabulary.indexes_DP];
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordListRemoveBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecordListRemove_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordListRemoveBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecordListRemove in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecordListRemove_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecordListRemove_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.indexes_DP] = this.indexes;
    return m;
  }

}

export class RelationBase extends IdObjectBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Relation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): RelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Relation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.TableRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.WhereRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.DistinctRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.SelectPairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.ReferenceRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.InMemoryRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.PairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.RenameRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.UnionRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.RangeRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.SimpleRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.GatherRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.CompositeRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    if (kind === Vocabulary.GroupByRelation_CLASS) {
      return createFromRegistry(kind, m) as RelationBase;
    }
    throw new Error("bad kind: " + kind + " for class Relation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Relation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Relation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class WhereRelationBase extends RelationBase {
  relation!: RelationBase;
  filters!: FiltersBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.WhereRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
    if (m[Vocabulary.filters_OP] == null) {
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
    } else {
      this.filters = FiltersBase.createFromJson(m[Vocabulary.filters_OP]) as FiltersBase;
    }
  }

  static createFromJson(m: Record<string, any>): WhereRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.WhereRelation_CLASS) {
      return createFromRegistry(kind, m) as WhereRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class WhereRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.WhereRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.WhereRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.filters_OP] = this.filters === null ? null : this.filters.toJson();
    return m;
  }

}

export class ProfileBase extends SciObjectBase {
  name!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Profile_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
  }

  static createFromJson(m: Record<string, any>): ProfileBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Profile_CLASS) {
      return createFromRegistry(kind, m) as ProfileBase;
    }
    if (kind === Vocabulary.StorageProfile_CLASS) {
      return createFromRegistry(kind, m) as ProfileBase;
    }
    if (kind === Vocabulary.RunProfile_CLASS) {
      return createFromRegistry(kind, m) as ProfileBase;
    }
    if (kind === Vocabulary.CpuTimeProfile_CLASS) {
      return createFromRegistry(kind, m) as ProfileBase;
    }
    if (kind === Vocabulary.TableProfile_CLASS) {
      return createFromRegistry(kind, m) as ProfileBase;
    }
    if (kind === Vocabulary.ApiCallProfile_CLASS) {
      return createFromRegistry(kind, m) as ProfileBase;
    }
    throw new Error("bad kind: " + kind + " for class Profile in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Profile_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Profile_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    return m;
  }

}

export class StorageProfileBase extends ProfileBase {
  size!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.size = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StorageProfile_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.size = m[Vocabulary.size_DP];
  }

  static createFromJson(m: Record<string, any>): StorageProfileBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StorageProfile_CLASS) {
      return createFromRegistry(kind, m) as StorageProfileBase;
    }
    throw new Error("bad kind: " + kind + " for class StorageProfile in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StorageProfile_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StorageProfile_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.size_DP] = this.size;
    return m;
  }

}

export class OperatorOutputSpecBase extends BaseObject {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorOutputSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): OperatorOutputSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorOutputSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorOutputSpecBase;
    }
    if (kind === Vocabulary.ConditionalJoinSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorOutputSpecBase;
    }
    if (kind === Vocabulary.OperatorJoinSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorOutputSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorOutputSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorOutputSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorOutputSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ResourceSummaryBase extends SciObjectBase {
  storage!: number;
  usedStorage!: number;
  cpuTime!: number;
  usedCpuTime!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.storage = 0.0;
      this.usedStorage = 0.0;
      this.cpuTime = 0.0;
      this.usedCpuTime = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ResourceSummary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.storage = m[Vocabulary.storage_DP];
    this.usedStorage = m[Vocabulary.usedStorage_DP];
    this.cpuTime = m[Vocabulary.cpuTime_DP];
    this.usedCpuTime = m[Vocabulary.usedCpuTime_DP];
  }

  static createFromJson(m: Record<string, any>): ResourceSummaryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ResourceSummary_CLASS) {
      return createFromRegistry(kind, m) as ResourceSummaryBase;
    }
    throw new Error("bad kind: " + kind + " for class ResourceSummary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ResourceSummary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ResourceSummary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.storage_DP] = this.storage;
    m[Vocabulary.usedStorage_DP] = this.usedStorage;
    m[Vocabulary.cpuTime_DP] = this.cpuTime;
    m[Vocabulary.usedCpuTime_DP] = this.usedCpuTime;
    return m;
  }

}

export class BillingInfoBase extends SciObjectBase {
  firstName!: string;
  lastName!: string;
  companyName!: string;
  taxId!: TaxIdBase;
  address!: AddressBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.firstName = '';
      this.lastName = '';
      this.companyName = '';
      this.taxId = createFromRegistry(Vocabulary.TaxId_CLASS, undefined) as TaxIdBase;
      this.address = createFromRegistry(Vocabulary.Address_CLASS, undefined) as AddressBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.BillingInfo_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.firstName = m[Vocabulary.firstName_DP];
    this.lastName = m[Vocabulary.lastName_DP];
    this.companyName = m[Vocabulary.companyName_DP];
    if (m[Vocabulary.taxId_OP] == null) {
      this.taxId = createFromRegistry(Vocabulary.TaxId_CLASS, undefined) as TaxIdBase;
    } else {
      this.taxId = TaxIdBase.createFromJson(m[Vocabulary.taxId_OP]) as TaxIdBase;
    }
    if (m[Vocabulary.address_OP] == null) {
      this.address = createFromRegistry(Vocabulary.Address_CLASS, undefined) as AddressBase;
    } else {
      this.address = AddressBase.createFromJson(m[Vocabulary.address_OP]) as AddressBase;
    }
  }

  static createFromJson(m: Record<string, any>): BillingInfoBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.BillingInfo_CLASS) {
      return createFromRegistry(kind, m) as BillingInfoBase;
    }
    throw new Error("bad kind: " + kind + " for class BillingInfo in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.BillingInfo_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.BillingInfo_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.firstName_DP] = this.firstName;
    m[Vocabulary.lastName_DP] = this.lastName;
    m[Vocabulary.companyName_DP] = this.companyName;
    m[Vocabulary.taxId_OP] = this.taxId === null ? null : this.taxId.toJson();
    m[Vocabulary.address_OP] = this.address === null ? null : this.address.toJson();
    return m;
  }

}

export class EventBase extends PersistentObjectBase {
  date!: DateBase;
  meta!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.date = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.meta = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Event_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.date_OP] == null) {
      this.date = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.date = DateBase.createFromJson(m[Vocabulary.date_OP]) as DateBase;
    }
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): EventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Event_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.TaskLogEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.TaskProgressEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.TaskDataEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.TaskStateEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.PatchRecords_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.TaskEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.GenericEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    if (kind === Vocabulary.PersistentChannelEvent_CLASS) {
      return createFromRegistry(kind, m) as EventBase;
    }
    throw new Error("bad kind: " + kind + " for class Event in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Event_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Event_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.date_OP] = this.date === null ? null : this.date.toJson();
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    return m;
  }

}

export class PatchRecordsBase extends EventBase {
  u!: string;
  cI!: string;
  oI!: string;
  oR!: string;
  oK!: string;
  s!: number;
  rs!: PatchRecordBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.u = '';
      this.cI = '';
      this.oI = '';
      this.oR = '';
      this.oK = '';
      this.s = 0;
      this.rs = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecords_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.u = m[Vocabulary.u_DP];
    this.cI = m[Vocabulary.cI_DP];
    this.oI = m[Vocabulary.oI_DP];
    this.oR = m[Vocabulary.oR_DP];
    this.oK = m[Vocabulary.oK_DP];
    this.s = m[Vocabulary.s_DP];
    if (m[Vocabulary.rs_OP] == null) {
      this.rs = [];
    } else {
      this.rs = [];
      for (const o of m[Vocabulary.rs_OP]) {
        this.rs.push(PatchRecordBase.createFromJson(o) as PatchRecordBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecords_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordsBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecords in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecords_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecords_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.u_DP] = this.u;
    m[Vocabulary.cI_DP] = this.cI;
    m[Vocabulary.oI_DP] = this.oI;
    m[Vocabulary.oR_DP] = this.oR;
    m[Vocabulary.oK_DP] = this.oK;
    m[Vocabulary.s_DP] = this.s;
    m[Vocabulary.rs_OP] = this.rs.map((x: any) => x.toJson());
    return m;
  }

}

export class GarbageObjectBase extends PersistentObjectBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GarbageObject_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): GarbageObjectBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GarbageObject_CLASS) {
      return createFromRegistry(kind, m) as GarbageObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks_CLASS) {
      return createFromRegistry(kind, m) as GarbageObjectBase;
    }
    if (kind === Vocabulary.GarbageTasks2_CLASS) {
      return createFromRegistry(kind, m) as GarbageObjectBase;
    }
    throw new Error("bad kind: " + kind + " for class GarbageObject in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GarbageObject_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GarbageObject_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class GarbageTasksBase extends GarbageObjectBase {
  workflowId!: string;
  deletedTaskIds!: string[];
  addedTaskIds!: string[];
  deletedStepIds!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.workflowId = '';
      this.deletedTaskIds = [];
      this.addedTaskIds = [];
      this.deletedStepIds = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GarbageTasks_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.workflowId = m[Vocabulary.workflowId_DP];
    if (m[Vocabulary.deletedTaskIds_DP] == null) {
      this.deletedTaskIds = [];
    } else {
      this.deletedTaskIds = m[Vocabulary.deletedTaskIds_DP];
    }
    if (m[Vocabulary.addedTaskIds_DP] == null) {
      this.addedTaskIds = [];
    } else {
      this.addedTaskIds = m[Vocabulary.addedTaskIds_DP];
    }
    if (m[Vocabulary.deletedStepIds_DP] == null) {
      this.deletedStepIds = [];
    } else {
      this.deletedStepIds = m[Vocabulary.deletedStepIds_DP];
    }
  }

  static createFromJson(m: Record<string, any>): GarbageTasksBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GarbageTasks_CLASS) {
      return createFromRegistry(kind, m) as GarbageTasksBase;
    }
    throw new Error("bad kind: " + kind + " for class GarbageTasks in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GarbageTasks_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GarbageTasks_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.workflowId_DP] = this.workflowId;
    m[Vocabulary.deletedTaskIds_DP] = this.deletedTaskIds;
    m[Vocabulary.addedTaskIds_DP] = this.addedTaskIds;
    m[Vocabulary.deletedStepIds_DP] = this.deletedStepIds;
    return m;
  }

}

export class VersionBase extends SciObjectBase {
  major!: number;
  minor!: number;
  patch!: number;
  tag!: string;
  date!: string;
  commit!: string;
  features!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.major = 0;
      this.minor = 0;
      this.patch = 0;
      this.tag = '';
      this.date = '';
      this.commit = '';
      this.features = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Version_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.major = m[Vocabulary.major_DP];
    this.minor = m[Vocabulary.minor_DP];
    this.patch = m[Vocabulary.patch_DP];
    this.tag = m[Vocabulary.tag_DP];
    this.date = m[Vocabulary.date_DP];
    this.commit = m[Vocabulary.commit_DP];
    if (m[Vocabulary.features_DP] == null) {
      this.features = [];
    } else {
      this.features = m[Vocabulary.features_DP];
    }
  }

  static createFromJson(m: Record<string, any>): VersionBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Version_CLASS) {
      return createFromRegistry(kind, m) as VersionBase;
    }
    throw new Error("bad kind: " + kind + " for class Version in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Version_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Version_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.major_DP] = this.major;
    m[Vocabulary.minor_DP] = this.minor;
    m[Vocabulary.patch_DP] = this.patch;
    m[Vocabulary.tag_DP] = this.tag;
    m[Vocabulary.date_DP] = this.date;
    m[Vocabulary.commit_DP] = this.commit;
    m[Vocabulary.features_DP] = this.features;
    return m;
  }

}

export class FiltersBase extends SciObjectBase {
  removeNaN!: boolean;
  namedFilters!: NamedFilterBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.removeNaN = true;
      this.namedFilters = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Filters_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.removeNaN = m[Vocabulary.removeNaN_DP];
    if (m[Vocabulary.namedFilters_OP] == null) {
      this.namedFilters = [];
    } else {
      this.namedFilters = [];
      for (const o of m[Vocabulary.namedFilters_OP]) {
        this.namedFilters.push(NamedFilterBase.createFromJson(o) as NamedFilterBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): FiltersBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Filters_CLASS) {
      return createFromRegistry(kind, m) as FiltersBase;
    }
    throw new Error("bad kind: " + kind + " for class Filters in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Filters_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Filters_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.removeNaN_DP] = this.removeNaN;
    m[Vocabulary.namedFilters_OP] = this.namedFilters.map((x: any) => x.toJson());
    return m;
  }

}

export class ChartBase extends SciObjectBase {
  name!: string;
  properties!: PropertiesBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.properties = createFromRegistry(Vocabulary.Properties_CLASS, undefined) as PropertiesBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Chart_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = createFromRegistry(Vocabulary.Properties_CLASS, undefined) as PropertiesBase;
    } else {
      this.properties = PropertiesBase.createFromJson(m[Vocabulary.properties_OP]) as PropertiesBase;
    }
  }

  static createFromJson(m: Record<string, any>): ChartBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Chart_CLASS) {
      return createFromRegistry(kind, m) as ChartBase;
    }
    if (kind === Vocabulary.ChartLine_CLASS) {
      return createFromRegistry(kind, m) as ChartBase;
    }
    if (kind === Vocabulary.ChartPoint_CLASS) {
      return createFromRegistry(kind, m) as ChartBase;
    }
    if (kind === Vocabulary.ChartHeatmap_CLASS) {
      return createFromRegistry(kind, m) as ChartBase;
    }
    if (kind === Vocabulary.ChartBar_CLASS) {
      return createFromRegistry(kind, m) as ChartBase;
    }
    if (kind === Vocabulary.ChartSize_CLASS) {
      return createFromRegistry(kind, m) as ChartBase;
    }
    throw new Error("bad kind: " + kind + " for class Chart in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Chart_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Chart_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.properties_OP] = this.properties === null ? null : this.properties.toJson();
    return m;
  }

}

export class ChartHeatmapBase extends ChartBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ChartHeatmap_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ChartHeatmapBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ChartHeatmap_CLASS) {
      return createFromRegistry(kind, m) as ChartHeatmapBase;
    }
    throw new Error("bad kind: " + kind + " for class ChartHeatmap in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ChartHeatmap_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ChartHeatmap_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class CValuesBase extends BaseObject {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CValues_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): CValuesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CValues_CLASS) {
      return createFromRegistry(kind, m) as CValuesBase;
    }
    if (kind === Vocabulary.I32Values_CLASS) {
      return createFromRegistry(kind, m) as CValuesBase;
    }
    if (kind === Vocabulary.F64Values_CLASS) {
      return createFromRegistry(kind, m) as CValuesBase;
    }
    if (kind === Vocabulary.StrValues_CLASS) {
      return createFromRegistry(kind, m) as CValuesBase;
    }
    throw new Error("bad kind: " + kind + " for class CValues in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CValues_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CValues_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class I32ValuesBase extends CValuesBase {
  values!: number[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.values = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.I32Values_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.values_DP] == null) {
      this.values = [];
    } else {
      this.values = m[Vocabulary.values_DP];
    }
  }

  static createFromJson(m: Record<string, any>): I32ValuesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.I32Values_CLASS) {
      return createFromRegistry(kind, m) as I32ValuesBase;
    }
    throw new Error("bad kind: " + kind + " for class I32Values in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.I32Values_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.I32Values_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.values_DP] = this.values;
    return m;
  }

}

export class StatisticNodeBase extends BaseObject {
  name!: string;
  meta!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.meta = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StatisticNode_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): StatisticNodeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StatisticNode_CLASS) {
      return createFromRegistry(kind, m) as StatisticNodeBase;
    }
    throw new Error("bad kind: " + kind + " for class StatisticNode in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StatisticNode_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StatisticNode_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    return m;
  }

}

export class CubeQueryBase extends SciObjectBase {
  qtHash!: string;
  columnHash!: string;
  rowHash!: string;
  relation!: RelationBase;
  colColumns!: FactorBase[];
  rowColumns!: FactorBase[];
  axisQueries!: CubeAxisQueryBase[];
  filters!: FiltersBase;
  operatorSettings!: OperatorSettingsBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.qtHash = '';
      this.columnHash = '';
      this.rowHash = '';
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
      this.colColumns = [];
      this.rowColumns = [];
      this.axisQueries = [];
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
      this.operatorSettings = createFromRegistry(Vocabulary.OperatorSettings_CLASS, undefined) as OperatorSettingsBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CubeQuery_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.qtHash = m[Vocabulary.qtHash_DP];
    this.columnHash = m[Vocabulary.columnHash_DP];
    this.rowHash = m[Vocabulary.rowHash_DP];
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
    if (m[Vocabulary.colColumns_OP] == null) {
      this.colColumns = [];
    } else {
      this.colColumns = [];
      for (const o of m[Vocabulary.colColumns_OP]) {
        this.colColumns.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.rowColumns_OP] == null) {
      this.rowColumns = [];
    } else {
      this.rowColumns = [];
      for (const o of m[Vocabulary.rowColumns_OP]) {
        this.rowColumns.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.axisQueries_OP] == null) {
      this.axisQueries = [];
    } else {
      this.axisQueries = [];
      for (const o of m[Vocabulary.axisQueries_OP]) {
        this.axisQueries.push(CubeAxisQueryBase.createFromJson(o) as CubeAxisQueryBase);
      }
    }
    if (m[Vocabulary.filters_OP] == null) {
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
    } else {
      this.filters = FiltersBase.createFromJson(m[Vocabulary.filters_OP]) as FiltersBase;
    }
    if (m[Vocabulary.operatorSettings_OP] == null) {
      this.operatorSettings = createFromRegistry(Vocabulary.OperatorSettings_CLASS, undefined) as OperatorSettingsBase;
    } else {
      this.operatorSettings = OperatorSettingsBase.createFromJson(m[Vocabulary.operatorSettings_OP]) as OperatorSettingsBase;
    }
  }

  static createFromJson(m: Record<string, any>): CubeQueryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CubeQuery_CLASS) {
      return createFromRegistry(kind, m) as CubeQueryBase;
    }
    throw new Error("bad kind: " + kind + " for class CubeQuery in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CubeQuery_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CubeQuery_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.colColumns_OP] = this.colColumns.map((x: any) => x.toJson());
    m[Vocabulary.rowColumns_OP] = this.rowColumns.map((x: any) => x.toJson());
    m[Vocabulary.axisQueries_OP] = this.axisQueries.map((x: any) => x.toJson());
    m[Vocabulary.filters_OP] = this.filters === null ? null : this.filters.toJson();
    m[Vocabulary.operatorSettings_OP] = this.operatorSettings === null ? null : this.operatorSettings.toJson();
    m[Vocabulary.qtHash_DP] = this.qtHash;
    m[Vocabulary.columnHash_DP] = this.columnHash;
    m[Vocabulary.rowHash_DP] = this.rowHash;
    return m;
  }

}

export class RLibraryBase extends DocumentBase {
  rDescription!: RDescriptionBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.rDescription = createFromRegistry(Vocabulary.RDescription_CLASS, undefined) as RDescriptionBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RLibrary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.rDescription_OP] == null) {
      this.rDescription = createFromRegistry(Vocabulary.RDescription_CLASS, undefined) as RDescriptionBase;
    } else {
      this.rDescription = RDescriptionBase.createFromJson(m[Vocabulary.rDescription_OP]) as RDescriptionBase;
    }
  }

  static createFromJson(m: Record<string, any>): RLibraryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RLibrary_CLASS) {
      return createFromRegistry(kind, m) as RLibraryBase;
    }
    if (kind === Vocabulary.RSourceLibrary_CLASS) {
      return createFromRegistry(kind, m) as RLibraryBase;
    }
    if (kind === Vocabulary.RenvInstalledLibrary_CLASS) {
      return createFromRegistry(kind, m) as RLibraryBase;
    }
    throw new Error("bad kind: " + kind + " for class RLibrary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RLibrary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RLibrary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.rDescription_OP] = this.rDescription === null ? null : this.rDescription.toJson();
    return m;
  }

}

export class FilterTopExprBase extends SciObjectBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FilterTopExpr_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): FilterTopExprBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FilterTopExpr_CLASS) {
      return createFromRegistry(kind, m) as FilterTopExprBase;
    }
    if (kind === Vocabulary.NamedFilter_CLASS) {
      return createFromRegistry(kind, m) as FilterTopExprBase;
    }
    if (kind === Vocabulary.FilterExpr2d_CLASS) {
      return createFromRegistry(kind, m) as FilterTopExprBase;
    }
    if (kind === Vocabulary.Filter_CLASS) {
      return createFromRegistry(kind, m) as FilterTopExprBase;
    }
    if (kind === Vocabulary.FilterExpr_CLASS) {
      return createFromRegistry(kind, m) as FilterTopExprBase;
    }
    throw new Error("bad kind: " + kind + " for class FilterTopExpr in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FilterTopExpr_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FilterTopExpr_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class FilterBase extends FilterTopExprBase {
  logical!: string;
  isNot!: boolean;
  filterExprs!: FilterTopExprBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.logical = '';
      this.isNot = true;
      this.filterExprs = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Filter_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.logical = m[Vocabulary.logical_DP];
    this.isNot = m[Vocabulary.not_DP];
    if (m[Vocabulary.filterExprs_OP] == null) {
      this.filterExprs = [];
    } else {
      this.filterExprs = [];
      for (const o of m[Vocabulary.filterExprs_OP]) {
        this.filterExprs.push(FilterTopExprBase.createFromJson(o) as FilterTopExprBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): FilterBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Filter_CLASS) {
      return createFromRegistry(kind, m) as FilterBase;
    }
    if (kind === Vocabulary.NamedFilter_CLASS) {
      return createFromRegistry(kind, m) as FilterBase;
    }
    throw new Error("bad kind: " + kind + " for class Filter in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Filter_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Filter_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.logical_DP] = this.logical;
    m[Vocabulary.not_DP] = this.isNot;
    m[Vocabulary.filterExprs_OP] = this.filterExprs.map((x: any) => x.toJson());
    return m;
  }

}

export class StepBase extends IdObjectBase {
  groupId!: string;
  name!: string;
  description!: string;
  inputs!: InputPortBase[];
  outputs!: OutputPortBase[];
  rectangle!: RectangleBase;
  state!: StepStateBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.groupId = '';
      this.name = '';
      this.description = '';
      this.inputs = [];
      this.outputs = [];
      this.rectangle = createFromRegistry(Vocabulary.Rectangle_CLASS, undefined) as RectangleBase;
      this.state = createFromRegistry(Vocabulary.StepState_CLASS, undefined) as StepStateBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Step_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.groupId = m[Vocabulary.groupId_DP];
    this.name = m[Vocabulary.name_DP];
    this.description = m[Vocabulary.description_DP];
    if (m[Vocabulary.inputs_OP] == null) {
      this.inputs = [];
    } else {
      this.inputs = [];
      for (const o of m[Vocabulary.inputs_OP]) {
        this.inputs.push(InputPortBase.createFromJson(o) as InputPortBase);
      }
    }
    if (m[Vocabulary.outputs_OP] == null) {
      this.outputs = [];
    } else {
      this.outputs = [];
      for (const o of m[Vocabulary.outputs_OP]) {
        this.outputs.push(OutputPortBase.createFromJson(o) as OutputPortBase);
      }
    }
    if (m[Vocabulary.rectangle_OP] == null) {
      this.rectangle = createFromRegistry(Vocabulary.Rectangle_CLASS, undefined) as RectangleBase;
    } else {
      this.rectangle = RectangleBase.createFromJson(m[Vocabulary.rectangle_OP]) as RectangleBase;
    }
    if (m[Vocabulary.state_OP] == null) {
      this.state = createFromRegistry(Vocabulary.StepState_CLASS, undefined) as StepStateBase;
    } else {
      this.state = StepStateBase.createFromJson(m[Vocabulary.state_OP]) as StepStateBase;
    }
  }

  static createFromJson(m: Record<string, any>): StepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Step_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.GroupStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.InStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.OutStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.TableStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.NamespaceStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.RelationStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.ExportStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.ModelStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    if (kind === Vocabulary.ViewStep_CLASS) {
      return createFromRegistry(kind, m) as StepBase;
    }
    throw new Error("bad kind: " + kind + " for class Step in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Step_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Step_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.groupId_DP] = this.groupId;
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.inputs_OP] = this.inputs.map((x: any) => x.toJson());
    m[Vocabulary.outputs_OP] = this.outputs.map((x: any) => x.toJson());
    m[Vocabulary.rectangle_OP] = this.rectangle === null ? null : this.rectangle.toJson();
    m[Vocabulary.state_OP] = this.state === null ? null : this.state.toJson();
    m[Vocabulary.description_DP] = this.description;
    return m;
  }

}

export class ModelStepBase extends StepBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ModelStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ModelStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ModelStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.GroupStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.InStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.OutStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.TableStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.NamespaceStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.RelationStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    if (kind === Vocabulary.ExportStep_CLASS) {
      return createFromRegistry(kind, m) as ModelStepBase;
    }
    throw new Error("bad kind: " + kind + " for class ModelStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ModelStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ModelStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class RelationStepBase extends ModelStepBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RelationStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): RelationStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RelationStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.GroupStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.InStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.OutStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.TableStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    if (kind === Vocabulary.NamespaceStep_CLASS) {
      return createFromRegistry(kind, m) as RelationStepBase;
    }
    throw new Error("bad kind: " + kind + " for class RelationStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RelationStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RelationStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class GroupStepBase extends RelationStepBase {
  appId!: string;
  appName!: string;
  version!: string;
  offset!: PointBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.appId = '';
      this.appName = '';
      this.version = '';
      this.offset = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GroupStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.appId = m[Vocabulary.appId_DP];
    this.appName = m[Vocabulary.appName_DP];
    this.version = m[Vocabulary.version_DP];
    if (m[Vocabulary.offset_OP] == null) {
      this.offset = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.offset = PointBase.createFromJson(m[Vocabulary.offset_OP]) as PointBase;
    }
  }

  static createFromJson(m: Record<string, any>): GroupStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GroupStep_CLASS) {
      return createFromRegistry(kind, m) as GroupStepBase;
    }
    throw new Error("bad kind: " + kind + " for class GroupStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GroupStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GroupStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.appId_DP] = this.appId;
    m[Vocabulary.appName_DP] = this.appName;
    m[Vocabulary.version_DP] = this.version;
    m[Vocabulary.offset_OP] = this.offset === null ? null : this.offset.toJson();
    return m;
  }

}

export class FeatureBase extends SciObjectBase {
  name!: string;
  coefficient!: number;
  exponent!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.coefficient = 0.0;
      this.exponent = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Feature_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.coefficient = m[Vocabulary.coefficient_DP];
    this.exponent = m[Vocabulary.exponent_DP];
  }

  static createFromJson(m: Record<string, any>): FeatureBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Feature_CLASS) {
      return createFromRegistry(kind, m) as FeatureBase;
    }
    throw new Error("bad kind: " + kind + " for class Feature in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Feature_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Feature_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.coefficient_DP] = this.coefficient;
    m[Vocabulary.exponent_DP] = this.exponent;
    return m;
  }

}

export class TaskEventBase extends EventBase {
  taskId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.taskId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaskEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.taskId = m[Vocabulary.taskId_DP];
  }

  static createFromJson(m: Record<string, any>): TaskEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaskEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskEventBase;
    }
    if (kind === Vocabulary.TaskLogEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskEventBase;
    }
    if (kind === Vocabulary.TaskProgressEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskEventBase;
    }
    if (kind === Vocabulary.TaskDataEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskEventBase;
    }
    if (kind === Vocabulary.TaskStateEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskEventBase;
    }
    throw new Error("bad kind: " + kind + " for class TaskEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaskEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaskEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.taskId_DP] = this.taskId;
    return m;
  }

}

export class TaskLogEventBase extends TaskEventBase {
  message!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.message = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaskLogEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.message = m[Vocabulary.message_DP];
  }

  static createFromJson(m: Record<string, any>): TaskLogEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaskLogEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskLogEventBase;
    }
    throw new Error("bad kind: " + kind + " for class TaskLogEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaskLogEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaskLogEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.message_DP] = this.message;
    return m;
  }

}

export class UserSessionBase extends SciObjectBase {
  serverVersion!: VersionBase;
  user!: UserBase;
  token!: TokenBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.serverVersion = createFromRegistry(Vocabulary.Version_CLASS, undefined) as VersionBase;
      this.user = createFromRegistry(Vocabulary.User_CLASS, undefined) as UserBase;
      this.token = createFromRegistry(Vocabulary.Token_CLASS, undefined) as TokenBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.UserSession_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.serverVersion_OP] == null) {
      this.serverVersion = createFromRegistry(Vocabulary.Version_CLASS, undefined) as VersionBase;
    } else {
      this.serverVersion = VersionBase.createFromJson(m[Vocabulary.serverVersion_OP]) as VersionBase;
    }
    if (m[Vocabulary.user_OP] == null) {
      this.user = createFromRegistry(Vocabulary.User_CLASS, undefined) as UserBase;
    } else {
      this.user = UserBase.createFromJson(m[Vocabulary.user_OP]) as UserBase;
    }
    if (m[Vocabulary.token_OP] == null) {
      this.token = createFromRegistry(Vocabulary.Token_CLASS, undefined) as TokenBase;
    } else {
      this.token = TokenBase.createFromJson(m[Vocabulary.token_OP]) as TokenBase;
    }
  }

  static createFromJson(m: Record<string, any>): UserSessionBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.UserSession_CLASS) {
      return createFromRegistry(kind, m) as UserSessionBase;
    }
    throw new Error("bad kind: " + kind + " for class UserSession in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.UserSession_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.UserSession_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.serverVersion_OP] = this.serverVersion === null ? null : this.serverVersion.toJson();
    m[Vocabulary.user_OP] = this.user === null ? null : this.user.toJson();
    m[Vocabulary.token_OP] = this.token === null ? null : this.token.toJson();
    return m;
  }

}

export class TableBase extends SciObjectBase {
  nRows!: number;
  properties!: TablePropertiesBase;
  columns!: ColumnBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.nRows = 0;
      this.properties = createFromRegistry(Vocabulary.TableProperties_CLASS, undefined) as TablePropertiesBase;
      this.columns = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Table_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.nRows = m[Vocabulary.nRows_DP];
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = createFromRegistry(Vocabulary.TableProperties_CLASS, undefined) as TablePropertiesBase;
    } else {
      this.properties = TablePropertiesBase.createFromJson(m[Vocabulary.properties_OP]) as TablePropertiesBase;
    }
    if (m[Vocabulary.columns_OP] == null) {
      this.columns = [];
    } else {
      this.columns = [];
      for (const o of m[Vocabulary.columns_OP]) {
        this.columns.push(ColumnBase.createFromJson(o) as ColumnBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): TableBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Table_CLASS) {
      return createFromRegistry(kind, m) as TableBase;
    }
    throw new Error("bad kind: " + kind + " for class Table in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Table_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Table_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.nRows_DP] = this.nRows;
    m[Vocabulary.properties_OP] = this.properties === null ? null : this.properties.toJson();
    m[Vocabulary.columns_OP] = this.columns.map((x: any) => x.toJson());
    return m;
  }

}

export class OperatorBase extends DocumentBase {
  capabilities!: string[];
  communicationProtocol!: string;
  properties!: PropertyBase[];
  operatorSpec!: OperatorSpecBase;
  memoryModel!: OperatorEstimateModelBase;
  runtimeModel!: OperatorEstimateModelBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.capabilities = [];
      this.communicationProtocol = '';
      this.properties = [];
      this.operatorSpec = createFromRegistry(Vocabulary.OperatorSpec_CLASS, undefined) as OperatorSpecBase;
      this.memoryModel = createFromRegistry(Vocabulary.OperatorEstimateModel_CLASS, undefined) as OperatorEstimateModelBase;
      this.runtimeModel = createFromRegistry(Vocabulary.OperatorEstimateModel_CLASS, undefined) as OperatorEstimateModelBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Operator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.capabilities_DP] == null) {
      this.capabilities = [];
    } else {
      this.capabilities = m[Vocabulary.capabilities_DP];
    }
    this.communicationProtocol = m[Vocabulary.communicationProtocol_DP];
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = [];
    } else {
      this.properties = [];
      for (const o of m[Vocabulary.properties_OP]) {
        this.properties.push(PropertyBase.createFromJson(o) as PropertyBase);
      }
    }
    if (m[Vocabulary.operatorSpec_OP] == null) {
      this.operatorSpec = createFromRegistry(Vocabulary.OperatorSpec_CLASS, undefined) as OperatorSpecBase;
    } else {
      this.operatorSpec = OperatorSpecBase.createFromJson(m[Vocabulary.operatorSpec_OP]) as OperatorSpecBase;
    }
    if (m[Vocabulary.memoryModel_OP] == null) {
      this.memoryModel = createFromRegistry(Vocabulary.OperatorEstimateModel_CLASS, undefined) as OperatorEstimateModelBase;
    } else {
      this.memoryModel = OperatorEstimateModelBase.createFromJson(m[Vocabulary.memoryModel_OP]) as OperatorEstimateModelBase;
    }
    if (m[Vocabulary.runtimeModel_OP] == null) {
      this.runtimeModel = createFromRegistry(Vocabulary.OperatorEstimateModel_CLASS, undefined) as OperatorEstimateModelBase;
    } else {
      this.runtimeModel = OperatorEstimateModelBase.createFromJson(m[Vocabulary.runtimeModel_OP]) as OperatorEstimateModelBase;
    }
  }

  static createFromJson(m: Record<string, any>): OperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Operator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    if (kind === Vocabulary.GitOperator_CLASS) {
      return createFromRegistry(kind, m) as OperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class Operator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Operator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Operator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.properties_OP] = this.properties.map((x: any) => x.toJson());
    m[Vocabulary.operatorSpec_OP] = this.operatorSpec === null ? null : this.operatorSpec.toJson();
    m[Vocabulary.capabilities_DP] = this.capabilities;
    m[Vocabulary.memoryModel_OP] = this.memoryModel === null ? null : this.memoryModel.toJson();
    m[Vocabulary.runtimeModel_OP] = this.runtimeModel === null ? null : this.runtimeModel.toJson();
    m[Vocabulary.communicationProtocol_DP] = this.communicationProtocol;
    return m;
  }

}

export class GitOperatorBase extends OperatorBase {
  path!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.path = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GitOperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.path = m[Vocabulary.path_DP];
  }

  static createFromJson(m: Record<string, any>): GitOperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GitOperator_CLASS) {
      return createFromRegistry(kind, m) as GitOperatorBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as GitOperatorBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as GitOperatorBase;
    }
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as GitOperatorBase;
    }
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as GitOperatorBase;
    }
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as GitOperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class GitOperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GitOperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GitOperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.path_DP] = this.path;
    return m;
  }

}

export class DockerOperatorBase extends GitOperatorBase {
  container!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.container = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DockerOperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.container = m[Vocabulary.container_DP];
  }

  static createFromJson(m: Record<string, any>): DockerOperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DockerOperator_CLASS) {
      return createFromRegistry(kind, m) as DockerOperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class DockerOperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DockerOperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DockerOperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.container_DP] = this.container;
    return m;
  }

}

export class AclBase extends SciObjectBase {
  owner!: string;
  aces!: AceBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.owner = '';
      this.aces = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Acl_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.owner = m[Vocabulary.owner_DP];
    if (m[Vocabulary.aces_OP] == null) {
      this.aces = [];
    } else {
      this.aces = [];
      for (const o of m[Vocabulary.aces_OP]) {
        this.aces.push(AceBase.createFromJson(o) as AceBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): AclBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Acl_CLASS) {
      return createFromRegistry(kind, m) as AclBase;
    }
    throw new Error("bad kind: " + kind + " for class Acl in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Acl_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Acl_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.owner_DP] = this.owner;
    m[Vocabulary.aces_OP] = this.aces.map((x: any) => x.toJson());
    return m;
  }

}

export class CubeAxisQueryBase extends BaseObject {
  pointSize!: number;
  chartType!: string;
  yAxis!: FactorBase;
  yAxisSettings!: AxisSettingsBase;
  xAxis!: FactorBase;
  xAxisSettings!: AxisSettingsBase;
  errors!: FactorBase[];
  labels!: FactorBase[];
  colors!: FactorBase[];
  preprocessors!: PreProcessorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.pointSize = 0;
      this.chartType = '';
      this.yAxis = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
      this.yAxisSettings = createFromRegistry(Vocabulary.AxisSettings_CLASS, undefined) as AxisSettingsBase;
      this.xAxis = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
      this.xAxisSettings = createFromRegistry(Vocabulary.AxisSettings_CLASS, undefined) as AxisSettingsBase;
      this.errors = [];
      this.labels = [];
      this.colors = [];
      this.preprocessors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CubeAxisQuery_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.pointSize = m[Vocabulary.pointSize_DP];
    this.chartType = m[Vocabulary.chartType_DP];
    if (m[Vocabulary.yAxis_OP] == null) {
      this.yAxis = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
    } else {
      this.yAxis = FactorBase.createFromJson(m[Vocabulary.yAxis_OP]) as FactorBase;
    }
    if (m[Vocabulary.yAxisSettings_OP] == null) {
      this.yAxisSettings = createFromRegistry(Vocabulary.AxisSettings_CLASS, undefined) as AxisSettingsBase;
    } else {
      this.yAxisSettings = AxisSettingsBase.createFromJson(m[Vocabulary.yAxisSettings_OP]) as AxisSettingsBase;
    }
    if (m[Vocabulary.xAxis_OP] == null) {
      this.xAxis = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
    } else {
      this.xAxis = FactorBase.createFromJson(m[Vocabulary.xAxis_OP]) as FactorBase;
    }
    if (m[Vocabulary.xAxisSettings_OP] == null) {
      this.xAxisSettings = createFromRegistry(Vocabulary.AxisSettings_CLASS, undefined) as AxisSettingsBase;
    } else {
      this.xAxisSettings = AxisSettingsBase.createFromJson(m[Vocabulary.xAxisSettings_OP]) as AxisSettingsBase;
    }
    if (m[Vocabulary.errors_OP] == null) {
      this.errors = [];
    } else {
      this.errors = [];
      for (const o of m[Vocabulary.errors_OP]) {
        this.errors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.labels_OP] == null) {
      this.labels = [];
    } else {
      this.labels = [];
      for (const o of m[Vocabulary.labels_OP]) {
        this.labels.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.colors_OP] == null) {
      this.colors = [];
    } else {
      this.colors = [];
      for (const o of m[Vocabulary.colors_OP]) {
        this.colors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.preprocessors_OP] == null) {
      this.preprocessors = [];
    } else {
      this.preprocessors = [];
      for (const o of m[Vocabulary.preprocessors_OP]) {
        this.preprocessors.push(PreProcessorBase.createFromJson(o) as PreProcessorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): CubeAxisQueryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CubeAxisQuery_CLASS) {
      return createFromRegistry(kind, m) as CubeAxisQueryBase;
    }
    throw new Error("bad kind: " + kind + " for class CubeAxisQuery in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CubeAxisQuery_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CubeAxisQuery_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.pointSize_DP] = this.pointSize;
    m[Vocabulary.chartType_DP] = this.chartType;
    m[Vocabulary.yAxis_OP] = this.yAxis === null ? null : this.yAxis.toJson();
    m[Vocabulary.yAxisSettings_OP] = this.yAxisSettings === null ? null : this.yAxisSettings.toJson();
    m[Vocabulary.xAxis_OP] = this.xAxis === null ? null : this.xAxis.toJson();
    m[Vocabulary.xAxisSettings_OP] = this.xAxisSettings === null ? null : this.xAxisSettings.toJson();
    m[Vocabulary.errors_OP] = this.errors.map((x: any) => x.toJson());
    m[Vocabulary.labels_OP] = this.labels.map((x: any) => x.toJson());
    m[Vocabulary.colors_OP] = this.colors.map((x: any) => x.toJson());
    m[Vocabulary.preprocessors_OP] = this.preprocessors.map((x: any) => x.toJson());
    return m;
  }

}

export class GateNodeBase extends SciObjectBase {
  nodeId!: string;
  name!: string;
  crosstab!: CrosstabBase;
  children!: GateNodeBase[];
  statistics!: StatisticNodeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.nodeId = '';
      this.name = '';
      this.crosstab = createFromRegistry(Vocabulary.Crosstab_CLASS, undefined) as CrosstabBase;
      this.children = [];
      this.statistics = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GateNode_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.nodeId = m[Vocabulary.nodeId_DP];
    this.name = m[Vocabulary.name_DP];
    if (m[Vocabulary.crosstab_OP] == null) {
      this.crosstab = createFromRegistry(Vocabulary.Crosstab_CLASS, undefined) as CrosstabBase;
    } else {
      this.crosstab = CrosstabBase.createFromJson(m[Vocabulary.crosstab_OP]) as CrosstabBase;
    }
    if (m[Vocabulary.children_OP] == null) {
      this.children = [];
    } else {
      this.children = [];
      for (const o of m[Vocabulary.children_OP]) {
        this.children.push(GateNodeBase.createFromJson(o) as GateNodeBase);
      }
    }
    if (m[Vocabulary.statistics_OP] == null) {
      this.statistics = [];
    } else {
      this.statistics = [];
      for (const o of m[Vocabulary.statistics_OP]) {
        this.statistics.push(StatisticNodeBase.createFromJson(o) as StatisticNodeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): GateNodeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GateNode_CLASS) {
      return createFromRegistry(kind, m) as GateNodeBase;
    }
    throw new Error("bad kind: " + kind + " for class GateNode in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GateNode_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GateNode_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.nodeId_DP] = this.nodeId;
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.crosstab_OP] = this.crosstab === null ? null : this.crosstab.toJson();
    m[Vocabulary.children_OP] = this.children.map((x: any) => x.toJson());
    m[Vocabulary.statistics_OP] = this.statistics.map((x: any) => x.toJson());
    return m;
  }

}

export class TaskSummaryBase extends SciObjectBase {
  n!: number;
  duration!: number;
  size!: number;
  storageSize!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.n = 0;
      this.duration = 0.0;
      this.size = 0;
      this.storageSize = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaskSummary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.n = m[Vocabulary.n_DP];
    this.duration = m[Vocabulary.duration_DP];
    this.size = m[Vocabulary.size_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
  }

  static createFromJson(m: Record<string, any>): TaskSummaryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaskSummary_CLASS) {
      return createFromRegistry(kind, m) as TaskSummaryBase;
    }
    throw new Error("bad kind: " + kind + " for class TaskSummary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaskSummary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaskSummary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.n_DP] = this.n;
    m[Vocabulary.duration_DP] = this.duration;
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.storageSize_DP] = this.storageSize;
    return m;
  }

}

export class PaletteBase extends SciObjectBase {
  backcolor!: number;
  properties!: PropertyValueBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.backcolor = 0;
      this.properties = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Palette_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.backcolor = m[Vocabulary.backcolor_DP];
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = [];
    } else {
      this.properties = [];
      for (const o of m[Vocabulary.properties_OP]) {
        this.properties.push(PropertyValueBase.createFromJson(o) as PropertyValueBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): PaletteBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Palette_CLASS) {
      return createFromRegistry(kind, m) as PaletteBase;
    }
    if (kind === Vocabulary.JetPalette_CLASS) {
      return createFromRegistry(kind, m) as PaletteBase;
    }
    if (kind === Vocabulary.RampPalette_CLASS) {
      return createFromRegistry(kind, m) as PaletteBase;
    }
    if (kind === Vocabulary.CategoryPalette_CLASS) {
      return createFromRegistry(kind, m) as PaletteBase;
    }
    throw new Error("bad kind: " + kind + " for class Palette in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Palette_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Palette_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.backcolor_DP] = this.backcolor;
    m[Vocabulary.properties_OP] = this.properties.map((x: any) => x.toJson());
    return m;
  }

}

export class RampPaletteBase extends PaletteBase {
  isUserDefined!: boolean;
  doubleColorElements!: DoubleColorElementBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.isUserDefined = true;
      this.doubleColorElements = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RampPalette_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.isUserDefined = m[Vocabulary.isUserDefined_DP];
    if (m[Vocabulary.doubleColorElements_OP] == null) {
      this.doubleColorElements = [];
    } else {
      this.doubleColorElements = [];
      for (const o of m[Vocabulary.doubleColorElements_OP]) {
        this.doubleColorElements.push(DoubleColorElementBase.createFromJson(o) as DoubleColorElementBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): RampPaletteBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RampPalette_CLASS) {
      return createFromRegistry(kind, m) as RampPaletteBase;
    }
    if (kind === Vocabulary.JetPalette_CLASS) {
      return createFromRegistry(kind, m) as RampPaletteBase;
    }
    throw new Error("bad kind: " + kind + " for class RampPalette in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RampPalette_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RampPalette_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.isUserDefined_DP] = this.isUserDefined;
    m[Vocabulary.doubleColorElements_OP] = this.doubleColorElements.map((x: any) => x.toJson());
    return m;
  }

}

export class DistinctRelationBase extends RelationBase {
  group!: string[];
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.group = [];
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DistinctRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.group_DP] == null) {
      this.group = [];
    } else {
      this.group = m[Vocabulary.group_DP];
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): DistinctRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DistinctRelation_CLASS) {
      return createFromRegistry(kind, m) as DistinctRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class DistinctRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DistinctRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DistinctRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.group_DP] = this.group;
    return m;
  }

}

export class RunningDependentStateBase extends StateBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RunningDependentState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): RunningDependentStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RunningDependentState_CLASS) {
      return createFromRegistry(kind, m) as RunningDependentStateBase;
    }
    throw new Error("bad kind: " + kind + " for class RunningDependentState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RunningDependentState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RunningDependentState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class TaskBase extends PersistentObjectBase {
  duration!: number;
  owner!: string;
  taskHash!: string;
  channelId!: string;
  size!: number;
  storageSize!: number;
  stdOutFileId!: string;
  stdErrFileId!: string;
  environment!: PairBase[];
  state!: StateBase;
  createdDate!: DateBase;
  lastModifiedDate!: DateBase;
  runDate!: DateBase;
  completedDate!: DateBase;
  aclContext!: AclContextBase;
  meta!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.duration = 0.0;
      this.owner = '';
      this.taskHash = '';
      this.channelId = '';
      this.size = 0;
      this.storageSize = 0.0;
      this.stdOutFileId = '';
      this.stdErrFileId = '';
      this.environment = [];
      this.state = createFromRegistry(Vocabulary.State_CLASS, undefined) as StateBase;
      this.createdDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.lastModifiedDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.runDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.completedDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.aclContext = createFromRegistry(Vocabulary.AclContext_CLASS, undefined) as AclContextBase;
      this.meta = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Task_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.duration = m[Vocabulary.duration_DP];
    this.owner = m[Vocabulary.owner_DP];
    this.taskHash = m[Vocabulary.taskHash_DP];
    this.channelId = m[Vocabulary.channelId_DP];
    this.size = m[Vocabulary.size_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
    this.stdOutFileId = m[Vocabulary.stdOutFileId_DP];
    this.stdErrFileId = m[Vocabulary.stdErrFileId_DP];
    if (m[Vocabulary.environment_OP] == null) {
      this.environment = [];
    } else {
      this.environment = [];
      for (const o of m[Vocabulary.environment_OP]) {
        this.environment.push(PairBase.createFromJson(o) as PairBase);
      }
    }
    if (m[Vocabulary.state_OP] == null) {
      this.state = createFromRegistry(Vocabulary.State_CLASS, undefined) as StateBase;
    } else {
      this.state = StateBase.createFromJson(m[Vocabulary.state_OP]) as StateBase;
    }
    if (m[Vocabulary.createdDate_OP] == null) {
      this.createdDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.createdDate = DateBase.createFromJson(m[Vocabulary.createdDate_OP]) as DateBase;
    }
    if (m[Vocabulary.lastModifiedDate_OP] == null) {
      this.lastModifiedDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.lastModifiedDate = DateBase.createFromJson(m[Vocabulary.lastModifiedDate_OP]) as DateBase;
    }
    if (m[Vocabulary.runDate_OP] == null) {
      this.runDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.runDate = DateBase.createFromJson(m[Vocabulary.runDate_OP]) as DateBase;
    }
    if (m[Vocabulary.completedDate_OP] == null) {
      this.completedDate = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.completedDate = DateBase.createFromJson(m[Vocabulary.completedDate_OP]) as DateBase;
    }
    if (m[Vocabulary.aclContext_OP] == null) {
      this.aclContext = createFromRegistry(Vocabulary.AclContext_CLASS, undefined) as AclContextBase;
    } else {
      this.aclContext = AclContextBase.createFromJson(m[Vocabulary.aclContext_OP]) as AclContextBase;
    }
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): TaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Task_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ExportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.CSVTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.CubeQueryTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ImportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.TestOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ImportGitDatasetTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.RunWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.RunWebAppTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ExportTableTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.ProjectTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.GlTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.LibraryTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.CreateGitOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    if (kind === Vocabulary.GitProjectTask_CLASS) {
      return createFromRegistry(kind, m) as TaskBase;
    }
    throw new Error("bad kind: " + kind + " for class Task in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Task_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Task_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.environment_OP] = this.environment.map((x: any) => x.toJson());
    m[Vocabulary.state_OP] = this.state === null ? null : this.state.toJson();
    m[Vocabulary.createdDate_OP] = this.createdDate === null ? null : this.createdDate.toJson();
    m[Vocabulary.lastModifiedDate_OP] = this.lastModifiedDate === null ? null : this.lastModifiedDate.toJson();
    m[Vocabulary.runDate_OP] = this.runDate === null ? null : this.runDate.toJson();
    m[Vocabulary.completedDate_OP] = this.completedDate === null ? null : this.completedDate.toJson();
    m[Vocabulary.duration_DP] = this.duration;
    m[Vocabulary.aclContext_OP] = this.aclContext === null ? null : this.aclContext.toJson();
    m[Vocabulary.owner_DP] = this.owner;
    m[Vocabulary.taskHash_DP] = this.taskHash;
    m[Vocabulary.channelId_DP] = this.channelId;
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    m[Vocabulary.storageSize_DP] = this.storageSize;
    m[Vocabulary.stdOutFileId_DP] = this.stdOutFileId;
    m[Vocabulary.stdErrFileId_DP] = this.stdErrFileId;
    return m;
  }

}

export class ProjectTaskBase extends TaskBase {
  projectId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.projectId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ProjectTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.projectId = m[Vocabulary.projectId_DP];
  }

  static createFromJson(m: Record<string, any>): ProjectTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ProjectTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.ExportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.CSVTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.CubeQueryTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.ImportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.TestOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.ImportGitDatasetTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.RunWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.RunWebAppTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    if (kind === Vocabulary.ExportTableTask_CLASS) {
      return createFromRegistry(kind, m) as ProjectTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ProjectTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ProjectTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ProjectTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.projectId_DP] = this.projectId;
    return m;
  }

}

export class ExportWorkflowTaskBase extends ProjectTaskBase {
  workflowId!: string;
  fileId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.workflowId = '';
      this.fileId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ExportWorkflowTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.workflowId = m[Vocabulary.workflowId_DP];
    this.fileId = m[Vocabulary.fileId_DP];
  }

  static createFromJson(m: Record<string, any>): ExportWorkflowTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ExportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ExportWorkflowTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ExportWorkflowTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ExportWorkflowTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ExportWorkflowTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.workflowId_DP] = this.workflowId;
    m[Vocabulary.fileId_DP] = this.fileId;
    return m;
  }

}

export class StartProcessBase extends IdObjectBase {
  executable!: string;
  arguments!: string[];
  timeout!: number;
  pid!: number;
  script!: string;
  ulimits!: UlimitsBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.executable = '';
      this.arguments = [];
      this.timeout = 0;
      this.pid = 0;
      this.script = '';
      this.ulimits = createFromRegistry(Vocabulary.Ulimits_CLASS, undefined) as UlimitsBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StartProcess_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.executable = m[Vocabulary.executable_DP];
    if (m[Vocabulary.arguments_DP] == null) {
      this.arguments = [];
    } else {
      this.arguments = m[Vocabulary.arguments_DP];
    }
    this.timeout = m[Vocabulary.timeout_DP];
    this.pid = m[Vocabulary.pid_DP];
    this.script = m[Vocabulary.script_DP];
    if (m[Vocabulary.ulimits_OP] == null) {
      this.ulimits = createFromRegistry(Vocabulary.Ulimits_CLASS, undefined) as UlimitsBase;
    } else {
      this.ulimits = UlimitsBase.createFromJson(m[Vocabulary.ulimits_OP]) as UlimitsBase;
    }
  }

  static createFromJson(m: Record<string, any>): StartProcessBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StartProcess_CLASS) {
      return createFromRegistry(kind, m) as StartProcessBase;
    }
    throw new Error("bad kind: " + kind + " for class StartProcess in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StartProcess_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StartProcess_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.executable_DP] = this.executable;
    m[Vocabulary.arguments_DP] = this.arguments;
    m[Vocabulary.ulimits_OP] = this.ulimits === null ? null : this.ulimits.toJson();
    m[Vocabulary.timeout_DP] = this.timeout;
    m[Vocabulary.pid_DP] = this.pid;
    m[Vocabulary.script_DP] = this.script;
    return m;
  }

}

export class TokenBase extends SciObjectBase {
  userId!: string;
  token!: string;
  domain!: string;
  expiry!: DateBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.userId = '';
      this.token = '';
      this.domain = '';
      this.expiry = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Token_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.userId = m[Vocabulary.userId_DP];
    this.token = m[Vocabulary.token_DP];
    this.domain = m[Vocabulary.domain_DP];
    if (m[Vocabulary.expiry_OP] == null) {
      this.expiry = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.expiry = DateBase.createFromJson(m[Vocabulary.expiry_OP]) as DateBase;
    }
  }

  static createFromJson(m: Record<string, any>): TokenBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Token_CLASS) {
      return createFromRegistry(kind, m) as TokenBase;
    }
    throw new Error("bad kind: " + kind + " for class Token in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Token_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Token_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.userId_DP] = this.userId;
    m[Vocabulary.expiry_OP] = this.expiry === null ? null : this.expiry.toJson();
    m[Vocabulary.token_DP] = this.token;
    m[Vocabulary.domain_DP] = this.domain;
    return m;
  }

}

export class ZipEntryBase extends SciObjectBase {
  name!: string;
  size!: number;
  compressedSize!: number;
  isDirectory!: boolean;
  lastModified!: number;
  crc32!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.size = 0;
      this.compressedSize = 0;
      this.isDirectory = true;
      this.lastModified = 0;
      this.crc32 = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ZipEntry_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.size = m[Vocabulary.size_DP];
    this.compressedSize = m[Vocabulary.compressedSize_DP];
    this.isDirectory = m[Vocabulary.isDirectory_DP];
    this.lastModified = m[Vocabulary.lastModified_DP];
    this.crc32 = m[Vocabulary.crc32_DP];
  }

  static createFromJson(m: Record<string, any>): ZipEntryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ZipEntry_CLASS) {
      return createFromRegistry(kind, m) as ZipEntryBase;
    }
    throw new Error("bad kind: " + kind + " for class ZipEntry in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ZipEntry_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ZipEntry_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.compressedSize_DP] = this.compressedSize;
    m[Vocabulary.isDirectory_DP] = this.isDirectory;
    m[Vocabulary.lastModified_DP] = this.lastModified;
    m[Vocabulary.crc32_DP] = this.crc32;
    return m;
  }

}

export class ActivityCountBase extends BaseObject {
  objectId!: string;
  count!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.objectId = '';
      this.count = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ActivityCount_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.objectId = m[Vocabulary.objectId_DP];
    this.count = m[Vocabulary.count_DP];
  }

  static createFromJson(m: Record<string, any>): ActivityCountBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ActivityCount_CLASS) {
      return createFromRegistry(kind, m) as ActivityCountBase;
    }
    throw new Error("bad kind: " + kind + " for class ActivityCount in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ActivityCount_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ActivityCount_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.objectId_DP] = this.objectId;
    m[Vocabulary.count_DP] = this.count;
    return m;
  }

}

export class JoinOperatorBase extends SciObjectBase {
  joinType!: string;
  leftPair!: ColumnPairBase;
  rightRelation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.joinType = '';
      this.leftPair = createFromRegistry(Vocabulary.ColumnPair_CLASS, undefined) as ColumnPairBase;
      this.rightRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.JoinOperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.joinType = m[Vocabulary.joinType_DP];
    if (m[Vocabulary.leftPair_OP] == null) {
      this.leftPair = createFromRegistry(Vocabulary.ColumnPair_CLASS, undefined) as ColumnPairBase;
    } else {
      this.leftPair = ColumnPairBase.createFromJson(m[Vocabulary.leftPair_OP]) as ColumnPairBase;
    }
    if (m[Vocabulary.rightRelation_OP] == null) {
      this.rightRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.rightRelation = RelationBase.createFromJson(m[Vocabulary.rightRelation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): JoinOperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.JoinOperator_CLASS) {
      return createFromRegistry(kind, m) as JoinOperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class JoinOperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.JoinOperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.JoinOperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.joinType_DP] = this.joinType;
    m[Vocabulary.leftPair_OP] = this.leftPair === null ? null : this.leftPair.toJson();
    m[Vocabulary.rightRelation_OP] = this.rightRelation === null ? null : this.rightRelation.toJson();
    return m;
  }

}

export class OperatorModelBase extends SciObjectBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): OperatorModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorModel_CLASS) {
      return createFromRegistry(kind, m) as OperatorModelBase;
    }
    if (kind === Vocabulary.GateOperatorModel_CLASS) {
      return createFromRegistry(kind, m) as OperatorModelBase;
    }
    if (kind === Vocabulary.AnnotationOperatorModel_CLASS) {
      return createFromRegistry(kind, m) as OperatorModelBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class FileMetadataBase extends SciObjectBase {
  contentType!: string;
  cacheControl!: string;
  contentEncoding!: string;
  contentLanguage!: string;
  md5Hash!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.contentType = '';
      this.cacheControl = '';
      this.contentEncoding = '';
      this.contentLanguage = '';
      this.md5Hash = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FileMetadata_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.contentType = m[Vocabulary.contentType_DP];
    this.cacheControl = m[Vocabulary.cacheControl_DP];
    this.contentEncoding = m[Vocabulary.contentEncoding_DP];
    this.contentLanguage = m[Vocabulary.contentLanguage_DP];
    this.md5Hash = m[Vocabulary.md5Hash_DP];
  }

  static createFromJson(m: Record<string, any>): FileMetadataBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FileMetadata_CLASS) {
      return createFromRegistry(kind, m) as FileMetadataBase;
    }
    if (kind === Vocabulary.CSVFileMetadata_CLASS) {
      return createFromRegistry(kind, m) as FileMetadataBase;
    }
    throw new Error("bad kind: " + kind + " for class FileMetadata in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FileMetadata_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FileMetadata_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.contentType_DP] = this.contentType;
    m[Vocabulary.cacheControl_DP] = this.cacheControl;
    m[Vocabulary.contentEncoding_DP] = this.contentEncoding;
    m[Vocabulary.contentLanguage_DP] = this.contentLanguage;
    m[Vocabulary.md5Hash_DP] = this.md5Hash;
    return m;
  }

}

export class CSVFileMetadataBase extends FileMetadataBase {
  separator!: string;
  quote!: string;
  headers!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.separator = '';
      this.quote = '';
      this.headers = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CSVFileMetadata_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.separator = m[Vocabulary.separator_DP];
    this.quote = m[Vocabulary.quote_DP];
    this.headers = m[Vocabulary.headers_DP];
  }

  static createFromJson(m: Record<string, any>): CSVFileMetadataBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CSVFileMetadata_CLASS) {
      return createFromRegistry(kind, m) as CSVFileMetadataBase;
    }
    throw new Error("bad kind: " + kind + " for class CSVFileMetadata in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CSVFileMetadata_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CSVFileMetadata_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.separator_DP] = this.separator;
    m[Vocabulary.quote_DP] = this.quote;
    m[Vocabulary.headers_DP] = this.headers;
    return m;
  }

}

export class SelectPairwiseRelationBase extends RelationBase {
  pairwiseColGroup!: string[];
  pairwiseRowGroup!: string[];
  pairAttributes!: string[];
  nAxis!: number;
  columnRelation!: RelationBase;
  rowRelation!: RelationBase;
  qtRelation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.pairwiseColGroup = [];
      this.pairwiseRowGroup = [];
      this.pairAttributes = [];
      this.nAxis = 0;
      this.columnRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
      this.rowRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
      this.qtRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.SelectPairwiseRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.pairwiseColGroup_DP] == null) {
      this.pairwiseColGroup = [];
    } else {
      this.pairwiseColGroup = m[Vocabulary.pairwiseColGroup_DP];
    }
    if (m[Vocabulary.pairwiseRowGroup_DP] == null) {
      this.pairwiseRowGroup = [];
    } else {
      this.pairwiseRowGroup = m[Vocabulary.pairwiseRowGroup_DP];
    }
    if (m[Vocabulary.pairAttributes_DP] == null) {
      this.pairAttributes = [];
    } else {
      this.pairAttributes = m[Vocabulary.pairAttributes_DP];
    }
    this.nAxis = m[Vocabulary.nAxis_DP];
    if (m[Vocabulary.columnRelation_OP] == null) {
      this.columnRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.columnRelation = RelationBase.createFromJson(m[Vocabulary.columnRelation_OP]) as RelationBase;
    }
    if (m[Vocabulary.rowRelation_OP] == null) {
      this.rowRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.rowRelation = RelationBase.createFromJson(m[Vocabulary.rowRelation_OP]) as RelationBase;
    }
    if (m[Vocabulary.qtRelation_OP] == null) {
      this.qtRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.qtRelation = RelationBase.createFromJson(m[Vocabulary.qtRelation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): SelectPairwiseRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.SelectPairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as SelectPairwiseRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class SelectPairwiseRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.SelectPairwiseRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.SelectPairwiseRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.columnRelation_OP] = this.columnRelation === null ? null : this.columnRelation.toJson();
    m[Vocabulary.rowRelation_OP] = this.rowRelation === null ? null : this.rowRelation.toJson();
    m[Vocabulary.qtRelation_OP] = this.qtRelation === null ? null : this.qtRelation.toJson();
    m[Vocabulary.pairwiseColGroup_DP] = this.pairwiseColGroup;
    m[Vocabulary.pairwiseRowGroup_DP] = this.pairwiseRowGroup;
    m[Vocabulary.pairAttributes_DP] = this.pairAttributes;
    m[Vocabulary.nAxis_DP] = this.nAxis;
    return m;
  }

}

export class StepModelBase extends SciObjectBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StepModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): StepModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StepModel_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    if (kind === Vocabulary.TableStepModel_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    if (kind === Vocabulary.Crosstab_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    if (kind === Vocabulary.JoinStepModel_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    if (kind === Vocabulary.WizardStepModel_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    if (kind === Vocabulary.MeltStepModel_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    if (kind === Vocabulary.ExportModel_CLASS) {
      return createFromRegistry(kind, m) as StepModelBase;
    }
    throw new Error("bad kind: " + kind + " for class StepModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StepModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StepModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class TableStepModelBase extends StepModelBase {
  filterSelector!: string;
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.filterSelector = '';
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableStepModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.filterSelector = m[Vocabulary.filterSelector_DP];
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): TableStepModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableStepModel_CLASS) {
      return createFromRegistry(kind, m) as TableStepModelBase;
    }
    throw new Error("bad kind: " + kind + " for class TableStepModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableStepModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableStepModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.filterSelector_DP] = this.filterSelector;
    return m;
  }

}

export class NamespaceStepBase extends RelationStepBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.NamespaceStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): NamespaceStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.NamespaceStep_CLASS) {
      return createFromRegistry(kind, m) as NamespaceStepBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as NamespaceStepBase;
    }
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as NamespaceStepBase;
    }
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as NamespaceStepBase;
    }
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as NamespaceStepBase;
    }
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as NamespaceStepBase;
    }
    throw new Error("bad kind: " + kind + " for class NamespaceStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.NamespaceStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.NamespaceStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class MeltStepBase extends NamespaceStepBase {
  model!: MeltStepModelBase;
  meltedAttributes!: AttributeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.model = createFromRegistry(Vocabulary.MeltStepModel_CLASS, undefined) as MeltStepModelBase;
      this.meltedAttributes = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.MeltStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.model_OP] == null) {
      this.model = createFromRegistry(Vocabulary.MeltStepModel_CLASS, undefined) as MeltStepModelBase;
    } else {
      this.model = MeltStepModelBase.createFromJson(m[Vocabulary.model_OP]) as MeltStepModelBase;
    }
    if (m[Vocabulary.meltedAttributes_OP] == null) {
      this.meltedAttributes = [];
    } else {
      this.meltedAttributes = [];
      for (const o of m[Vocabulary.meltedAttributes_OP]) {
        this.meltedAttributes.push(AttributeBase.createFromJson(o) as AttributeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): MeltStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.MeltStep_CLASS) {
      return createFromRegistry(kind, m) as MeltStepBase;
    }
    throw new Error("bad kind: " + kind + " for class MeltStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.MeltStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.MeltStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.model_OP] = this.model === null ? null : this.model.toJson();
    m[Vocabulary.meltedAttributes_OP] = this.meltedAttributes.map((x: any) => x.toJson());
    return m;
  }

}

export class CrosstabTableBase extends SciObjectBase {
  cellSize!: number;
  offset!: number;
  nRows!: number;
  graphicalFactors!: GraphicalFactorBase[];
  rectangleSelections!: RectangleBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.cellSize = 0.0;
      this.offset = 0;
      this.nRows = 0;
      this.graphicalFactors = [];
      this.rectangleSelections = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CrosstabTable_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.cellSize = m[Vocabulary.cellSize_DP];
    this.offset = m[Vocabulary.offset_DP];
    this.nRows = m[Vocabulary.nRows_DP];
    if (m[Vocabulary.graphicalFactors_OP] == null) {
      this.graphicalFactors = [];
    } else {
      this.graphicalFactors = [];
      for (const o of m[Vocabulary.graphicalFactors_OP]) {
        this.graphicalFactors.push(GraphicalFactorBase.createFromJson(o) as GraphicalFactorBase);
      }
    }
    if (m[Vocabulary.rectangleSelections_OP] == null) {
      this.rectangleSelections = [];
    } else {
      this.rectangleSelections = [];
      for (const o of m[Vocabulary.rectangleSelections_OP]) {
        this.rectangleSelections.push(RectangleBase.createFromJson(o) as RectangleBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): CrosstabTableBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CrosstabTable_CLASS) {
      return createFromRegistry(kind, m) as CrosstabTableBase;
    }
    throw new Error("bad kind: " + kind + " for class CrosstabTable in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CrosstabTable_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CrosstabTable_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.cellSize_DP] = this.cellSize;
    m[Vocabulary.offset_DP] = this.offset;
    m[Vocabulary.graphicalFactors_OP] = this.graphicalFactors.map((x: any) => x.toJson());
    m[Vocabulary.rectangleSelections_OP] = this.rectangleSelections.map((x: any) => x.toJson());
    m[Vocabulary.nRows_DP] = this.nRows;
    return m;
  }

}

export class F64ValuesBase extends CValuesBase {
  values!: number[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.values = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.F64Values_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.values_DP] == null) {
      this.values = [];
    } else {
      this.values = m[Vocabulary.values_DP];
    }
  }

  static createFromJson(m: Record<string, any>): F64ValuesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.F64Values_CLASS) {
      return createFromRegistry(kind, m) as F64ValuesBase;
    }
    throw new Error("bad kind: " + kind + " for class F64Values in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.F64Values_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.F64Values_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.values_DP] = this.values;
    return m;
  }

}

export class XYAxisListBase extends SciObjectBase {
  rectangleSelections!: RectangleBase[];
  xyAxis!: XYAxisBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.rectangleSelections = [];
      this.xyAxis = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.XYAxisList_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.rectangleSelections_OP] == null) {
      this.rectangleSelections = [];
    } else {
      this.rectangleSelections = [];
      for (const o of m[Vocabulary.rectangleSelections_OP]) {
        this.rectangleSelections.push(RectangleBase.createFromJson(o) as RectangleBase);
      }
    }
    if (m[Vocabulary.xyAxis_OP] == null) {
      this.xyAxis = [];
    } else {
      this.xyAxis = [];
      for (const o of m[Vocabulary.xyAxis_OP]) {
        this.xyAxis.push(XYAxisBase.createFromJson(o) as XYAxisBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): XYAxisListBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.XYAxisList_CLASS) {
      return createFromRegistry(kind, m) as XYAxisListBase;
    }
    throw new Error("bad kind: " + kind + " for class XYAxisList in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.XYAxisList_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.XYAxisList_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.rectangleSelections_OP] = this.rectangleSelections.map((x: any) => x.toJson());
    m[Vocabulary.xyAxis_OP] = this.xyAxis.map((x: any) => x.toJson());
    return m;
  }

}

export class AxisSpecBase extends BaseObject {
  metaFactors!: MetaFactorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.metaFactors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.AxisSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.metaFactors_OP] == null) {
      this.metaFactors = [];
    } else {
      this.metaFactors = [];
      for (const o of m[Vocabulary.metaFactors_OP]) {
        this.metaFactors.push(MetaFactorBase.createFromJson(o) as MetaFactorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): AxisSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.AxisSpec_CLASS) {
      return createFromRegistry(kind, m) as AxisSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class AxisSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.AxisSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.AxisSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.metaFactors_OP] = this.metaFactors.map((x: any) => x.toJson());
    return m;
  }

}

export class ColorElementBase extends SciObjectBase {
  color!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.color = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ColorElement_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.color = m[Vocabulary.color_DP];
  }

  static createFromJson(m: Record<string, any>): ColorElementBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ColorElement_CLASS) {
      return createFromRegistry(kind, m) as ColorElementBase;
    }
    if (kind === Vocabulary.DoubleColorElement_CLASS) {
      return createFromRegistry(kind, m) as ColorElementBase;
    }
    if (kind === Vocabulary.StringColorElement_CLASS) {
      return createFromRegistry(kind, m) as ColorElementBase;
    }
    throw new Error("bad kind: " + kind + " for class ColorElement in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ColorElement_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ColorElement_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.color_DP] = this.color;
    return m;
  }

}

export class DoubleColorElementBase extends ColorElementBase {
  stringValue!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.stringValue = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DoubleColorElement_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.stringValue = m[Vocabulary.stringValue_DP];
  }

  static createFromJson(m: Record<string, any>): DoubleColorElementBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DoubleColorElement_CLASS) {
      return createFromRegistry(kind, m) as DoubleColorElementBase;
    }
    throw new Error("bad kind: " + kind + " for class DoubleColorElement in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DoubleColorElement_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DoubleColorElement_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.stringValue_DP] = this.stringValue;
    return m;
  }

}

export class TaskProgressEventBase extends TaskEventBase {
  message!: string;
  total!: number;
  actual!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.message = '';
      this.total = 0;
      this.actual = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaskProgressEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.message = m[Vocabulary.message_DP];
    this.total = m[Vocabulary.total_DP];
    this.actual = m[Vocabulary.actual_DP];
  }

  static createFromJson(m: Record<string, any>): TaskProgressEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaskProgressEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskProgressEventBase;
    }
    throw new Error("bad kind: " + kind + " for class TaskProgressEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaskProgressEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaskProgressEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.message_DP] = this.message;
    m[Vocabulary.total_DP] = this.total;
    m[Vocabulary.actual_DP] = this.actual;
    return m;
  }

}

export class ConditionalJoinSpecBase extends OperatorOutputSpecBase {
  description!: string;
  refactorSuggestion!: string;
  alternatives!: OutputAlternativeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.description = '';
      this.refactorSuggestion = '';
      this.alternatives = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ConditionalJoinSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.description = m[Vocabulary.description_DP];
    this.refactorSuggestion = m[Vocabulary.refactorSuggestion_DP];
    if (m[Vocabulary.alternatives_OP] == null) {
      this.alternatives = [];
    } else {
      this.alternatives = [];
      for (const o of m[Vocabulary.alternatives_OP]) {
        this.alternatives.push(OutputAlternativeBase.createFromJson(o) as OutputAlternativeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): ConditionalJoinSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ConditionalJoinSpec_CLASS) {
      return createFromRegistry(kind, m) as ConditionalJoinSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class ConditionalJoinSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ConditionalJoinSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ConditionalJoinSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.description_DP] = this.description;
    m[Vocabulary.alternatives_OP] = this.alternatives.map((x: any) => x.toJson());
    m[Vocabulary.refactorSuggestion_DP] = this.refactorSuggestion;
    return m;
  }

}

export class CrosstabBase extends StepModelBase {
  taskId!: string;
  axis!: XYAxisListBase;
  columnTable!: CrosstabTableBase;
  filters!: FiltersBase;
  operatorSettings!: OperatorSettingsBase;
  rowTable!: CrosstabTableBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.taskId = '';
      this.axis = createFromRegistry(Vocabulary.XYAxisList_CLASS, undefined) as XYAxisListBase;
      this.columnTable = createFromRegistry(Vocabulary.CrosstabTable_CLASS, undefined) as CrosstabTableBase;
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
      this.operatorSettings = createFromRegistry(Vocabulary.OperatorSettings_CLASS, undefined) as OperatorSettingsBase;
      this.rowTable = createFromRegistry(Vocabulary.CrosstabTable_CLASS, undefined) as CrosstabTableBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Crosstab_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.taskId = m[Vocabulary.taskId_DP];
    if (m[Vocabulary.axis_OP] == null) {
      this.axis = createFromRegistry(Vocabulary.XYAxisList_CLASS, undefined) as XYAxisListBase;
    } else {
      this.axis = XYAxisListBase.createFromJson(m[Vocabulary.axis_OP]) as XYAxisListBase;
    }
    if (m[Vocabulary.columnTable_OP] == null) {
      this.columnTable = createFromRegistry(Vocabulary.CrosstabTable_CLASS, undefined) as CrosstabTableBase;
    } else {
      this.columnTable = CrosstabTableBase.createFromJson(m[Vocabulary.columnTable_OP]) as CrosstabTableBase;
    }
    if (m[Vocabulary.filters_OP] == null) {
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
    } else {
      this.filters = FiltersBase.createFromJson(m[Vocabulary.filters_OP]) as FiltersBase;
    }
    if (m[Vocabulary.operatorSettings_OP] == null) {
      this.operatorSettings = createFromRegistry(Vocabulary.OperatorSettings_CLASS, undefined) as OperatorSettingsBase;
    } else {
      this.operatorSettings = OperatorSettingsBase.createFromJson(m[Vocabulary.operatorSettings_OP]) as OperatorSettingsBase;
    }
    if (m[Vocabulary.rowTable_OP] == null) {
      this.rowTable = createFromRegistry(Vocabulary.CrosstabTable_CLASS, undefined) as CrosstabTableBase;
    } else {
      this.rowTable = CrosstabTableBase.createFromJson(m[Vocabulary.rowTable_OP]) as CrosstabTableBase;
    }
  }

  static createFromJson(m: Record<string, any>): CrosstabBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Crosstab_CLASS) {
      return createFromRegistry(kind, m) as CrosstabBase;
    }
    throw new Error("bad kind: " + kind + " for class Crosstab in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Crosstab_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Crosstab_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.axis_OP] = this.axis === null ? null : this.axis.toJson();
    m[Vocabulary.columnTable_OP] = this.columnTable === null ? null : this.columnTable.toJson();
    m[Vocabulary.filters_OP] = this.filters === null ? null : this.filters.toJson();
    m[Vocabulary.operatorSettings_OP] = this.operatorSettings === null ? null : this.operatorSettings.toJson();
    m[Vocabulary.rowTable_OP] = this.rowTable === null ? null : this.rowTable.toJson();
    m[Vocabulary.taskId_DP] = this.taskId;
    return m;
  }

}

export class PatchRecordBase extends SciObjectBase {
  p!: string;
  t!: string;
  d!: string;
  recordType!: PatchRecordTypeBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.p = '';
      this.t = '';
      this.d = '';
      this.recordType = createFromRegistry(Vocabulary.PatchRecordType_CLASS, undefined) as PatchRecordTypeBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecord_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.p = m[Vocabulary.p_DP];
    this.t = m[Vocabulary.t_DP];
    this.d = m[Vocabulary.d_DP];
    if (m[Vocabulary.recordType_OP] == null) {
      this.recordType = createFromRegistry(Vocabulary.PatchRecordType_CLASS, undefined) as PatchRecordTypeBase;
    } else {
      this.recordType = PatchRecordTypeBase.createFromJson(m[Vocabulary.recordType_OP]) as PatchRecordTypeBase;
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecord_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecord in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecord_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecord_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.p_DP] = this.p;
    m[Vocabulary.t_DP] = this.t;
    m[Vocabulary.d_DP] = this.d;
    m[Vocabulary.recordType_OP] = this.recordType === null ? null : this.recordType.toJson();
    return m;
  }

}

export class CubeQueryTaskBase extends ProjectTaskBase {
  removeOnGC!: boolean;
  schemaIds!: string[];
  query!: CubeQueryBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.removeOnGC = true;
      this.schemaIds = [];
      this.query = createFromRegistry(Vocabulary.CubeQuery_CLASS, undefined) as CubeQueryBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CubeQueryTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.removeOnGC = m[Vocabulary.removeOnGC_DP];
    if (m[Vocabulary.schemaIds_DP] == null) {
      this.schemaIds = [];
    } else {
      this.schemaIds = m[Vocabulary.schemaIds_DP];
    }
    if (m[Vocabulary.query_OP] == null) {
      this.query = createFromRegistry(Vocabulary.CubeQuery_CLASS, undefined) as CubeQueryBase;
    } else {
      this.query = CubeQueryBase.createFromJson(m[Vocabulary.query_OP]) as CubeQueryBase;
    }
  }

  static createFromJson(m: Record<string, any>): CubeQueryTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CubeQueryTask_CLASS) {
      return createFromRegistry(kind, m) as CubeQueryTaskBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as CubeQueryTaskBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as CubeQueryTaskBase;
    }
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as CubeQueryTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class CubeQueryTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CubeQueryTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CubeQueryTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.query_OP] = this.query === null ? null : this.query.toJson();
    m[Vocabulary.removeOnGC_DP] = this.removeOnGC;
    m[Vocabulary.schemaIds_DP] = this.schemaIds;
    return m;
  }

}

export class ComputationTaskBase extends CubeQueryTaskBase {
  parentTaskId!: string;
  fileResultId!: string;
  computedRelation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.parentTaskId = '';
      this.fileResultId = '';
      this.computedRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ComputationTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.parentTaskId = m[Vocabulary.parentTaskId_DP];
    this.fileResultId = m[Vocabulary.fileResultId_DP];
    if (m[Vocabulary.computedRelation_OP] == null) {
      this.computedRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.computedRelation = RelationBase.createFromJson(m[Vocabulary.computedRelation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): ComputationTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ComputationTask_CLASS) {
      return createFromRegistry(kind, m) as ComputationTaskBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as ComputationTaskBase;
    }
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as ComputationTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ComputationTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ComputationTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ComputationTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.parentTaskId_DP] = this.parentTaskId;
    m[Vocabulary.fileResultId_DP] = this.fileResultId;
    m[Vocabulary.computedRelation_OP] = this.computedRelation === null ? null : this.computedRelation.toJson();
    return m;
  }

}

export class SaveComputationResultTaskBase extends ComputationTaskBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.SaveComputationResultTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): SaveComputationResultTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.SaveComputationResultTask_CLASS) {
      return createFromRegistry(kind, m) as SaveComputationResultTaskBase;
    }
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as SaveComputationResultTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class SaveComputationResultTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.SaveComputationResultTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.SaveComputationResultTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class RunComputationTaskBase extends SaveComputationResultTaskBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RunComputationTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): RunComputationTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RunComputationTask_CLASS) {
      return createFromRegistry(kind, m) as RunComputationTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class RunComputationTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RunComputationTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RunComputationTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class WorkerEndpointBase extends DocumentBase {
  uri!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.uri = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.WorkerEndpoint_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.uri = m[Vocabulary.uri_DP];
  }

  static createFromJson(m: Record<string, any>): WorkerEndpointBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.WorkerEndpoint_CLASS) {
      return createFromRegistry(kind, m) as WorkerEndpointBase;
    }
    throw new Error("bad kind: " + kind + " for class WorkerEndpoint in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.WorkerEndpoint_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.WorkerEndpoint_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.uri_DP] = this.uri;
    return m;
  }

}

export class ColumnSchemaMetaDataBase extends SciObjectBase {
  sort!: string[];
  ascending!: boolean;
  quartiles!: string[];
  properties!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.sort = [];
      this.ascending = true;
      this.quartiles = [];
      this.properties = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ColumnSchemaMetaData_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.sort_DP] == null) {
      this.sort = [];
    } else {
      this.sort = m[Vocabulary.sort_DP];
    }
    this.ascending = m[Vocabulary.ascending_DP];
    if (m[Vocabulary.quartiles_DP] == null) {
      this.quartiles = [];
    } else {
      this.quartiles = m[Vocabulary.quartiles_DP];
    }
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = [];
    } else {
      this.properties = [];
      for (const o of m[Vocabulary.properties_OP]) {
        this.properties.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): ColumnSchemaMetaDataBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ColumnSchemaMetaData_CLASS) {
      return createFromRegistry(kind, m) as ColumnSchemaMetaDataBase;
    }
    throw new Error("bad kind: " + kind + " for class ColumnSchemaMetaData in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ColumnSchemaMetaData_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ColumnSchemaMetaData_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.sort_DP] = this.sort;
    m[Vocabulary.ascending_DP] = this.ascending;
    m[Vocabulary.quartiles_DP] = this.quartiles;
    m[Vocabulary.properties_OP] = this.properties.map((x: any) => x.toJson());
    return m;
  }

}

export class PrivilegeBase extends SciObjectBase {
  type!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.type = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Privilege_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.type = m[Vocabulary.type_DP];
  }

  static createFromJson(m: Record<string, any>): PrivilegeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Privilege_CLASS) {
      return createFromRegistry(kind, m) as PrivilegeBase;
    }
    throw new Error("bad kind: " + kind + " for class Privilege in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Privilege_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Privilege_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.type_DP] = this.type;
    return m;
  }

}

export class CSVTaskBase extends ProjectTaskBase {
  fileDocumentId!: string;
  schemaId!: string;
  valueName!: string;
  variableName!: string;
  gatherNames!: string[];
  schema!: SchemaBase;
  params!: CSVParserParamBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.fileDocumentId = '';
      this.schemaId = '';
      this.valueName = '';
      this.variableName = '';
      this.gatherNames = [];
      this.schema = createFromRegistry(Vocabulary.Schema_CLASS, undefined) as SchemaBase;
      this.params = createFromRegistry(Vocabulary.CSVParserParam_CLASS, undefined) as CSVParserParamBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CSVTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.fileDocumentId = m[Vocabulary.fileDocumentId_DP];
    this.schemaId = m[Vocabulary.schemaId_DP];
    this.valueName = m[Vocabulary.valueName_DP];
    this.variableName = m[Vocabulary.variableName_DP];
    if (m[Vocabulary.gatherNames_DP] == null) {
      this.gatherNames = [];
    } else {
      this.gatherNames = m[Vocabulary.gatherNames_DP];
    }
    if (m[Vocabulary.schema_OP] == null) {
      this.schema = createFromRegistry(Vocabulary.Schema_CLASS, undefined) as SchemaBase;
    } else {
      this.schema = SchemaBase.createFromJson(m[Vocabulary.schema_OP]) as SchemaBase;
    }
    if (m[Vocabulary.params_OP] == null) {
      this.params = createFromRegistry(Vocabulary.CSVParserParam_CLASS, undefined) as CSVParserParamBase;
    } else {
      this.params = CSVParserParamBase.createFromJson(m[Vocabulary.params_OP]) as CSVParserParamBase;
    }
  }

  static createFromJson(m: Record<string, any>): CSVTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CSVTask_CLASS) {
      return createFromRegistry(kind, m) as CSVTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class CSVTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CSVTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CSVTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.fileDocumentId_DP] = this.fileDocumentId;
    m[Vocabulary.schemaId_DP] = this.schemaId;
    m[Vocabulary.valueName_DP] = this.valueName;
    m[Vocabulary.variableName_DP] = this.variableName;
    m[Vocabulary.gatherNames_DP] = this.gatherNames;
    m[Vocabulary.schema_OP] = this.schema === null ? null : this.schema.toJson();
    m[Vocabulary.params_OP] = this.params === null ? null : this.params.toJson();
    return m;
  }

}

export class ActivityBase extends PersistentObjectBase {
  type!: string;
  objectKind!: string;
  teamId!: string;
  projectId!: string;
  userId!: string;
  projectName!: string;
  isPublic!: boolean;
  date!: DateBase;
  properties!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.type = '';
      this.objectKind = '';
      this.teamId = '';
      this.projectId = '';
      this.userId = '';
      this.projectName = '';
      this.isPublic = true;
      this.date = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
      this.properties = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Activity_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.type = m[Vocabulary.type_DP];
    this.objectKind = m[Vocabulary.objectKind_DP];
    this.teamId = m[Vocabulary.teamId_DP];
    this.projectId = m[Vocabulary.projectId_DP];
    this.userId = m[Vocabulary.userId_DP];
    this.projectName = m[Vocabulary.projectName_DP];
    this.isPublic = m[Vocabulary.isPublic_DP];
    if (m[Vocabulary.date_OP] == null) {
      this.date = createFromRegistry(Vocabulary.Date_CLASS, undefined) as DateBase;
    } else {
      this.date = DateBase.createFromJson(m[Vocabulary.date_OP]) as DateBase;
    }
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = [];
    } else {
      this.properties = [];
      for (const o of m[Vocabulary.properties_OP]) {
        this.properties.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): ActivityBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Activity_CLASS) {
      return createFromRegistry(kind, m) as ActivityBase;
    }
    throw new Error("bad kind: " + kind + " for class Activity in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Activity_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Activity_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.type_DP] = this.type;
    m[Vocabulary.objectKind_DP] = this.objectKind;
    m[Vocabulary.date_OP] = this.date === null ? null : this.date.toJson();
    m[Vocabulary.teamId_DP] = this.teamId;
    m[Vocabulary.projectId_DP] = this.projectId;
    m[Vocabulary.userId_DP] = this.userId;
    m[Vocabulary.projectName_DP] = this.projectName;
    m[Vocabulary.isPublic_DP] = this.isPublic;
    m[Vocabulary.properties_OP] = this.properties.map((x: any) => x.toJson());
    return m;
  }

}

export class ViesInfoBase extends SciObjectBase {
  countryCode!: string;
  vatNumber!: string;
  requestDate!: string;
  valid!: boolean;
  name!: string;
  address!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.countryCode = '';
      this.vatNumber = '';
      this.requestDate = '';
      this.valid = true;
      this.name = '';
      this.address = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ViesInfo_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.countryCode = m[Vocabulary.countryCode_DP];
    this.vatNumber = m[Vocabulary.vatNumber_DP];
    this.requestDate = m[Vocabulary.requestDate_DP];
    this.valid = m[Vocabulary.valid_DP];
    this.name = m[Vocabulary.name_DP];
    this.address = m[Vocabulary.address_DP];
  }

  static createFromJson(m: Record<string, any>): ViesInfoBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ViesInfo_CLASS) {
      return createFromRegistry(kind, m) as ViesInfoBase;
    }
    throw new Error("bad kind: " + kind + " for class ViesInfo in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ViesInfo_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ViesInfo_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.countryCode_DP] = this.countryCode;
    m[Vocabulary.vatNumber_DP] = this.vatNumber;
    m[Vocabulary.requestDate_DP] = this.requestDate;
    m[Vocabulary.valid_DP] = this.valid;
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.address_DP] = this.address;
    return m;
  }

}

export class JoinStepModelBase extends StepModelBase {
  rightPrefix!: string;
  joinType!: string;
  leftFactors!: FactorBase[];
  rightFactors!: FactorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.rightPrefix = '';
      this.joinType = '';
      this.leftFactors = [];
      this.rightFactors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.JoinStepModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.rightPrefix = m[Vocabulary.rightPrefix_DP];
    this.joinType = m[Vocabulary.joinType_DP];
    if (m[Vocabulary.leftFactors_OP] == null) {
      this.leftFactors = [];
    } else {
      this.leftFactors = [];
      for (const o of m[Vocabulary.leftFactors_OP]) {
        this.leftFactors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.rightFactors_OP] == null) {
      this.rightFactors = [];
    } else {
      this.rightFactors = [];
      for (const o of m[Vocabulary.rightFactors_OP]) {
        this.rightFactors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): JoinStepModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.JoinStepModel_CLASS) {
      return createFromRegistry(kind, m) as JoinStepModelBase;
    }
    throw new Error("bad kind: " + kind + " for class JoinStepModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.JoinStepModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.JoinStepModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.leftFactors_OP] = this.leftFactors.map((x: any) => x.toJson());
    m[Vocabulary.rightFactors_OP] = this.rightFactors.map((x: any) => x.toJson());
    m[Vocabulary.rightPrefix_DP] = this.rightPrefix;
    m[Vocabulary.joinType_DP] = this.joinType;
    return m;
  }

}

export class UlimitsBase extends BaseObject {
  core_file_size!: number;
  data_seg_size!: number;
  scheduling_priority!: number;
  file_size!: number;
  pending_signals!: number;
  max_locked_memory!: number;
  max_memory_size!: number;
  open_files!: number;
  pipe_size!: number;
  message_queues!: number;
  real_time_priority!: number;
  stack_size!: number;
  cpu_time!: number;
  max_user_processes!: number;
  virtual_memory!: number;
  file_locks!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.core_file_size = 0;
      this.data_seg_size = 0;
      this.scheduling_priority = 0;
      this.file_size = 0;
      this.pending_signals = 0;
      this.max_locked_memory = 0;
      this.max_memory_size = 0;
      this.open_files = 0;
      this.pipe_size = 0;
      this.message_queues = 0;
      this.real_time_priority = 0;
      this.stack_size = 0;
      this.cpu_time = 0;
      this.max_user_processes = 0;
      this.virtual_memory = 0;
      this.file_locks = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Ulimits_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.core_file_size = m[Vocabulary.core_file_size_DP];
    this.data_seg_size = m[Vocabulary.data_seg_size_DP];
    this.scheduling_priority = m[Vocabulary.scheduling_priority_DP];
    this.file_size = m[Vocabulary.file_size_DP];
    this.pending_signals = m[Vocabulary.pending_signals_DP];
    this.max_locked_memory = m[Vocabulary.max_locked_memory_DP];
    this.max_memory_size = m[Vocabulary.max_memory_size_DP];
    this.open_files = m[Vocabulary.open_files_DP];
    this.pipe_size = m[Vocabulary.pipe_size_DP];
    this.message_queues = m[Vocabulary.message_queues_DP];
    this.real_time_priority = m[Vocabulary.real_time_priority_DP];
    this.stack_size = m[Vocabulary.stack_size_DP];
    this.cpu_time = m[Vocabulary.cpu_time_DP];
    this.max_user_processes = m[Vocabulary.max_user_processes_DP];
    this.virtual_memory = m[Vocabulary.virtual_memory_DP];
    this.file_locks = m[Vocabulary.file_locks_DP];
  }

  static createFromJson(m: Record<string, any>): UlimitsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Ulimits_CLASS) {
      return createFromRegistry(kind, m) as UlimitsBase;
    }
    throw new Error("bad kind: " + kind + " for class Ulimits in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Ulimits_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Ulimits_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.core_file_size_DP] = this.core_file_size;
    m[Vocabulary.data_seg_size_DP] = this.data_seg_size;
    m[Vocabulary.scheduling_priority_DP] = this.scheduling_priority;
    m[Vocabulary.file_size_DP] = this.file_size;
    m[Vocabulary.pending_signals_DP] = this.pending_signals;
    m[Vocabulary.max_locked_memory_DP] = this.max_locked_memory;
    m[Vocabulary.max_memory_size_DP] = this.max_memory_size;
    m[Vocabulary.open_files_DP] = this.open_files;
    m[Vocabulary.pipe_size_DP] = this.pipe_size;
    m[Vocabulary.message_queues_DP] = this.message_queues;
    m[Vocabulary.real_time_priority_DP] = this.real_time_priority;
    m[Vocabulary.stack_size_DP] = this.stack_size;
    m[Vocabulary.cpu_time_DP] = this.cpu_time;
    m[Vocabulary.max_user_processes_DP] = this.max_user_processes;
    m[Vocabulary.virtual_memory_DP] = this.virtual_memory;
    m[Vocabulary.file_locks_DP] = this.file_locks;
    return m;
  }

}

export class RDescriptionBase extends SciObjectBase {
  Package!: string;
  Version!: string;
  Depends!: string;
  Imports!: string;
  LinkingTo!: string;
  Suggests!: string;
  License!: string;
  MD5sum!: string;
  NeedsCompilation!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.Package = '';
      this.Version = '';
      this.Depends = '';
      this.Imports = '';
      this.LinkingTo = '';
      this.Suggests = '';
      this.License = '';
      this.MD5sum = '';
      this.NeedsCompilation = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RDescription_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.Package = m[Vocabulary.Package_DP];
    this.Version = m[Vocabulary.Version_DP];
    this.Depends = m[Vocabulary.Depends_DP];
    this.Imports = m[Vocabulary.Imports_DP];
    this.LinkingTo = m[Vocabulary.LinkingTo_DP];
    this.Suggests = m[Vocabulary.Suggests_DP];
    this.License = m[Vocabulary.License_DP];
    this.MD5sum = m[Vocabulary.MD5sum_DP];
    this.NeedsCompilation = m[Vocabulary.NeedsCompilation_DP];
  }

  static createFromJson(m: Record<string, any>): RDescriptionBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RDescription_CLASS) {
      return createFromRegistry(kind, m) as RDescriptionBase;
    }
    throw new Error("bad kind: " + kind + " for class RDescription in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RDescription_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RDescription_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.Package_DP] = this.Package;
    m[Vocabulary.Version_DP] = this.Version;
    m[Vocabulary.Depends_DP] = this.Depends;
    m[Vocabulary.Imports_DP] = this.Imports;
    m[Vocabulary.LinkingTo_DP] = this.LinkingTo;
    m[Vocabulary.Suggests_DP] = this.Suggests;
    m[Vocabulary.License_DP] = this.License;
    m[Vocabulary.MD5sum_DP] = this.MD5sum;
    m[Vocabulary.NeedsCompilation_DP] = this.NeedsCompilation;
    return m;
  }

}

export class FactorBase extends SciObjectBase {
  name!: string;
  type!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.type = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Factor_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.type = m[Vocabulary.type_DP];
  }

  static createFromJson(m: Record<string, any>): FactorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Factor_CLASS) {
      return createFromRegistry(kind, m) as FactorBase;
    }
    if (kind === Vocabulary.MappingFactor_CLASS) {
      return createFromRegistry(kind, m) as FactorBase;
    }
    if (kind === Vocabulary.MetaFactor_CLASS) {
      return createFromRegistry(kind, m) as FactorBase;
    }
    if (kind === Vocabulary.Attribute_CLASS) {
      return createFromRegistry(kind, m) as FactorBase;
    }
    throw new Error("bad kind: " + kind + " for class Factor in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Factor_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Factor_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.type_DP] = this.type;
    return m;
  }

}

export class MetaFactorBase extends FactorBase {
  description!: string;
  ontologyMapping!: string;
  crosstabMapping!: string;
  cardinality!: string;
  factors!: FactorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.description = '';
      this.ontologyMapping = '';
      this.crosstabMapping = '';
      this.cardinality = '';
      this.factors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.MetaFactor_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.description = m[Vocabulary.description_DP];
    this.ontologyMapping = m[Vocabulary.ontologyMapping_DP];
    this.crosstabMapping = m[Vocabulary.crosstabMapping_DP];
    this.cardinality = m[Vocabulary.cardinality_DP];
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): MetaFactorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.MetaFactor_CLASS) {
      return createFromRegistry(kind, m) as MetaFactorBase;
    }
    if (kind === Vocabulary.MappingFactor_CLASS) {
      return createFromRegistry(kind, m) as MetaFactorBase;
    }
    throw new Error("bad kind: " + kind + " for class MetaFactor in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.MetaFactor_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.MetaFactor_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.description_DP] = this.description;
    m[Vocabulary.ontologyMapping_DP] = this.ontologyMapping;
    m[Vocabulary.crosstabMapping_DP] = this.crosstabMapping;
    m[Vocabulary.cardinality_DP] = this.cardinality;
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    return m;
  }

}

export class JetPaletteBase extends RampPaletteBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.JetPalette_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): JetPaletteBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.JetPalette_CLASS) {
      return createFromRegistry(kind, m) as JetPaletteBase;
    }
    throw new Error("bad kind: " + kind + " for class JetPalette in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.JetPalette_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.JetPalette_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class SimpleRelationBase extends RelationBase {
  index!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.index = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.SimpleRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.index = m[Vocabulary.index_DP];
  }

  static createFromJson(m: Record<string, any>): SimpleRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.SimpleRelation_CLASS) {
      return createFromRegistry(kind, m) as SimpleRelationBase;
    }
    if (kind === Vocabulary.TableRelation_CLASS) {
      return createFromRegistry(kind, m) as SimpleRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class SimpleRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.SimpleRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.SimpleRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.index_DP] = this.index;
    return m;
  }

}

export class TableRelationBase extends SimpleRelationBase {
  nRows!: number;
  data_dir!: string;
  meta_data!: PairBase[];
  attributes!: AttributeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.nRows = 0;
      this.data_dir = '';
      this.meta_data = [];
      this.attributes = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.nRows = m[Vocabulary.nRows_DP];
    this.data_dir = m[Vocabulary.data_dir_DP];
    if (m[Vocabulary.meta_data_OP] == null) {
      this.meta_data = [];
    } else {
      this.meta_data = [];
      for (const o of m[Vocabulary.meta_data_OP]) {
        this.meta_data.push(PairBase.createFromJson(o) as PairBase);
      }
    }
    if (m[Vocabulary.attributes_OP] == null) {
      this.attributes = [];
    } else {
      this.attributes = [];
      for (const o of m[Vocabulary.attributes_OP]) {
        this.attributes.push(AttributeBase.createFromJson(o) as AttributeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): TableRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableRelation_CLASS) {
      return createFromRegistry(kind, m) as TableRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class TableRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.meta_data_OP] = this.meta_data.map((x: any) => x.toJson());
    m[Vocabulary.nRows_DP] = this.nRows;
    m[Vocabulary.data_dir_DP] = this.data_dir;
    m[Vocabulary.attributes_OP] = this.attributes.map((x: any) => x.toJson());
    return m;
  }

}

export class TypedValueBase extends BaseObject {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedValue_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): TypedValueBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedValue_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    if (kind === Vocabulary.TypedBool_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    if (kind === Vocabulary.TypedDouble_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    if (kind === Vocabulary.TypedIntValue_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    if (kind === Vocabulary.TypedObject_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    if (kind === Vocabulary.TypedList_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    if (kind === Vocabulary.TypedString_CLASS) {
      return createFromRegistry(kind, m) as TypedValueBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedValue in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedValue_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedValue_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class DateBase extends SciObjectBase {
  value!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Date_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): DateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Date_CLASS) {
      return createFromRegistry(kind, m) as DateBase;
    }
    throw new Error("bad kind: " + kind + " for class Date in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Date_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Date_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class StepStateBase extends SciObjectBase {
  taskId!: string;
  taskState!: StateBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.taskId = '';
      this.taskState = createFromRegistry(Vocabulary.State_CLASS, undefined) as StateBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StepState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.taskId = m[Vocabulary.taskId_DP];
    if (m[Vocabulary.taskState_OP] == null) {
      this.taskState = createFromRegistry(Vocabulary.State_CLASS, undefined) as StateBase;
    } else {
      this.taskState = StateBase.createFromJson(m[Vocabulary.taskState_OP]) as StateBase;
    }
  }

  static createFromJson(m: Record<string, any>): StepStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StepState_CLASS) {
      return createFromRegistry(kind, m) as StepStateBase;
    }
    throw new Error("bad kind: " + kind + " for class StepState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StepState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StepState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.taskId_DP] = this.taskId;
    m[Vocabulary.taskState_OP] = this.taskState === null ? null : this.taskState.toJson();
    return m;
  }

}

export class ProjectDocumentBase extends DocumentBase {
  projectId!: string;
  folderId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.projectId = '';
      this.folderId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ProjectDocument_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.projectId = m[Vocabulary.projectId_DP];
    this.folderId = m[Vocabulary.folderId_DP];
  }

  static createFromJson(m: Record<string, any>): ProjectDocumentBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ProjectDocument_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.FileDocument_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.FolderDocument_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.Schema_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    if (kind === Vocabulary.Workflow_CLASS) {
      return createFromRegistry(kind, m) as ProjectDocumentBase;
    }
    throw new Error("bad kind: " + kind + " for class ProjectDocument in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ProjectDocument_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ProjectDocument_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.projectId_DP] = this.projectId;
    m[Vocabulary.folderId_DP] = this.folderId;
    return m;
  }

}

export class TypedBoolBase extends TypedValueBase {
  value!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedBool_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): TypedBoolBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedBool_CLASS) {
      return createFromRegistry(kind, m) as TypedBoolBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedBool in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedBool_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedBool_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class OperatorResultBase extends SciObjectBase {
  tables!: TableBase[];
  joinOperators!: JoinOperatorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.tables = [];
      this.joinOperators = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorResult_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.tables_OP] == null) {
      this.tables = [];
    } else {
      this.tables = [];
      for (const o of m[Vocabulary.tables_OP]) {
        this.tables.push(TableBase.createFromJson(o) as TableBase);
      }
    }
    if (m[Vocabulary.joinOperators_OP] == null) {
      this.joinOperators = [];
    } else {
      this.joinOperators = [];
      for (const o of m[Vocabulary.joinOperators_OP]) {
        this.joinOperators.push(JoinOperatorBase.createFromJson(o) as JoinOperatorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): OperatorResultBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorResult_CLASS) {
      return createFromRegistry(kind, m) as OperatorResultBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorResult in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorResult_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorResult_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.tables_OP] = this.tables.map((x: any) => x.toJson());
    m[Vocabulary.joinOperators_OP] = this.joinOperators.map((x: any) => x.toJson());
    return m;
  }

}

export class RSourceLibraryBase extends RLibraryBase {
  fileId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.fileId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RSourceLibrary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.fileId = m[Vocabulary.fileId_DP];
  }

  static createFromJson(m: Record<string, any>): RSourceLibraryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RSourceLibrary_CLASS) {
      return createFromRegistry(kind, m) as RSourceLibraryBase;
    }
    throw new Error("bad kind: " + kind + " for class RSourceLibrary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RSourceLibrary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RSourceLibrary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.fileId_DP] = this.fileId;
    return m;
  }

}

export class FileDocumentBase extends ProjectDocumentBase {
  dataUri!: string;
  size!: number;
  storageSize!: number;
  metadata!: FileMetadataBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.dataUri = '';
      this.size = 0;
      this.storageSize = 0.0;
      this.metadata = createFromRegistry(Vocabulary.FileMetadata_CLASS, undefined) as FileMetadataBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FileDocument_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.dataUri = m[Vocabulary.dataUri_DP];
    this.size = m[Vocabulary.size_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
    if (m[Vocabulary.metadata_OP] == null) {
      this.metadata = createFromRegistry(Vocabulary.FileMetadata_CLASS, undefined) as FileMetadataBase;
    } else {
      this.metadata = FileMetadataBase.createFromJson(m[Vocabulary.metadata_OP]) as FileMetadataBase;
    }
  }

  static createFromJson(m: Record<string, any>): FileDocumentBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FileDocument_CLASS) {
      return createFromRegistry(kind, m) as FileDocumentBase;
    }
    throw new Error("bad kind: " + kind + " for class FileDocument in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FileDocument_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FileDocument_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.dataUri_DP] = this.dataUri;
    m[Vocabulary.metadata_OP] = this.metadata === null ? null : this.metadata.toJson();
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.storageSize_DP] = this.storageSize;
    return m;
  }

}

export class AddressBase extends SciObjectBase {
  country!: string;
  state!: string;
  city!: string;
  zipCode!: string;
  address1!: string;
  address2!: string;
  phone!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.country = '';
      this.state = '';
      this.city = '';
      this.zipCode = '';
      this.address1 = '';
      this.address2 = '';
      this.phone = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Address_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.country = m[Vocabulary.country_DP];
    this.state = m[Vocabulary.state_DP];
    this.city = m[Vocabulary.city_DP];
    this.zipCode = m[Vocabulary.zipCode_DP];
    this.address1 = m[Vocabulary.address1_DP];
    this.address2 = m[Vocabulary.address2_DP];
    this.phone = m[Vocabulary.phone_DP];
  }

  static createFromJson(m: Record<string, any>): AddressBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Address_CLASS) {
      return createFromRegistry(kind, m) as AddressBase;
    }
    throw new Error("bad kind: " + kind + " for class Address in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Address_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Address_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.country_DP] = this.country;
    m[Vocabulary.state_DP] = this.state;
    m[Vocabulary.city_DP] = this.city;
    m[Vocabulary.zipCode_DP] = this.zipCode;
    m[Vocabulary.address1_DP] = this.address1;
    m[Vocabulary.address2_DP] = this.address2;
    m[Vocabulary.phone_DP] = this.phone;
    return m;
  }

}

export class TaskDataEventBase extends TaskEventBase {
  bytes!: Uint8Array | null;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.bytes = null;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaskDataEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.bytes = m[Vocabulary.bytes_DP];
  }

  static createFromJson(m: Record<string, any>): TaskDataEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaskDataEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskDataEventBase;
    }
    throw new Error("bad kind: " + kind + " for class TaskDataEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaskDataEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaskDataEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.bytes_DP] = this.bytes;
    return m;
  }

}

export class StringPropertyBase extends PropertyBase {
  defaultValue!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.defaultValue = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StringProperty_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.defaultValue = m[Vocabulary.defaultValue_DP];
  }

  static createFromJson(m: Record<string, any>): StringPropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StringProperty_CLASS) {
      return createFromRegistry(kind, m) as StringPropertyBase;
    }
    if (kind === Vocabulary.EnumeratedProperty_CLASS) {
      return createFromRegistry(kind, m) as StringPropertyBase;
    }
    if (kind === Vocabulary.FactorsProperty_CLASS) {
      return createFromRegistry(kind, m) as StringPropertyBase;
    }
    if (kind === Vocabulary.FormulaProperty_CLASS) {
      return createFromRegistry(kind, m) as StringPropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class StringProperty in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StringProperty_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StringProperty_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.defaultValue_DP] = this.defaultValue;
    return m;
  }

}

export class XYAxisBase extends SciObjectBase {
  taskId!: string;
  chart!: ChartBase;
  colors!: ColorsBase;
  errors!: ErrorsBase;
  labels!: LabelsBase;
  xAxis!: AxisBase;
  yAxis!: AxisBase;
  preprocessors!: PreProcessorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.taskId = '';
      this.chart = createFromRegistry(Vocabulary.Chart_CLASS, undefined) as ChartBase;
      this.colors = createFromRegistry(Vocabulary.Colors_CLASS, undefined) as ColorsBase;
      this.errors = createFromRegistry(Vocabulary.Errors_CLASS, undefined) as ErrorsBase;
      this.labels = createFromRegistry(Vocabulary.Labels_CLASS, undefined) as LabelsBase;
      this.xAxis = createFromRegistry(Vocabulary.Axis_CLASS, undefined) as AxisBase;
      this.yAxis = createFromRegistry(Vocabulary.Axis_CLASS, undefined) as AxisBase;
      this.preprocessors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.XYAxis_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.taskId = m[Vocabulary.taskId_DP];
    if (m[Vocabulary.chart_OP] == null) {
      this.chart = createFromRegistry(Vocabulary.Chart_CLASS, undefined) as ChartBase;
    } else {
      this.chart = ChartBase.createFromJson(m[Vocabulary.chart_OP]) as ChartBase;
    }
    if (m[Vocabulary.colors_OP] == null) {
      this.colors = createFromRegistry(Vocabulary.Colors_CLASS, undefined) as ColorsBase;
    } else {
      this.colors = ColorsBase.createFromJson(m[Vocabulary.colors_OP]) as ColorsBase;
    }
    if (m[Vocabulary.errors_OP] == null) {
      this.errors = createFromRegistry(Vocabulary.Errors_CLASS, undefined) as ErrorsBase;
    } else {
      this.errors = ErrorsBase.createFromJson(m[Vocabulary.errors_OP]) as ErrorsBase;
    }
    if (m[Vocabulary.labels_OP] == null) {
      this.labels = createFromRegistry(Vocabulary.Labels_CLASS, undefined) as LabelsBase;
    } else {
      this.labels = LabelsBase.createFromJson(m[Vocabulary.labels_OP]) as LabelsBase;
    }
    if (m[Vocabulary.xAxis_OP] == null) {
      this.xAxis = createFromRegistry(Vocabulary.Axis_CLASS, undefined) as AxisBase;
    } else {
      this.xAxis = AxisBase.createFromJson(m[Vocabulary.xAxis_OP]) as AxisBase;
    }
    if (m[Vocabulary.yAxis_OP] == null) {
      this.yAxis = createFromRegistry(Vocabulary.Axis_CLASS, undefined) as AxisBase;
    } else {
      this.yAxis = AxisBase.createFromJson(m[Vocabulary.yAxis_OP]) as AxisBase;
    }
    if (m[Vocabulary.preprocessors_OP] == null) {
      this.preprocessors = [];
    } else {
      this.preprocessors = [];
      for (const o of m[Vocabulary.preprocessors_OP]) {
        this.preprocessors.push(PreProcessorBase.createFromJson(o) as PreProcessorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): XYAxisBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.XYAxis_CLASS) {
      return createFromRegistry(kind, m) as XYAxisBase;
    }
    throw new Error("bad kind: " + kind + " for class XYAxis in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.XYAxis_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.XYAxis_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.chart_OP] = this.chart === null ? null : this.chart.toJson();
    m[Vocabulary.colors_OP] = this.colors === null ? null : this.colors.toJson();
    m[Vocabulary.errors_OP] = this.errors === null ? null : this.errors.toJson();
    m[Vocabulary.labels_OP] = this.labels === null ? null : this.labels.toJson();
    m[Vocabulary.xAxis_OP] = this.xAxis === null ? null : this.xAxis.toJson();
    m[Vocabulary.yAxis_OP] = this.yAxis === null ? null : this.yAxis.toJson();
    m[Vocabulary.taskId_DP] = this.taskId;
    m[Vocabulary.preprocessors_OP] = this.preprocessors.map((x: any) => x.toJson());
    return m;
  }

}

export class PrincipalBase extends SciObjectBase {
  principalId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.principalId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Principal_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.principalId = m[Vocabulary.principalId_DP];
  }

  static createFromJson(m: Record<string, any>): PrincipalBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Principal_CLASS) {
      return createFromRegistry(kind, m) as PrincipalBase;
    }
    throw new Error("bad kind: " + kind + " for class Principal in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Principal_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Principal_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.principalId_DP] = this.principalId;
    return m;
  }

}

export class OperatorEstimateModelBase extends SciObjectBase {
  intercept!: number;
  offset!: number;
  features!: FeatureBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.intercept = 0.0;
      this.offset = 0.0;
      this.features = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorEstimateModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.intercept = m[Vocabulary.intercept_DP];
    this.offset = m[Vocabulary.offset_DP];
    if (m[Vocabulary.features_OP] == null) {
      this.features = [];
    } else {
      this.features = [];
      for (const o of m[Vocabulary.features_OP]) {
        this.features.push(FeatureBase.createFromJson(o) as FeatureBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): OperatorEstimateModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorEstimateModel_CLASS) {
      return createFromRegistry(kind, m) as OperatorEstimateModelBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorEstimateModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorEstimateModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorEstimateModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.intercept_DP] = this.intercept;
    m[Vocabulary.offset_DP] = this.offset;
    m[Vocabulary.features_OP] = this.features.map((x: any) => x.toJson());
    return m;
  }

}

export class AttributeBase extends FactorBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Attribute_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): AttributeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Attribute_CLASS) {
      return createFromRegistry(kind, m) as AttributeBase;
    }
    throw new Error("bad kind: " + kind + " for class Attribute in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Attribute_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Attribute_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ImportWorkflowTaskBase extends ProjectTaskBase {
  fileId!: string;
  workflowId!: string;
  gitToken!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.fileId = '';
      this.workflowId = '';
      this.gitToken = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ImportWorkflowTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.fileId = m[Vocabulary.fileId_DP];
    this.workflowId = m[Vocabulary.workflowId_DP];
    this.gitToken = m[Vocabulary.gitToken_DP];
  }

  static createFromJson(m: Record<string, any>): ImportWorkflowTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ImportWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ImportWorkflowTaskBase;
    }
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ImportWorkflowTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ImportWorkflowTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ImportWorkflowTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ImportWorkflowTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.fileId_DP] = this.fileId;
    m[Vocabulary.workflowId_DP] = this.workflowId;
    m[Vocabulary.gitToken_DP] = this.gitToken;
    return m;
  }

}

export class ProjectBase extends DocumentBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Project_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ProjectBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Project_CLASS) {
      return createFromRegistry(kind, m) as ProjectBase;
    }
    throw new Error("bad kind: " + kind + " for class Project in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Project_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Project_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class UrlBase extends SciObjectBase {
  uri!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.uri = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Url_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.uri = m[Vocabulary.uri_DP];
  }

  static createFromJson(m: Record<string, any>): UrlBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Url_CLASS) {
      return createFromRegistry(kind, m) as UrlBase;
    }
    throw new Error("bad kind: " + kind + " for class Url in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Url_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Url_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.uri_DP] = this.uri;
    return m;
  }

}

export class StringColorElementBase extends ColorElementBase {
  stringValue!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.stringValue = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StringColorElement_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.stringValue = m[Vocabulary.stringValue_DP];
  }

  static createFromJson(m: Record<string, any>): StringColorElementBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StringColorElement_CLASS) {
      return createFromRegistry(kind, m) as StringColorElementBase;
    }
    throw new Error("bad kind: " + kind + " for class StringColorElement in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StringColorElement_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StringColorElement_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.stringValue_DP] = this.stringValue;
    return m;
  }

}

export class EnumeratedPropertyBase extends StringPropertyBase {
  isSingleSelection!: boolean;
  values!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.isSingleSelection = true;
      this.values = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.EnumeratedProperty_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.isSingleSelection = m[Vocabulary.isSingleSelection_DP];
    if (m[Vocabulary.values_DP] == null) {
      this.values = [];
    } else {
      this.values = m[Vocabulary.values_DP];
    }
  }

  static createFromJson(m: Record<string, any>): EnumeratedPropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.EnumeratedProperty_CLASS) {
      return createFromRegistry(kind, m) as EnumeratedPropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class EnumeratedProperty in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.EnumeratedProperty_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.EnumeratedProperty_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.isSingleSelection_DP] = this.isSingleSelection;
    m[Vocabulary.values_DP] = this.values;
    return m;
  }

}

export class TestOperatorTaskBase extends ProjectTaskBase {
  operatorId!: string;
  testRequired!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.operatorId = '';
      this.testRequired = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TestOperatorTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.operatorId = m[Vocabulary.operatorId_DP];
    this.testRequired = m[Vocabulary.testRequired_DP];
  }

  static createFromJson(m: Record<string, any>): TestOperatorTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TestOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as TestOperatorTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class TestOperatorTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TestOperatorTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TestOperatorTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.operatorId_DP] = this.operatorId;
    m[Vocabulary.testRequired_DP] = this.testRequired;
    return m;
  }

}

export class ImportGitWorkflowTaskBase extends ImportWorkflowTaskBase {
  version!: string;
  url!: UrlBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.version = '';
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ImportGitWorkflowTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.version = m[Vocabulary.version_DP];
    if (m[Vocabulary.url_OP] == null) {
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      this.url = UrlBase.createFromJson(m[Vocabulary.url_OP]) as UrlBase;
    }
  }

  static createFromJson(m: Record<string, any>): ImportGitWorkflowTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ImportGitWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as ImportGitWorkflowTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ImportGitWorkflowTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ImportGitWorkflowTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ImportGitWorkflowTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.url_OP] = this.url === null ? null : this.url.toJson();
    m[Vocabulary.version_DP] = this.version;
    return m;
  }

}

export class PatchRecordListAddBase extends PatchRecordTypeBase {
  value!: TypedValueBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecordListAdd_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.value_OP] == null) {
      this.value = [];
    } else {
      this.value = [];
      for (const o of m[Vocabulary.value_OP]) {
        this.value.push(TypedValueBase.createFromJson(o) as TypedValueBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordListAddBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecordListAdd_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordListAddBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecordListAdd in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecordListAdd_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecordListAdd_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_OP] = this.value.map((x: any) => x.toJson());
    return m;
  }

}

export class ReferenceRelationBase extends RelationBase {
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ReferenceRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): ReferenceRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ReferenceRelation_CLASS) {
      return createFromRegistry(kind, m) as ReferenceRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class ReferenceRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ReferenceRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ReferenceRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    return m;
  }

}

export class RProxyBase extends SciObjectBase {
  name!: string;
  targetUrl!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.targetUrl = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RProxy_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.targetUrl = m[Vocabulary.targetUrl_DP];
  }

  static createFromJson(m: Record<string, any>): RProxyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RProxy_CLASS) {
      return createFromRegistry(kind, m) as RProxyBase;
    }
    throw new Error("bad kind: " + kind + " for class RProxy in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RProxy_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RProxy_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.targetUrl_DP] = this.targetUrl;
    return m;
  }

}

export class OperatorSpecBase extends SciObjectBase {
  ontologyUri!: string;
  ontologyVersion!: string;
  inputSpecs!: OperatorInputSpecBase[];
  outputSpecs!: OperatorOutputSpecBase[];
  outputSpecsV2!: OperatorOutputSpecBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.ontologyUri = '';
      this.ontologyVersion = '';
      this.inputSpecs = [];
      this.outputSpecs = [];
      this.outputSpecsV2 = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.ontologyUri = m[Vocabulary.ontologyUri_DP];
    this.ontologyVersion = m[Vocabulary.ontologyVersion_DP];
    if (m[Vocabulary.inputSpecs_OP] == null) {
      this.inputSpecs = [];
    } else {
      this.inputSpecs = [];
      for (const o of m[Vocabulary.inputSpecs_OP]) {
        this.inputSpecs.push(OperatorInputSpecBase.createFromJson(o) as OperatorInputSpecBase);
      }
    }
    if (m[Vocabulary.outputSpecs_OP] == null) {
      this.outputSpecs = [];
    } else {
      this.outputSpecs = [];
      for (const o of m[Vocabulary.outputSpecs_OP]) {
        this.outputSpecs.push(OperatorOutputSpecBase.createFromJson(o) as OperatorOutputSpecBase);
      }
    }
    if (m[Vocabulary.outputSpecsV2_OP] == null) {
      this.outputSpecsV2 = [];
    } else {
      this.outputSpecsV2 = [];
      for (const o of m[Vocabulary.outputSpecsV2_OP]) {
        this.outputSpecsV2.push(OperatorOutputSpecBase.createFromJson(o) as OperatorOutputSpecBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): OperatorSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.ontologyUri_DP] = this.ontologyUri;
    m[Vocabulary.ontologyVersion_DP] = this.ontologyVersion;
    m[Vocabulary.inputSpecs_OP] = this.inputSpecs.map((x: any) => x.toJson());
    m[Vocabulary.outputSpecs_OP] = this.outputSpecs.map((x: any) => x.toJson());
    m[Vocabulary.outputSpecsV2_OP] = this.outputSpecsV2.map((x: any) => x.toJson());
    return m;
  }

}

export class PairBase extends SciObjectBase {
  key!: string;
  value!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.key = '';
      this.value = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Pair_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.key = m[Vocabulary.key_DP];
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): PairBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Pair_CLASS) {
      return createFromRegistry(kind, m) as PairBase;
    }
    throw new Error("bad kind: " + kind + " for class Pair in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Pair_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Pair_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.key_DP] = this.key;
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class InMemoryRelationBase extends RelationBase {
  inMemoryTable!: TableBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.inMemoryTable = createFromRegistry(Vocabulary.Table_CLASS, undefined) as TableBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.InMemoryRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.inMemoryTable_OP] == null) {
      this.inMemoryTable = createFromRegistry(Vocabulary.Table_CLASS, undefined) as TableBase;
    } else {
      this.inMemoryTable = TableBase.createFromJson(m[Vocabulary.inMemoryTable_OP]) as TableBase;
    }
  }

  static createFromJson(m: Record<string, any>): InMemoryRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.InMemoryRelation_CLASS) {
      return createFromRegistry(kind, m) as InMemoryRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class InMemoryRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.InMemoryRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.InMemoryRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.inMemoryTable_OP] = this.inMemoryTable === null ? null : this.inMemoryTable.toJson();
    return m;
  }

}

export class PatchRecordListClearBase extends PatchRecordTypeBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecordListClear_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordListClearBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecordListClear_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordListClearBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecordListClear in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecordListClear_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecordListClear_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PairwiseRelationBase extends RelationBase {
  rowAttributes!: string[];
  colAttributes!: string[];
  labelAttributes!: string[];
  colorAttributes!: string[];
  xAttribute!: string;
  yAttribute!: string;
  errorAttribute!: string;
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.rowAttributes = [];
      this.colAttributes = [];
      this.labelAttributes = [];
      this.colorAttributes = [];
      this.xAttribute = '';
      this.yAttribute = '';
      this.errorAttribute = '';
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PairwiseRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.rowAttributes_DP] == null) {
      this.rowAttributes = [];
    } else {
      this.rowAttributes = m[Vocabulary.rowAttributes_DP];
    }
    if (m[Vocabulary.colAttributes_DP] == null) {
      this.colAttributes = [];
    } else {
      this.colAttributes = m[Vocabulary.colAttributes_DP];
    }
    if (m[Vocabulary.labelAttributes_DP] == null) {
      this.labelAttributes = [];
    } else {
      this.labelAttributes = m[Vocabulary.labelAttributes_DP];
    }
    if (m[Vocabulary.colorAttributes_DP] == null) {
      this.colorAttributes = [];
    } else {
      this.colorAttributes = m[Vocabulary.colorAttributes_DP];
    }
    this.xAttribute = m[Vocabulary.xAttribute_DP];
    this.yAttribute = m[Vocabulary.yAttribute_DP];
    this.errorAttribute = m[Vocabulary.errorAttribute_DP];
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): PairwiseRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PairwiseRelation_CLASS) {
      return createFromRegistry(kind, m) as PairwiseRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class PairwiseRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PairwiseRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PairwiseRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.rowAttributes_DP] = this.rowAttributes;
    m[Vocabulary.colAttributes_DP] = this.colAttributes;
    m[Vocabulary.labelAttributes_DP] = this.labelAttributes;
    m[Vocabulary.colorAttributes_DP] = this.colorAttributes;
    m[Vocabulary.xAttribute_DP] = this.xAttribute;
    m[Vocabulary.yAttribute_DP] = this.yAttribute;
    m[Vocabulary.errorAttribute_DP] = this.errorAttribute;
    return m;
  }

}

export class RunProfileBase extends ProfileBase {
  memory!: number;
  kernelMemory!: number;
  blkioWeight!: number;
  pidsLimit!: number;
  ulimits_nofile!: number;
  timeout!: number;
  storageSize!: string;
  cpusetCpus!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.memory = 0;
      this.kernelMemory = 0;
      this.blkioWeight = 0;
      this.pidsLimit = 0;
      this.ulimits_nofile = 0;
      this.timeout = 0;
      this.storageSize = '';
      this.cpusetCpus = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RunProfile_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.memory = m[Vocabulary.memory_DP];
    this.kernelMemory = m[Vocabulary.kernelMemory_DP];
    this.blkioWeight = m[Vocabulary.blkioWeight_DP];
    this.pidsLimit = m[Vocabulary.pidsLimit_DP];
    this.ulimits_nofile = m[Vocabulary.ulimits_nofile_DP];
    this.timeout = m[Vocabulary.timeout_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
    this.cpusetCpus = m[Vocabulary.cpusetCpus_DP];
  }

  static createFromJson(m: Record<string, any>): RunProfileBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RunProfile_CLASS) {
      return createFromRegistry(kind, m) as RunProfileBase;
    }
    throw new Error("bad kind: " + kind + " for class RunProfile in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RunProfile_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RunProfile_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.memory_DP] = this.memory;
    m[Vocabulary.kernelMemory_DP] = this.kernelMemory;
    m[Vocabulary.blkioWeight_DP] = this.blkioWeight;
    m[Vocabulary.pidsLimit_DP] = this.pidsLimit;
    m[Vocabulary.ulimits_nofile_DP] = this.ulimits_nofile;
    m[Vocabulary.timeout_DP] = this.timeout;
    m[Vocabulary.storageSize_DP] = this.storageSize;
    m[Vocabulary.cpusetCpus_DP] = this.cpusetCpus;
    return m;
  }

}

export class CpuTimeProfileBase extends ProfileBase {
  cpuTime!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.cpuTime = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CpuTimeProfile_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.cpuTime = m[Vocabulary.cpuTime_DP];
  }

  static createFromJson(m: Record<string, any>): CpuTimeProfileBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CpuTimeProfile_CLASS) {
      return createFromRegistry(kind, m) as CpuTimeProfileBase;
    }
    throw new Error("bad kind: " + kind + " for class CpuTimeProfile in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CpuTimeProfile_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CpuTimeProfile_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.cpuTime_DP] = this.cpuTime;
    return m;
  }

}

export class AxisSettingsBase extends BaseObject {
  meta!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.meta = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.AxisSettings_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): AxisSettingsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.AxisSettings_CLASS) {
      return createFromRegistry(kind, m) as AxisSettingsBase;
    }
    throw new Error("bad kind: " + kind + " for class AxisSettings in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.AxisSettings_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.AxisSettings_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    return m;
  }

}

export class MappingFilterBase extends BaseObject {
  name!: string;
  description!: string;
  isRequired!: boolean;
  namedFilter!: NamedFilterBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.description = '';
      this.isRequired = true;
      this.namedFilter = createFromRegistry(Vocabulary.NamedFilter_CLASS, undefined) as NamedFilterBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.MappingFilter_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.description = m[Vocabulary.description_DP];
    this.isRequired = m[Vocabulary.isRequired_DP];
    if (m[Vocabulary.namedFilter_OP] == null) {
      this.namedFilter = createFromRegistry(Vocabulary.NamedFilter_CLASS, undefined) as NamedFilterBase;
    } else {
      this.namedFilter = NamedFilterBase.createFromJson(m[Vocabulary.namedFilter_OP]) as NamedFilterBase;
    }
  }

  static createFromJson(m: Record<string, any>): MappingFilterBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.MappingFilter_CLASS) {
      return createFromRegistry(kind, m) as MappingFilterBase;
    }
    throw new Error("bad kind: " + kind + " for class MappingFilter in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.MappingFilter_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.MappingFilter_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.description_DP] = this.description;
    m[Vocabulary.namedFilter_OP] = this.namedFilter === null ? null : this.namedFilter.toJson();
    m[Vocabulary.isRequired_DP] = this.isRequired;
    return m;
  }

}

export class ChartBarBase extends ChartBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ChartBar_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ChartBarBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ChartBar_CLASS) {
      return createFromRegistry(kind, m) as ChartBarBase;
    }
    throw new Error("bad kind: " + kind + " for class ChartBar in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ChartBar_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ChartBar_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class FolderDocumentBase extends ProjectDocumentBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FolderDocument_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): FolderDocumentBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FolderDocument_CLASS) {
      return createFromRegistry(kind, m) as FolderDocumentBase;
    }
    throw new Error("bad kind: " + kind + " for class FolderDocument in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FolderDocument_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FolderDocument_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class LockBase extends PersistentObjectBase {
  name!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Lock_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
  }

  static createFromJson(m: Record<string, any>): LockBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Lock_CLASS) {
      return createFromRegistry(kind, m) as LockBase;
    }
    throw new Error("bad kind: " + kind + " for class Lock in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Lock_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Lock_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    return m;
  }

}

export class WorkerBase extends SciObjectBase {
  status!: string;
  name!: string;
  uri!: string;
  priority!: number;
  nCPU!: number;
  nThread!: number;
  memory!: number;
  nAvailableThread!: number;
  availableMemory!: number;
  availableTaskTypes!: string[];
  taskIds!: string[];
  lastDateActivity!: string;
  heartBeat!: number;
  lastHeartBeat!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.status = '';
      this.name = '';
      this.uri = '';
      this.priority = 0.0;
      this.nCPU = 0;
      this.nThread = 0;
      this.memory = 0.0;
      this.nAvailableThread = 0;
      this.availableMemory = 0.0;
      this.availableTaskTypes = [];
      this.taskIds = [];
      this.lastDateActivity = '';
      this.heartBeat = 0;
      this.lastHeartBeat = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Worker_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.status = m[Vocabulary.status_DP];
    this.name = m[Vocabulary.name_DP];
    this.uri = m[Vocabulary.uri_DP];
    this.priority = m[Vocabulary.priority_DP];
    this.nCPU = m[Vocabulary.nCPU_DP];
    this.nThread = m[Vocabulary.nThread_DP];
    this.memory = m[Vocabulary.memory_DP];
    this.nAvailableThread = m[Vocabulary.nAvailableThread_DP];
    this.availableMemory = m[Vocabulary.availableMemory_DP];
    if (m[Vocabulary.availableTaskTypes_DP] == null) {
      this.availableTaskTypes = [];
    } else {
      this.availableTaskTypes = m[Vocabulary.availableTaskTypes_DP];
    }
    if (m[Vocabulary.taskIds_DP] == null) {
      this.taskIds = [];
    } else {
      this.taskIds = m[Vocabulary.taskIds_DP];
    }
    this.lastDateActivity = m[Vocabulary.lastDateActivity_DP];
    this.heartBeat = m[Vocabulary.heartBeat_DP];
    this.lastHeartBeat = m[Vocabulary.lastHeartBeat_DP];
  }

  static createFromJson(m: Record<string, any>): WorkerBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Worker_CLASS) {
      return createFromRegistry(kind, m) as WorkerBase;
    }
    throw new Error("bad kind: " + kind + " for class Worker in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Worker_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Worker_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.status_DP] = this.status;
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.uri_DP] = this.uri;
    m[Vocabulary.priority_DP] = this.priority;
    m[Vocabulary.nCPU_DP] = this.nCPU;
    m[Vocabulary.nThread_DP] = this.nThread;
    m[Vocabulary.memory_DP] = this.memory;
    m[Vocabulary.nAvailableThread_DP] = this.nAvailableThread;
    m[Vocabulary.availableMemory_DP] = this.availableMemory;
    m[Vocabulary.availableTaskTypes_DP] = this.availableTaskTypes;
    m[Vocabulary.taskIds_DP] = this.taskIds;
    m[Vocabulary.lastDateActivity_DP] = this.lastDateActivity;
    m[Vocabulary.heartBeat_DP] = this.heartBeat;
    m[Vocabulary.lastHeartBeat_DP] = this.lastHeartBeat;
    return m;
  }

}

export class ImportGitDatasetTaskBase extends ProjectTaskBase {
  version!: string;
  gitToken!: string;
  schemaId!: string;
  url!: UrlBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.version = '';
      this.gitToken = '';
      this.schemaId = '';
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ImportGitDatasetTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.version = m[Vocabulary.version_DP];
    this.gitToken = m[Vocabulary.gitToken_DP];
    this.schemaId = m[Vocabulary.schemaId_DP];
    if (m[Vocabulary.url_OP] == null) {
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      this.url = UrlBase.createFromJson(m[Vocabulary.url_OP]) as UrlBase;
    }
  }

  static createFromJson(m: Record<string, any>): ImportGitDatasetTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ImportGitDatasetTask_CLASS) {
      return createFromRegistry(kind, m) as ImportGitDatasetTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ImportGitDatasetTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ImportGitDatasetTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ImportGitDatasetTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.url_OP] = this.url === null ? null : this.url.toJson();
    m[Vocabulary.version_DP] = this.version;
    m[Vocabulary.gitToken_DP] = this.gitToken;
    m[Vocabulary.schemaId_DP] = this.schemaId;
    return m;
  }

}

export class AceBase extends SciObjectBase {
  principals!: PrincipalBase[];
  privileges!: PrivilegeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.principals = [];
      this.privileges = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Ace_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.principals_OP] == null) {
      this.principals = [];
    } else {
      this.principals = [];
      for (const o of m[Vocabulary.principals_OP]) {
        this.principals.push(PrincipalBase.createFromJson(o) as PrincipalBase);
      }
    }
    if (m[Vocabulary.privileges_OP] == null) {
      this.privileges = [];
    } else {
      this.privileges = [];
      for (const o of m[Vocabulary.privileges_OP]) {
        this.privileges.push(PrivilegeBase.createFromJson(o) as PrivilegeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): AceBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Ace_CLASS) {
      return createFromRegistry(kind, m) as AceBase;
    }
    throw new Error("bad kind: " + kind + " for class Ace in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Ace_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Ace_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.principals_OP] = this.principals.map((x: any) => x.toJson());
    m[Vocabulary.privileges_OP] = this.privileges.map((x: any) => x.toJson());
    return m;
  }

}

export class InStepBase extends RelationStepBase {
  groupPortPosition!: PointBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.groupPortPosition = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.InStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.groupPortPosition_OP] == null) {
      this.groupPortPosition = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.groupPortPosition = PointBase.createFromJson(m[Vocabulary.groupPortPosition_OP]) as PointBase;
    }
  }

  static createFromJson(m: Record<string, any>): InStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.InStep_CLASS) {
      return createFromRegistry(kind, m) as InStepBase;
    }
    throw new Error("bad kind: " + kind + " for class InStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.InStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.InStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.groupPortPosition_OP] = this.groupPortPosition === null ? null : this.groupPortPosition.toJson();
    return m;
  }

}

export class LabelsBase extends SciObjectBase {
  factors!: FactorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.factors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Labels_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): LabelsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Labels_CLASS) {
      return createFromRegistry(kind, m) as LabelsBase;
    }
    throw new Error("bad kind: " + kind + " for class Labels in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Labels_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Labels_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    return m;
  }

}

export class RenvInstalledLibraryBase extends RLibraryBase {
  path!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.path = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RenvInstalledLibrary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.path = m[Vocabulary.path_DP];
  }

  static createFromJson(m: Record<string, any>): RenvInstalledLibraryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RenvInstalledLibrary_CLASS) {
      return createFromRegistry(kind, m) as RenvInstalledLibraryBase;
    }
    throw new Error("bad kind: " + kind + " for class RenvInstalledLibrary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RenvInstalledLibrary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RenvInstalledLibrary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.path_DP] = this.path;
    return m;
  }

}

export class OperatorSettingsBase extends SciObjectBase {
  namespace!: string;
  operatorRef!: OperatorRefBase;
  environment!: PairBase[];
  operatorModel!: OperatorModelBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.namespace = '';
      this.operatorRef = createFromRegistry(Vocabulary.OperatorRef_CLASS, undefined) as OperatorRefBase;
      this.environment = [];
      this.operatorModel = createFromRegistry(Vocabulary.OperatorModel_CLASS, undefined) as OperatorModelBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorSettings_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.namespace = m[Vocabulary.namespace_DP];
    if (m[Vocabulary.operatorRef_OP] == null) {
      this.operatorRef = createFromRegistry(Vocabulary.OperatorRef_CLASS, undefined) as OperatorRefBase;
    } else {
      this.operatorRef = OperatorRefBase.createFromJson(m[Vocabulary.operatorRef_OP]) as OperatorRefBase;
    }
    if (m[Vocabulary.environment_OP] == null) {
      this.environment = [];
    } else {
      this.environment = [];
      for (const o of m[Vocabulary.environment_OP]) {
        this.environment.push(PairBase.createFromJson(o) as PairBase);
      }
    }
    if (m[Vocabulary.operatorModel_OP] == null) {
      this.operatorModel = createFromRegistry(Vocabulary.OperatorModel_CLASS, undefined) as OperatorModelBase;
    } else {
      this.operatorModel = OperatorModelBase.createFromJson(m[Vocabulary.operatorModel_OP]) as OperatorModelBase;
    }
  }

  static createFromJson(m: Record<string, any>): OperatorSettingsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorSettings_CLASS) {
      return createFromRegistry(kind, m) as OperatorSettingsBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorSettings in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorSettings_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorSettings_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.namespace_DP] = this.namespace;
    m[Vocabulary.operatorRef_OP] = this.operatorRef === null ? null : this.operatorRef.toJson();
    m[Vocabulary.environment_OP] = this.environment.map((x: any) => x.toJson());
    m[Vocabulary.operatorModel_OP] = this.operatorModel === null ? null : this.operatorModel.toJson();
    return m;
  }

}

export class SchemaBase extends ProjectDocumentBase {
  nRows!: number;
  dataDirectory!: string;
  size!: number;
  storageSize!: number;
  columns!: ColumnSchemaBase[];
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.nRows = 0;
      this.dataDirectory = '';
      this.size = 0;
      this.storageSize = 0.0;
      this.columns = [];
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Schema_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.nRows = m[Vocabulary.nRows_DP];
    this.dataDirectory = m[Vocabulary.dataDirectory_DP];
    this.size = m[Vocabulary.size_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
    if (m[Vocabulary.columns_OP] == null) {
      this.columns = [];
    } else {
      this.columns = [];
      for (const o of m[Vocabulary.columns_OP]) {
        this.columns.push(ColumnSchemaBase.createFromJson(o) as ColumnSchemaBase);
      }
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): SchemaBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Schema_CLASS) {
      return createFromRegistry(kind, m) as SchemaBase;
    }
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as SchemaBase;
    }
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as SchemaBase;
    }
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as SchemaBase;
    }
    throw new Error("bad kind: " + kind + " for class Schema in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Schema_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Schema_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.nRows_DP] = this.nRows;
    m[Vocabulary.columns_OP] = this.columns.map((x: any) => x.toJson());
    m[Vocabulary.dataDirectory_DP] = this.dataDirectory;
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.storageSize_DP] = this.storageSize;
    return m;
  }

}

export class CubeQueryTableSchemaBase extends SchemaBase {
  queryHash!: string;
  queryTableType!: string;
  query!: CubeQueryBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.queryHash = '';
      this.queryTableType = '';
      this.query = createFromRegistry(Vocabulary.CubeQuery_CLASS, undefined) as CubeQueryBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CubeQueryTableSchema_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.queryHash = m[Vocabulary.queryHash_DP];
    this.queryTableType = m[Vocabulary.queryTableType_DP];
    if (m[Vocabulary.query_OP] == null) {
      this.query = createFromRegistry(Vocabulary.CubeQuery_CLASS, undefined) as CubeQueryBase;
    } else {
      this.query = CubeQueryBase.createFromJson(m[Vocabulary.query_OP]) as CubeQueryBase;
    }
  }

  static createFromJson(m: Record<string, any>): CubeQueryTableSchemaBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CubeQueryTableSchema_CLASS) {
      return createFromRegistry(kind, m) as CubeQueryTableSchemaBase;
    }
    throw new Error("bad kind: " + kind + " for class CubeQueryTableSchema in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CubeQueryTableSchema_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CubeQueryTableSchema_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.queryHash_DP] = this.queryHash;
    m[Vocabulary.queryTableType_DP] = this.queryTableType;
    m[Vocabulary.query_OP] = this.query === null ? null : this.query.toJson();
    return m;
  }

}

export class CategoryPaletteBase extends PaletteBase {
  colorList!: ColorListBase;
  stringColorElements!: StringColorElementBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.colorList = createFromRegistry(Vocabulary.ColorList_CLASS, undefined) as ColorListBase;
      this.stringColorElements = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CategoryPalette_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.colorList_OP] == null) {
      this.colorList = createFromRegistry(Vocabulary.ColorList_CLASS, undefined) as ColorListBase;
    } else {
      this.colorList = ColorListBase.createFromJson(m[Vocabulary.colorList_OP]) as ColorListBase;
    }
    if (m[Vocabulary.stringColorElements_OP] == null) {
      this.stringColorElements = [];
    } else {
      this.stringColorElements = [];
      for (const o of m[Vocabulary.stringColorElements_OP]) {
        this.stringColorElements.push(StringColorElementBase.createFromJson(o) as StringColorElementBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): CategoryPaletteBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CategoryPalette_CLASS) {
      return createFromRegistry(kind, m) as CategoryPaletteBase;
    }
    throw new Error("bad kind: " + kind + " for class CategoryPalette in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CategoryPalette_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CategoryPalette_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.colorList_OP] = this.colorList === null ? null : this.colorList.toJson();
    m[Vocabulary.stringColorElements_OP] = this.stringColorElements.map((x: any) => x.toJson());
    return m;
  }

}

export class PatchRecordListInsertBase extends PatchRecordTypeBase {
  index!: number;
  value!: TypedValueBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.index = 0;
      this.value = createFromRegistry(Vocabulary.TypedValue_CLASS, undefined) as TypedValueBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecordListInsert_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.index = m[Vocabulary.index_DP];
    if (m[Vocabulary.value_OP] == null) {
      this.value = createFromRegistry(Vocabulary.TypedValue_CLASS, undefined) as TypedValueBase;
    } else {
      this.value = TypedValueBase.createFromJson(m[Vocabulary.value_OP]) as TypedValueBase;
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordListInsertBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecordListInsert_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordListInsertBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecordListInsert in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecordListInsert_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecordListInsert_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.index_DP] = this.index;
    m[Vocabulary.value_OP] = this.value === null ? null : this.value.toJson();
    return m;
  }

}

export class PatchRecordSetBase extends PatchRecordTypeBase {
  value!: TypedValueBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = createFromRegistry(Vocabulary.TypedValue_CLASS, undefined) as TypedValueBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PatchRecordSet_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.value_OP] == null) {
      this.value = createFromRegistry(Vocabulary.TypedValue_CLASS, undefined) as TypedValueBase;
    } else {
      this.value = TypedValueBase.createFromJson(m[Vocabulary.value_OP]) as TypedValueBase;
    }
  }

  static createFromJson(m: Record<string, any>): PatchRecordSetBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PatchRecordSet_CLASS) {
      return createFromRegistry(kind, m) as PatchRecordSetBase;
    }
    throw new Error("bad kind: " + kind + " for class PatchRecordSet in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PatchRecordSet_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PatchRecordSet_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_OP] = this.value === null ? null : this.value.toJson();
    return m;
  }

}

export class TableSummaryBase extends SciObjectBase {
  n!: number;
  size!: number;
  nr!: number;
  nc!: number;
  storageSize!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.n = 0;
      this.size = 0;
      this.nr = 0;
      this.nc = 0;
      this.storageSize = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableSummary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.n = m[Vocabulary.n_DP];
    this.size = m[Vocabulary.size_DP];
    this.nr = m[Vocabulary.nr_DP];
    this.nc = m[Vocabulary.nc_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
  }

  static createFromJson(m: Record<string, any>): TableSummaryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableSummary_CLASS) {
      return createFromRegistry(kind, m) as TableSummaryBase;
    }
    throw new Error("bad kind: " + kind + " for class TableSummary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableSummary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableSummary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.n_DP] = this.n;
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.nr_DP] = this.nr;
    m[Vocabulary.nc_DP] = this.nc;
    m[Vocabulary.storageSize_DP] = this.storageSize;
    return m;
  }

}

export class PointBase extends SciObjectBase {
  x!: number;
  y!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.x = 0.0;
      this.y = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Point_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.x = m[Vocabulary.x_DP];
    this.y = m[Vocabulary.y_DP];
  }

  static createFromJson(m: Record<string, any>): PointBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Point_CLASS) {
      return createFromRegistry(kind, m) as PointBase;
    }
    throw new Error("bad kind: " + kind + " for class Point in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Point_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Point_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.x_DP] = this.x;
    m[Vocabulary.y_DP] = this.y;
    return m;
  }

}

export class ColumnSchemaBase extends IdObjectBase {
  name!: string;
  type!: string;
  nRows!: number;
  size!: number;
  storageSize!: number;
  metaData!: ColumnSchemaMetaDataBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.type = '';
      this.nRows = 0;
      this.size = 0;
      this.storageSize = 0.0;
      this.metaData = createFromRegistry(Vocabulary.ColumnSchemaMetaData_CLASS, undefined) as ColumnSchemaMetaDataBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ColumnSchema_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.type = m[Vocabulary.type_DP];
    this.nRows = m[Vocabulary.nRows_DP];
    this.size = m[Vocabulary.size_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
    if (m[Vocabulary.metaData_OP] == null) {
      this.metaData = createFromRegistry(Vocabulary.ColumnSchemaMetaData_CLASS, undefined) as ColumnSchemaMetaDataBase;
    } else {
      this.metaData = ColumnSchemaMetaDataBase.createFromJson(m[Vocabulary.metaData_OP]) as ColumnSchemaMetaDataBase;
    }
  }

  static createFromJson(m: Record<string, any>): ColumnSchemaBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ColumnSchema_CLASS) {
      return createFromRegistry(kind, m) as ColumnSchemaBase;
    }
    if (kind === Vocabulary.Column_CLASS) {
      return createFromRegistry(kind, m) as ColumnSchemaBase;
    }
    throw new Error("bad kind: " + kind + " for class ColumnSchema in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ColumnSchema_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ColumnSchema_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.type_DP] = this.type;
    m[Vocabulary.nRows_DP] = this.nRows;
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.metaData_OP] = this.metaData === null ? null : this.metaData.toJson();
    m[Vocabulary.storageSize_DP] = this.storageSize;
    return m;
  }

}

export class ColumnBase extends ColumnSchemaBase {
  values!: any;
  cValues!: CValuesBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.values = null;
      this.cValues = createFromRegistry(Vocabulary.CValues_CLASS, undefined) as CValuesBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Column_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.values = m[Vocabulary.values_DP];
    if (m[Vocabulary.cValues_OP] == null) {
      this.cValues = createFromRegistry(Vocabulary.CValues_CLASS, undefined) as CValuesBase;
    } else {
      this.cValues = CValuesBase.createFromJson(m[Vocabulary.cValues_OP]) as CValuesBase;
    }
  }

  static createFromJson(m: Record<string, any>): ColumnBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Column_CLASS) {
      return createFromRegistry(kind, m) as ColumnBase;
    }
    throw new Error("bad kind: " + kind + " for class Column in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Column_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Column_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.cValues_OP] = this.cValues === null ? null : this.cValues.toJson();
    m[Vocabulary.values_DP] = this.values;
    return m;
  }

}

export class SummaryBase extends SciObjectBase {
  tableSummary!: TableSummaryBase;
  computedTableSummary!: TableSummaryBase;
  queryTableSummary!: TableSummaryBase;
  taskSummary!: TaskSummaryBase;
  fileSummary!: FileSummaryBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.tableSummary = createFromRegistry(Vocabulary.TableSummary_CLASS, undefined) as TableSummaryBase;
      this.computedTableSummary = createFromRegistry(Vocabulary.TableSummary_CLASS, undefined) as TableSummaryBase;
      this.queryTableSummary = createFromRegistry(Vocabulary.TableSummary_CLASS, undefined) as TableSummaryBase;
      this.taskSummary = createFromRegistry(Vocabulary.TaskSummary_CLASS, undefined) as TaskSummaryBase;
      this.fileSummary = createFromRegistry(Vocabulary.FileSummary_CLASS, undefined) as FileSummaryBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Summary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.tableSummary_OP] == null) {
      this.tableSummary = createFromRegistry(Vocabulary.TableSummary_CLASS, undefined) as TableSummaryBase;
    } else {
      this.tableSummary = TableSummaryBase.createFromJson(m[Vocabulary.tableSummary_OP]) as TableSummaryBase;
    }
    if (m[Vocabulary.computedTableSummary_OP] == null) {
      this.computedTableSummary = createFromRegistry(Vocabulary.TableSummary_CLASS, undefined) as TableSummaryBase;
    } else {
      this.computedTableSummary = TableSummaryBase.createFromJson(m[Vocabulary.computedTableSummary_OP]) as TableSummaryBase;
    }
    if (m[Vocabulary.queryTableSummary_OP] == null) {
      this.queryTableSummary = createFromRegistry(Vocabulary.TableSummary_CLASS, undefined) as TableSummaryBase;
    } else {
      this.queryTableSummary = TableSummaryBase.createFromJson(m[Vocabulary.queryTableSummary_OP]) as TableSummaryBase;
    }
    if (m[Vocabulary.taskSummary_OP] == null) {
      this.taskSummary = createFromRegistry(Vocabulary.TaskSummary_CLASS, undefined) as TaskSummaryBase;
    } else {
      this.taskSummary = TaskSummaryBase.createFromJson(m[Vocabulary.taskSummary_OP]) as TaskSummaryBase;
    }
    if (m[Vocabulary.fileSummary_OP] == null) {
      this.fileSummary = createFromRegistry(Vocabulary.FileSummary_CLASS, undefined) as FileSummaryBase;
    } else {
      this.fileSummary = FileSummaryBase.createFromJson(m[Vocabulary.fileSummary_OP]) as FileSummaryBase;
    }
  }

  static createFromJson(m: Record<string, any>): SummaryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Summary_CLASS) {
      return createFromRegistry(kind, m) as SummaryBase;
    }
    throw new Error("bad kind: " + kind + " for class Summary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Summary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Summary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.tableSummary_OP] = this.tableSummary === null ? null : this.tableSummary.toJson();
    m[Vocabulary.computedTableSummary_OP] = this.computedTableSummary === null ? null : this.computedTableSummary.toJson();
    m[Vocabulary.queryTableSummary_OP] = this.queryTableSummary === null ? null : this.queryTableSummary.toJson();
    m[Vocabulary.taskSummary_OP] = this.taskSummary === null ? null : this.taskSummary.toJson();
    m[Vocabulary.fileSummary_OP] = this.fileSummary === null ? null : this.fileSummary.toJson();
    return m;
  }

}

export class TaskStateEventBase extends TaskEventBase {
  state!: StateBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.state = createFromRegistry(Vocabulary.State_CLASS, undefined) as StateBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaskStateEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.state_OP] == null) {
      this.state = createFromRegistry(Vocabulary.State_CLASS, undefined) as StateBase;
    } else {
      this.state = StateBase.createFromJson(m[Vocabulary.state_OP]) as StateBase;
    }
  }

  static createFromJson(m: Record<string, any>): TaskStateEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaskStateEvent_CLASS) {
      return createFromRegistry(kind, m) as TaskStateEventBase;
    }
    throw new Error("bad kind: " + kind + " for class TaskStateEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaskStateEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaskStateEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.state_OP] = this.state === null ? null : this.state.toJson();
    return m;
  }

}

export class WebAppOperatorBase extends GitOperatorBase {
  isViewOnly!: boolean;
  entryType!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.isViewOnly = true;
      this.entryType = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.WebAppOperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.isViewOnly = m[Vocabulary.isViewOnly_DP];
    this.entryType = m[Vocabulary.entryType_DP];
  }

  static createFromJson(m: Record<string, any>): WebAppOperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.WebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as WebAppOperatorBase;
    }
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as WebAppOperatorBase;
    }
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as WebAppOperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class WebAppOperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.WebAppOperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.WebAppOperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.isViewOnly_DP] = this.isViewOnly;
    m[Vocabulary.entryType_DP] = this.entryType;
    return m;
  }

}

export class ShinyOperatorBase extends WebAppOperatorBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ShinyOperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ShinyOperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ShinyOperator_CLASS) {
      return createFromRegistry(kind, m) as ShinyOperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class ShinyOperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ShinyOperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ShinyOperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ErrorsBase extends SciObjectBase {
  factors!: FactorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.factors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Errors_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): ErrorsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Errors_CLASS) {
      return createFromRegistry(kind, m) as ErrorsBase;
    }
    throw new Error("bad kind: " + kind + " for class Errors in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Errors_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Errors_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    return m;
  }

}

export class GlTaskBase extends TaskBase {
  split!: number;
  xCellResolution!: number;
  yCellResolution!: number;
  layer!: number;
  cubeQueryTask!: CubeQueryTaskBase;
  palettes!: PaletteBase[];
  range!: RectangleBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.split = 0;
      this.xCellResolution = 0.0;
      this.yCellResolution = 0.0;
      this.layer = 0;
      this.cubeQueryTask = createFromRegistry(Vocabulary.CubeQueryTask_CLASS, undefined) as CubeQueryTaskBase;
      this.palettes = [];
      this.range = createFromRegistry(Vocabulary.Rectangle_CLASS, undefined) as RectangleBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GlTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.split = m[Vocabulary.split_DP];
    this.xCellResolution = m[Vocabulary.xCellResolution_DP];
    this.yCellResolution = m[Vocabulary.yCellResolution_DP];
    this.layer = m[Vocabulary.layer_DP];
    if (m[Vocabulary.cubeQueryTask_OP] == null) {
      this.cubeQueryTask = createFromRegistry(Vocabulary.CubeQueryTask_CLASS, undefined) as CubeQueryTaskBase;
    } else {
      this.cubeQueryTask = CubeQueryTaskBase.createFromJson(m[Vocabulary.cubeQueryTask_OP]) as CubeQueryTaskBase;
    }
    if (m[Vocabulary.palettes_OP] == null) {
      this.palettes = [];
    } else {
      this.palettes = [];
      for (const o of m[Vocabulary.palettes_OP]) {
        this.palettes.push(PaletteBase.createFromJson(o) as PaletteBase);
      }
    }
    if (m[Vocabulary.range_OP] == null) {
      this.range = createFromRegistry(Vocabulary.Rectangle_CLASS, undefined) as RectangleBase;
    } else {
      this.range = RectangleBase.createFromJson(m[Vocabulary.range_OP]) as RectangleBase;
    }
  }

  static createFromJson(m: Record<string, any>): GlTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GlTask_CLASS) {
      return createFromRegistry(kind, m) as GlTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class GlTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GlTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GlTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.cubeQueryTask_OP] = this.cubeQueryTask === null ? null : this.cubeQueryTask.toJson();
    m[Vocabulary.palettes_OP] = this.palettes.map((x: any) => x.toJson());
    m[Vocabulary.split_DP] = this.split;
    m[Vocabulary.xCellResolution_DP] = this.xCellResolution;
    m[Vocabulary.yCellResolution_DP] = this.yCellResolution;
    m[Vocabulary.range_OP] = this.range === null ? null : this.range.toJson();
    m[Vocabulary.layer_DP] = this.layer;
    return m;
  }

}

export class FailedStateBase extends StateBase {
  error!: string;
  reason!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.error = '';
      this.reason = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FailedState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.error = m[Vocabulary.error_DP];
    this.reason = m[Vocabulary.reason_DP];
  }

  static createFromJson(m: Record<string, any>): FailedStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FailedState_CLASS) {
      return createFromRegistry(kind, m) as FailedStateBase;
    }
    throw new Error("bad kind: " + kind + " for class FailedState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FailedState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FailedState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.error_DP] = this.error;
    m[Vocabulary.reason_DP] = this.reason;
    return m;
  }

}

export class CanceledStateBase extends StateBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CanceledState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): CanceledStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CanceledState_CLASS) {
      return createFromRegistry(kind, m) as CanceledStateBase;
    }
    throw new Error("bad kind: " + kind + " for class CanceledState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CanceledState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CanceledState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class RunWorkflowTaskBase extends ProjectTaskBase {
  workflowId!: string;
  workflowRev!: string;
  stepsToReset!: string[];
  stepsToRun!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.workflowId = '';
      this.workflowRev = '';
      this.stepsToReset = [];
      this.stepsToRun = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RunWorkflowTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.workflowId = m[Vocabulary.workflowId_DP];
    this.workflowRev = m[Vocabulary.workflowRev_DP];
    if (m[Vocabulary.stepsToReset_DP] == null) {
      this.stepsToReset = [];
    } else {
      this.stepsToReset = m[Vocabulary.stepsToReset_DP];
    }
    if (m[Vocabulary.stepsToRun_DP] == null) {
      this.stepsToRun = [];
    } else {
      this.stepsToRun = m[Vocabulary.stepsToRun_DP];
    }
  }

  static createFromJson(m: Record<string, any>): RunWorkflowTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RunWorkflowTask_CLASS) {
      return createFromRegistry(kind, m) as RunWorkflowTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class RunWorkflowTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RunWorkflowTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RunWorkflowTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.workflowId_DP] = this.workflowId;
    m[Vocabulary.workflowRev_DP] = this.workflowRev;
    m[Vocabulary.stepsToReset_DP] = this.stepsToReset;
    m[Vocabulary.stepsToRun_DP] = this.stepsToRun;
    return m;
  }

}

export class GraphicalFactorBase extends SciObjectBase {
  factor!: FactorBase;
  rectangle!: RectangleBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.factor = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
      this.rectangle = createFromRegistry(Vocabulary.Rectangle_CLASS, undefined) as RectangleBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GraphicalFactor_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.factor_OP] == null) {
      this.factor = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
    } else {
      this.factor = FactorBase.createFromJson(m[Vocabulary.factor_OP]) as FactorBase;
    }
    if (m[Vocabulary.rectangle_OP] == null) {
      this.rectangle = createFromRegistry(Vocabulary.Rectangle_CLASS, undefined) as RectangleBase;
    } else {
      this.rectangle = RectangleBase.createFromJson(m[Vocabulary.rectangle_OP]) as RectangleBase;
    }
  }

  static createFromJson(m: Record<string, any>): GraphicalFactorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GraphicalFactor_CLASS) {
      return createFromRegistry(kind, m) as GraphicalFactorBase;
    }
    throw new Error("bad kind: " + kind + " for class GraphicalFactor in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GraphicalFactor_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GraphicalFactor_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factor_OP] = this.factor === null ? null : this.factor.toJson();
    m[Vocabulary.rectangle_OP] = this.rectangle === null ? null : this.rectangle.toJson();
    return m;
  }

}

export class RenameRelationBase extends RelationBase {
  inNames!: string[];
  outNames!: string[];
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.inNames = [];
      this.outNames = [];
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RenameRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.inNames_DP] == null) {
      this.inNames = [];
    } else {
      this.inNames = m[Vocabulary.inNames_DP];
    }
    if (m[Vocabulary.outNames_DP] == null) {
      this.outNames = [];
    } else {
      this.outNames = m[Vocabulary.outNames_DP];
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): RenameRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RenameRelation_CLASS) {
      return createFromRegistry(kind, m) as RenameRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class RenameRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RenameRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RenameRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.inNames_DP] = this.inNames;
    m[Vocabulary.outNames_DP] = this.outNames;
    return m;
  }

}

export class OperatorInputSpecBase extends BaseObject {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorInputSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): OperatorInputSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorInputSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorInputSpecBase;
    }
    if (kind === Vocabulary.CrosstabSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorInputSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorInputSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorInputSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorInputSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ChartSizeBase extends ChartBase {
  pointSize!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.pointSize = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ChartSize_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.pointSize = m[Vocabulary.pointSize_DP];
  }

  static createFromJson(m: Record<string, any>): ChartSizeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ChartSize_CLASS) {
      return createFromRegistry(kind, m) as ChartSizeBase;
    }
    if (kind === Vocabulary.ChartLine_CLASS) {
      return createFromRegistry(kind, m) as ChartSizeBase;
    }
    if (kind === Vocabulary.ChartPoint_CLASS) {
      return createFromRegistry(kind, m) as ChartSizeBase;
    }
    throw new Error("bad kind: " + kind + " for class ChartSize in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ChartSize_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ChartSize_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.pointSize_DP] = this.pointSize;
    return m;
  }

}

export class ChartLineBase extends ChartSizeBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ChartLine_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ChartLineBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ChartLine_CLASS) {
      return createFromRegistry(kind, m) as ChartLineBase;
    }
    throw new Error("bad kind: " + kind + " for class ChartLine in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ChartLine_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ChartLine_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ColorListBase extends SciObjectBase {
  name!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ColorList_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
  }

  static createFromJson(m: Record<string, any>): ColorListBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ColorList_CLASS) {
      return createFromRegistry(kind, m) as ColorListBase;
    }
    throw new Error("bad kind: " + kind + " for class ColorList in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ColorList_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ColorList_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    return m;
  }

}

export class CrossTabStepBase extends NamespaceStepBase {
  model!: CrosstabBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.model = createFromRegistry(Vocabulary.Crosstab_CLASS, undefined) as CrosstabBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CrossTabStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.model_OP] == null) {
      this.model = createFromRegistry(Vocabulary.Crosstab_CLASS, undefined) as CrosstabBase;
    } else {
      this.model = CrosstabBase.createFromJson(m[Vocabulary.model_OP]) as CrosstabBase;
    }
  }

  static createFromJson(m: Record<string, any>): CrossTabStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CrossTabStep_CLASS) {
      return createFromRegistry(kind, m) as CrossTabStepBase;
    }
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as CrossTabStepBase;
    }
    throw new Error("bad kind: " + kind + " for class CrossTabStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CrossTabStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CrossTabStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.model_OP] = this.model === null ? null : this.model.toJson();
    return m;
  }

}

export class DataStepBase extends CrossTabStepBase {
  parentDataStepId!: string;
  computedRelation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.parentDataStepId = '';
      this.computedRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DataStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.parentDataStepId = m[Vocabulary.parentDataStepId_DP];
    if (m[Vocabulary.computedRelation_OP] == null) {
      this.computedRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.computedRelation = RelationBase.createFromJson(m[Vocabulary.computedRelation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): DataStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DataStep_CLASS) {
      return createFromRegistry(kind, m) as DataStepBase;
    }
    throw new Error("bad kind: " + kind + " for class DataStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DataStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DataStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.computedRelation_OP] = this.computedRelation === null ? null : this.computedRelation.toJson();
    m[Vocabulary.parentDataStepId_DP] = this.parentDataStepId;
    return m;
  }

}

export class SearchResultBase extends SciObjectBase {
  total_rows!: number;
  bookmark!: string;
  rows!: PersistentObjectBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.total_rows = 0;
      this.bookmark = '';
      this.rows = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.SearchResult_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.total_rows = m[Vocabulary.total_rows_DP];
    this.bookmark = m[Vocabulary.bookmark_DP];
    if (m[Vocabulary.rows_OP] == null) {
      this.rows = [];
    } else {
      this.rows = [];
      for (const o of m[Vocabulary.rows_OP]) {
        this.rows.push(PersistentObjectBase.createFromJson(o) as PersistentObjectBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): SearchResultBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.SearchResult_CLASS) {
      return createFromRegistry(kind, m) as SearchResultBase;
    }
    throw new Error("bad kind: " + kind + " for class SearchResult in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.SearchResult_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.SearchResult_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.total_rows_DP] = this.total_rows;
    m[Vocabulary.bookmark_DP] = this.bookmark;
    m[Vocabulary.rows_OP] = this.rows.map((x: any) => x.toJson());
    return m;
  }

}

export class GateOperatorModelBase extends OperatorModelBase {
  roots!: GateNodeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.roots = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GateOperatorModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.roots_OP] == null) {
      this.roots = [];
    } else {
      this.roots = [];
      for (const o of m[Vocabulary.roots_OP]) {
        this.roots.push(GateNodeBase.createFromJson(o) as GateNodeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): GateOperatorModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GateOperatorModel_CLASS) {
      return createFromRegistry(kind, m) as GateOperatorModelBase;
    }
    throw new Error("bad kind: " + kind + " for class GateOperatorModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GateOperatorModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GateOperatorModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.roots_OP] = this.roots.map((x: any) => x.toJson());
    return m;
  }

}

export class AnnotationModelBase extends SciObjectBase {
  taskId!: string;
  factors!: GraphicalFactorBase[];
  annotationFactors!: GraphicalFactorBase[];
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.taskId = '';
      this.factors = [];
      this.annotationFactors = [];
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.AnnotationModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.taskId = m[Vocabulary.taskId_DP];
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(GraphicalFactorBase.createFromJson(o) as GraphicalFactorBase);
      }
    }
    if (m[Vocabulary.annotationFactors_OP] == null) {
      this.annotationFactors = [];
    } else {
      this.annotationFactors = [];
      for (const o of m[Vocabulary.annotationFactors_OP]) {
        this.annotationFactors.push(GraphicalFactorBase.createFromJson(o) as GraphicalFactorBase);
      }
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): AnnotationModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.AnnotationModel_CLASS) {
      return createFromRegistry(kind, m) as AnnotationModelBase;
    }
    throw new Error("bad kind: " + kind + " for class AnnotationModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.AnnotationModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.AnnotationModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    m[Vocabulary.annotationFactors_OP] = this.annotationFactors.map((x: any) => x.toJson());
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.taskId_DP] = this.taskId;
    return m;
  }

}

export class ROperatorBase extends GitOperatorBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ROperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ROperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ROperator_CLASS) {
      return createFromRegistry(kind, m) as ROperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class ROperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ROperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ROperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class OutStepBase extends RelationStepBase {
  groupPortPosition!: PointBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.groupPortPosition = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OutStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.groupPortPosition_OP] == null) {
      this.groupPortPosition = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.groupPortPosition = PointBase.createFromJson(m[Vocabulary.groupPortPosition_OP]) as PointBase;
    }
  }

  static createFromJson(m: Record<string, any>): OutStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OutStep_CLASS) {
      return createFromRegistry(kind, m) as OutStepBase;
    }
    throw new Error("bad kind: " + kind + " for class OutStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OutStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OutStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.groupPortPosition_OP] = this.groupPortPosition === null ? null : this.groupPortPosition.toJson();
    return m;
  }

}

export class LibraryTaskBase extends TaskBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.LibraryTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): LibraryTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.LibraryTask_CLASS) {
      return createFromRegistry(kind, m) as LibraryTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class LibraryTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.LibraryTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.LibraryTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PreProcessorBase extends SciObjectBase {
  type!: string;
  operatorRef!: OperatorRefBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.type = '';
      this.operatorRef = createFromRegistry(Vocabulary.OperatorRef_CLASS, undefined) as OperatorRefBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PreProcessor_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.type = m[Vocabulary.type_DP];
    if (m[Vocabulary.operatorRef_OP] == null) {
      this.operatorRef = createFromRegistry(Vocabulary.OperatorRef_CLASS, undefined) as OperatorRefBase;
    } else {
      this.operatorRef = OperatorRefBase.createFromJson(m[Vocabulary.operatorRef_OP]) as OperatorRefBase;
    }
  }

  static createFromJson(m: Record<string, any>): PreProcessorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PreProcessor_CLASS) {
      return createFromRegistry(kind, m) as PreProcessorBase;
    }
    throw new Error("bad kind: " + kind + " for class PreProcessor in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PreProcessor_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PreProcessor_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.type_DP] = this.type;
    m[Vocabulary.operatorRef_OP] = this.operatorRef === null ? null : this.operatorRef.toJson();
    return m;
  }

}

export class FileSummaryBase extends SciObjectBase {
  n!: number;
  size!: number;
  storageSize!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.n = 0;
      this.size = 0;
      this.storageSize = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FileSummary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.n = m[Vocabulary.n_DP];
    this.size = m[Vocabulary.size_DP];
    this.storageSize = m[Vocabulary.storageSize_DP];
  }

  static createFromJson(m: Record<string, any>): FileSummaryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FileSummary_CLASS) {
      return createFromRegistry(kind, m) as FileSummaryBase;
    }
    throw new Error("bad kind: " + kind + " for class FileSummary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FileSummary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FileSummary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.n_DP] = this.n;
    m[Vocabulary.size_DP] = this.size;
    m[Vocabulary.storageSize_DP] = this.storageSize;
    return m;
  }

}

export class PortBase extends IdObjectBase {
  linkType!: string;
  name!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.linkType = '';
      this.name = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Port_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.linkType = m[Vocabulary.linkType_DP];
    this.name = m[Vocabulary.name_DP];
  }

  static createFromJson(m: Record<string, any>): PortBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Port_CLASS) {
      return createFromRegistry(kind, m) as PortBase;
    }
    if (kind === Vocabulary.InputPort_CLASS) {
      return createFromRegistry(kind, m) as PortBase;
    }
    if (kind === Vocabulary.OutputPort_CLASS) {
      return createFromRegistry(kind, m) as PortBase;
    }
    throw new Error("bad kind: " + kind + " for class Port in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Port_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Port_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.linkType_DP] = this.linkType;
    m[Vocabulary.name_DP] = this.name;
    return m;
  }

}

export class InputPortBase extends PortBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.InputPort_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): InputPortBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.InputPort_CLASS) {
      return createFromRegistry(kind, m) as InputPortBase;
    }
    throw new Error("bad kind: " + kind + " for class InputPort in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.InputPort_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.InputPort_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PropertiesBase extends SciObjectBase {
  properties!: PropertyBase[];
  propertyValues!: PropertyValueBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.properties = [];
      this.propertyValues = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Properties_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.properties_OP] == null) {
      this.properties = [];
    } else {
      this.properties = [];
      for (const o of m[Vocabulary.properties_OP]) {
        this.properties.push(PropertyBase.createFromJson(o) as PropertyBase);
      }
    }
    if (m[Vocabulary.propertyValues_OP] == null) {
      this.propertyValues = [];
    } else {
      this.propertyValues = [];
      for (const o of m[Vocabulary.propertyValues_OP]) {
        this.propertyValues.push(PropertyValueBase.createFromJson(o) as PropertyValueBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): PropertiesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Properties_CLASS) {
      return createFromRegistry(kind, m) as PropertiesBase;
    }
    throw new Error("bad kind: " + kind + " for class Properties in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Properties_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Properties_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.properties_OP] = this.properties.map((x: any) => x.toJson());
    m[Vocabulary.propertyValues_OP] = this.propertyValues.map((x: any) => x.toJson());
    return m;
  }

}

export class PropertyValueBase extends SciObjectBase {
  name!: string;
  value!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.value = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PropertyValue_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): PropertyValueBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PropertyValue_CLASS) {
      return createFromRegistry(kind, m) as PropertyValueBase;
    }
    throw new Error("bad kind: " + kind + " for class PropertyValue in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PropertyValue_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PropertyValue_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class TypedDoubleBase extends TypedValueBase {
  value!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedDouble_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): TypedDoubleBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedDouble_CLASS) {
      return createFromRegistry(kind, m) as TypedDoubleBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedDouble in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedDouble_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedDouble_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class DoneStateBase extends StateBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DoneState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): DoneStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DoneState_CLASS) {
      return createFromRegistry(kind, m) as DoneStateBase;
    }
    throw new Error("bad kind: " + kind + " for class DoneState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DoneState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DoneState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class AclContextBase extends SciObjectBase {
  username!: string;
  domain!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.username = '';
      this.domain = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.AclContext_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.username = m[Vocabulary.username_DP];
    this.domain = m[Vocabulary.domain_DP];
  }

  static createFromJson(m: Record<string, any>): AclContextBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.AclContext_CLASS) {
      return createFromRegistry(kind, m) as AclContextBase;
    }
    throw new Error("bad kind: " + kind + " for class AclContext in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.AclContext_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.AclContext_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.username_DP] = this.username;
    m[Vocabulary.domain_DP] = this.domain;
    return m;
  }

}

export class DockerWebAppOperatorBase extends WebAppOperatorBase {
  container!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.container = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.DockerWebAppOperator_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.container = m[Vocabulary.container_DP];
  }

  static createFromJson(m: Record<string, any>): DockerWebAppOperatorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.DockerWebAppOperator_CLASS) {
      return createFromRegistry(kind, m) as DockerWebAppOperatorBase;
    }
    throw new Error("bad kind: " + kind + " for class DockerWebAppOperator in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.DockerWebAppOperator_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.DockerWebAppOperator_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.container_DP] = this.container;
    return m;
  }

}

export class OperatorUnitTestBase extends SciObjectBase {
  name!: string;
  namespace!: string;
  inputFileUris!: string[];
  inputDataUri!: string;
  outputDataUri!: string[];
  columns!: string[];
  rows!: string[];
  colors!: string[];
  labels!: string[];
  yAxis!: string;
  xAxis!: string;
  absTol!: number;
  relTol!: number;
  equalityMethod!: string;
  r2!: number;
  skipColumns!: string[];
  propertyValues!: PropertyValueBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.namespace = '';
      this.inputFileUris = [];
      this.inputDataUri = '';
      this.outputDataUri = [];
      this.columns = [];
      this.rows = [];
      this.colors = [];
      this.labels = [];
      this.yAxis = '';
      this.xAxis = '';
      this.absTol = 0.0;
      this.relTol = 0.0;
      this.equalityMethod = '';
      this.r2 = 0.0;
      this.skipColumns = [];
      this.propertyValues = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorUnitTest_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.namespace = m[Vocabulary.namespace_DP];
    if (m[Vocabulary.inputFileUris_DP] == null) {
      this.inputFileUris = [];
    } else {
      this.inputFileUris = m[Vocabulary.inputFileUris_DP];
    }
    this.inputDataUri = m[Vocabulary.inputDataUri_DP];
    if (m[Vocabulary.outputDataUri_DP] == null) {
      this.outputDataUri = [];
    } else {
      this.outputDataUri = m[Vocabulary.outputDataUri_DP];
    }
    if (m[Vocabulary.columns_DP] == null) {
      this.columns = [];
    } else {
      this.columns = m[Vocabulary.columns_DP];
    }
    if (m[Vocabulary.rows_DP] == null) {
      this.rows = [];
    } else {
      this.rows = m[Vocabulary.rows_DP];
    }
    if (m[Vocabulary.colors_DP] == null) {
      this.colors = [];
    } else {
      this.colors = m[Vocabulary.colors_DP];
    }
    if (m[Vocabulary.labels_DP] == null) {
      this.labels = [];
    } else {
      this.labels = m[Vocabulary.labels_DP];
    }
    this.yAxis = m[Vocabulary.yAxis_DP];
    this.xAxis = m[Vocabulary.xAxis_DP];
    this.absTol = m[Vocabulary.absTol_DP];
    this.relTol = m[Vocabulary.relTol_DP];
    this.equalityMethod = m[Vocabulary.equalityMethod_DP];
    this.r2 = m[Vocabulary.r2_DP];
    if (m[Vocabulary.skipColumns_DP] == null) {
      this.skipColumns = [];
    } else {
      this.skipColumns = m[Vocabulary.skipColumns_DP];
    }
    if (m[Vocabulary.propertyValues_OP] == null) {
      this.propertyValues = [];
    } else {
      this.propertyValues = [];
      for (const o of m[Vocabulary.propertyValues_OP]) {
        this.propertyValues.push(PropertyValueBase.createFromJson(o) as PropertyValueBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): OperatorUnitTestBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorUnitTest_CLASS) {
      return createFromRegistry(kind, m) as OperatorUnitTestBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorUnitTest in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorUnitTest_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorUnitTest_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.namespace_DP] = this.namespace;
    m[Vocabulary.propertyValues_OP] = this.propertyValues.map((x: any) => x.toJson());
    m[Vocabulary.inputFileUris_DP] = this.inputFileUris;
    m[Vocabulary.inputDataUri_DP] = this.inputDataUri;
    m[Vocabulary.outputDataUri_DP] = this.outputDataUri;
    m[Vocabulary.columns_DP] = this.columns;
    m[Vocabulary.rows_DP] = this.rows;
    m[Vocabulary.colors_DP] = this.colors;
    m[Vocabulary.labels_DP] = this.labels;
    m[Vocabulary.yAxis_DP] = this.yAxis;
    m[Vocabulary.xAxis_DP] = this.xAxis;
    m[Vocabulary.absTol_DP] = this.absTol;
    m[Vocabulary.relTol_DP] = this.relTol;
    m[Vocabulary.equalityMethod_DP] = this.equalityMethod;
    m[Vocabulary.r2_DP] = this.r2;
    m[Vocabulary.skipColumns_DP] = this.skipColumns;
    return m;
  }

}

export class TableStepBase extends RelationStepBase {
  model!: TableStepModelBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.model = createFromRegistry(Vocabulary.TableStepModel_CLASS, undefined) as TableStepModelBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.model_OP] == null) {
      this.model = createFromRegistry(Vocabulary.TableStepModel_CLASS, undefined) as TableStepModelBase;
    } else {
      this.model = TableStepModelBase.createFromJson(m[Vocabulary.model_OP]) as TableStepModelBase;
    }
  }

  static createFromJson(m: Record<string, any>): TableStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableStep_CLASS) {
      return createFromRegistry(kind, m) as TableStepBase;
    }
    throw new Error("bad kind: " + kind + " for class TableStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.model_OP] = this.model === null ? null : this.model.toJson();
    return m;
  }

}

export class OperatorJoinSpecBase extends OperatorOutputSpecBase {
  joinOperators!: JoinOperatorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.joinOperators = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorJoinSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.joinOperators_OP] == null) {
      this.joinOperators = [];
    } else {
      this.joinOperators = [];
      for (const o of m[Vocabulary.joinOperators_OP]) {
        this.joinOperators.push(JoinOperatorBase.createFromJson(o) as JoinOperatorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): OperatorJoinSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorJoinSpec_CLASS) {
      return createFromRegistry(kind, m) as OperatorJoinSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorJoinSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorJoinSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorJoinSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.joinOperators_OP] = this.joinOperators.map((x: any) => x.toJson());
    return m;
  }

}

export class UnionRelationBase extends RelationBase {
  relations!: RelationBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.relations = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.UnionRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.relations_OP] == null) {
      this.relations = [];
    } else {
      this.relations = [];
      for (const o of m[Vocabulary.relations_OP]) {
        this.relations.push(RelationBase.createFromJson(o) as RelationBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): UnionRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.UnionRelation_CLASS) {
      return createFromRegistry(kind, m) as UnionRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class UnionRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.UnionRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.UnionRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relations_OP] = this.relations.map((x: any) => x.toJson());
    return m;
  }

}

export class RunWebAppTaskBase extends ProjectTaskBase {
  operatorId!: string;
  cubeQueryTaskId!: string;
  url!: UrlBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.operatorId = '';
      this.cubeQueryTaskId = '';
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RunWebAppTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.operatorId = m[Vocabulary.operatorId_DP];
    this.cubeQueryTaskId = m[Vocabulary.cubeQueryTaskId_DP];
    if (m[Vocabulary.url_OP] == null) {
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      this.url = UrlBase.createFromJson(m[Vocabulary.url_OP]) as UrlBase;
    }
  }

  static createFromJson(m: Record<string, any>): RunWebAppTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RunWebAppTask_CLASS) {
      return createFromRegistry(kind, m) as RunWebAppTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class RunWebAppTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RunWebAppTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RunWebAppTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.operatorId_DP] = this.operatorId;
    m[Vocabulary.cubeQueryTaskId_DP] = this.cubeQueryTaskId;
    m[Vocabulary.url_OP] = this.url === null ? null : this.url.toJson();
    return m;
  }

}

export class FilterExprBase extends FilterTopExprBase {
  filterOp!: string;
  stringValue!: string;
  factor!: FactorBase;
  preProcessors!: PreProcessorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.filterOp = '';
      this.stringValue = '';
      this.factor = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
      this.preProcessors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FilterExpr_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.filterOp = m[Vocabulary.filterOp_DP];
    this.stringValue = m[Vocabulary.stringValue_DP];
    if (m[Vocabulary.factor_OP] == null) {
      this.factor = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
    } else {
      this.factor = FactorBase.createFromJson(m[Vocabulary.factor_OP]) as FactorBase;
    }
    if (m[Vocabulary.preProcessors_OP] == null) {
      this.preProcessors = [];
    } else {
      this.preProcessors = [];
      for (const o of m[Vocabulary.preProcessors_OP]) {
        this.preProcessors.push(PreProcessorBase.createFromJson(o) as PreProcessorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): FilterExprBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FilterExpr_CLASS) {
      return createFromRegistry(kind, m) as FilterExprBase;
    }
    if (kind === Vocabulary.FilterExpr2d_CLASS) {
      return createFromRegistry(kind, m) as FilterExprBase;
    }
    throw new Error("bad kind: " + kind + " for class FilterExpr in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FilterExpr_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FilterExpr_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.filterOp_DP] = this.filterOp;
    m[Vocabulary.stringValue_DP] = this.stringValue;
    m[Vocabulary.factor_OP] = this.factor === null ? null : this.factor.toJson();
    m[Vocabulary.preProcessors_OP] = this.preProcessors.map((x: any) => x.toJson());
    return m;
  }

}

export class FilterExpr2dBase extends FilterExprBase {
  factor2!: FactorBase;
  preProcessors2!: PreProcessorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.factor2 = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
      this.preProcessors2 = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FilterExpr2d_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.factor2_OP] == null) {
      this.factor2 = createFromRegistry(Vocabulary.Factor_CLASS, undefined) as FactorBase;
    } else {
      this.factor2 = FactorBase.createFromJson(m[Vocabulary.factor2_OP]) as FactorBase;
    }
    if (m[Vocabulary.preProcessors2_OP] == null) {
      this.preProcessors2 = [];
    } else {
      this.preProcessors2 = [];
      for (const o of m[Vocabulary.preProcessors2_OP]) {
        this.preProcessors2.push(PreProcessorBase.createFromJson(o) as PreProcessorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): FilterExpr2dBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FilterExpr2d_CLASS) {
      return createFromRegistry(kind, m) as FilterExpr2dBase;
    }
    throw new Error("bad kind: " + kind + " for class FilterExpr2d in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FilterExpr2d_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FilterExpr2d_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factor2_OP] = this.factor2 === null ? null : this.factor2.toJson();
    m[Vocabulary.preProcessors2_OP] = this.preProcessors2.map((x: any) => x.toJson());
    return m;
  }

}

export class ProfilesBase extends SciObjectBase {
  apiProfile!: ApiCallProfileBase;
  tableProfile!: TableProfileBase;
  cpuTimeProfile!: CpuTimeProfileBase;
  storageProfile!: StorageProfileBase;
  runProfile!: RunProfileBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.apiProfile = createFromRegistry(Vocabulary.ApiCallProfile_CLASS, undefined) as ApiCallProfileBase;
      this.tableProfile = createFromRegistry(Vocabulary.TableProfile_CLASS, undefined) as TableProfileBase;
      this.cpuTimeProfile = createFromRegistry(Vocabulary.CpuTimeProfile_CLASS, undefined) as CpuTimeProfileBase;
      this.storageProfile = createFromRegistry(Vocabulary.StorageProfile_CLASS, undefined) as StorageProfileBase;
      this.runProfile = createFromRegistry(Vocabulary.RunProfile_CLASS, undefined) as RunProfileBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Profiles_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.apiProfile_OP] == null) {
      this.apiProfile = createFromRegistry(Vocabulary.ApiCallProfile_CLASS, undefined) as ApiCallProfileBase;
    } else {
      this.apiProfile = ApiCallProfileBase.createFromJson(m[Vocabulary.apiProfile_OP]) as ApiCallProfileBase;
    }
    if (m[Vocabulary.tableProfile_OP] == null) {
      this.tableProfile = createFromRegistry(Vocabulary.TableProfile_CLASS, undefined) as TableProfileBase;
    } else {
      this.tableProfile = TableProfileBase.createFromJson(m[Vocabulary.tableProfile_OP]) as TableProfileBase;
    }
    if (m[Vocabulary.cpuTimeProfile_OP] == null) {
      this.cpuTimeProfile = createFromRegistry(Vocabulary.CpuTimeProfile_CLASS, undefined) as CpuTimeProfileBase;
    } else {
      this.cpuTimeProfile = CpuTimeProfileBase.createFromJson(m[Vocabulary.cpuTimeProfile_OP]) as CpuTimeProfileBase;
    }
    if (m[Vocabulary.storageProfile_OP] == null) {
      this.storageProfile = createFromRegistry(Vocabulary.StorageProfile_CLASS, undefined) as StorageProfileBase;
    } else {
      this.storageProfile = StorageProfileBase.createFromJson(m[Vocabulary.storageProfile_OP]) as StorageProfileBase;
    }
    if (m[Vocabulary.runProfile_OP] == null) {
      this.runProfile = createFromRegistry(Vocabulary.RunProfile_CLASS, undefined) as RunProfileBase;
    } else {
      this.runProfile = RunProfileBase.createFromJson(m[Vocabulary.runProfile_OP]) as RunProfileBase;
    }
  }

  static createFromJson(m: Record<string, any>): ProfilesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Profiles_CLASS) {
      return createFromRegistry(kind, m) as ProfilesBase;
    }
    throw new Error("bad kind: " + kind + " for class Profiles in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Profiles_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Profiles_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.apiProfile_OP] = this.apiProfile === null ? null : this.apiProfile.toJson();
    m[Vocabulary.tableProfile_OP] = this.tableProfile === null ? null : this.tableProfile.toJson();
    m[Vocabulary.cpuTimeProfile_OP] = this.cpuTimeProfile === null ? null : this.cpuTimeProfile.toJson();
    m[Vocabulary.storageProfile_OP] = this.storageProfile === null ? null : this.storageProfile.toJson();
    m[Vocabulary.runProfile_OP] = this.runProfile === null ? null : this.runProfile.toJson();
    return m;
  }

}

export class FactorsPropertyBase extends StringPropertyBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FactorsProperty_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): FactorsPropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FactorsProperty_CLASS) {
      return createFromRegistry(kind, m) as FactorsPropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class FactorsProperty in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FactorsProperty_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FactorsProperty_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class OutputAlternativeBase extends BaseObject {
  condition!: string;
  joinSpec!: OperatorJoinSpecBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.condition = '';
      this.joinSpec = createFromRegistry(Vocabulary.OperatorJoinSpec_CLASS, undefined) as OperatorJoinSpecBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OutputAlternative_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.condition = m[Vocabulary.condition_DP];
    if (m[Vocabulary.joinSpec_OP] == null) {
      this.joinSpec = createFromRegistry(Vocabulary.OperatorJoinSpec_CLASS, undefined) as OperatorJoinSpecBase;
    } else {
      this.joinSpec = OperatorJoinSpecBase.createFromJson(m[Vocabulary.joinSpec_OP]) as OperatorJoinSpecBase;
    }
  }

  static createFromJson(m: Record<string, any>): OutputAlternativeBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OutputAlternative_CLASS) {
      return createFromRegistry(kind, m) as OutputAlternativeBase;
    }
    throw new Error("bad kind: " + kind + " for class OutputAlternative in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OutputAlternative_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OutputAlternative_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.condition_DP] = this.condition;
    m[Vocabulary.joinSpec_OP] = this.joinSpec === null ? null : this.joinSpec.toJson();
    return m;
  }

}

export class OperatorRefBase extends SciObjectBase {
  name!: string;
  version!: string;
  operatorId!: string;
  operatorKind!: string;
  propertyValues!: PropertyValueBase[];
  url!: UrlBase;
  operatorSpec!: OperatorSpecBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.version = '';
      this.operatorId = '';
      this.operatorKind = '';
      this.propertyValues = [];
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
      this.operatorSpec = createFromRegistry(Vocabulary.OperatorSpec_CLASS, undefined) as OperatorSpecBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OperatorRef_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.version = m[Vocabulary.version_DP];
    this.operatorId = m[Vocabulary.operatorId_DP];
    this.operatorKind = m[Vocabulary.operatorKind_DP];
    if (m[Vocabulary.propertyValues_OP] == null) {
      this.propertyValues = [];
    } else {
      this.propertyValues = [];
      for (const o of m[Vocabulary.propertyValues_OP]) {
        this.propertyValues.push(PropertyValueBase.createFromJson(o) as PropertyValueBase);
      }
    }
    if (m[Vocabulary.url_OP] == null) {
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      this.url = UrlBase.createFromJson(m[Vocabulary.url_OP]) as UrlBase;
    }
    if (m[Vocabulary.operatorSpec_OP] == null) {
      this.operatorSpec = createFromRegistry(Vocabulary.OperatorSpec_CLASS, undefined) as OperatorSpecBase;
    } else {
      this.operatorSpec = OperatorSpecBase.createFromJson(m[Vocabulary.operatorSpec_OP]) as OperatorSpecBase;
    }
  }

  static createFromJson(m: Record<string, any>): OperatorRefBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OperatorRef_CLASS) {
      return createFromRegistry(kind, m) as OperatorRefBase;
    }
    throw new Error("bad kind: " + kind + " for class OperatorRef in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OperatorRef_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OperatorRef_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.version_DP] = this.version;
    m[Vocabulary.operatorId_DP] = this.operatorId;
    m[Vocabulary.operatorKind_DP] = this.operatorKind;
    m[Vocabulary.propertyValues_OP] = this.propertyValues.map((x: any) => x.toJson());
    m[Vocabulary.url_OP] = this.url === null ? null : this.url.toJson();
    m[Vocabulary.operatorSpec_OP] = this.operatorSpec === null ? null : this.operatorSpec.toJson();
    return m;
  }

}

export class RangeRelationBase extends RelationBase {
  start!: number;
  len!: number;
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.start = 0;
      this.len = 0;
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.RangeRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.start = m[Vocabulary.start_DP];
    this.len = m[Vocabulary.len_DP];
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): RangeRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.RangeRelation_CLASS) {
      return createFromRegistry(kind, m) as RangeRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class RangeRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.RangeRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.RangeRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.start_DP] = this.start;
    m[Vocabulary.len_DP] = this.len;
    return m;
  }

}

export class JoinStepBase extends NamespaceStepBase {
  model!: JoinStepModelBase;
  rightAttributes!: AttributeBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.model = createFromRegistry(Vocabulary.JoinStepModel_CLASS, undefined) as JoinStepModelBase;
      this.rightAttributes = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.JoinStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.model_OP] == null) {
      this.model = createFromRegistry(Vocabulary.JoinStepModel_CLASS, undefined) as JoinStepModelBase;
    } else {
      this.model = JoinStepModelBase.createFromJson(m[Vocabulary.model_OP]) as JoinStepModelBase;
    }
    if (m[Vocabulary.rightAttributes_OP] == null) {
      this.rightAttributes = [];
    } else {
      this.rightAttributes = [];
      for (const o of m[Vocabulary.rightAttributes_OP]) {
        this.rightAttributes.push(AttributeBase.createFromJson(o) as AttributeBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): JoinStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.JoinStep_CLASS) {
      return createFromRegistry(kind, m) as JoinStepBase;
    }
    throw new Error("bad kind: " + kind + " for class JoinStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.JoinStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.JoinStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.model_OP] = this.model === null ? null : this.model.toJson();
    m[Vocabulary.rightAttributes_OP] = this.rightAttributes.map((x: any) => x.toJson());
    return m;
  }

}

export class WizardStepBase extends NamespaceStepBase {
  model!: WizardStepModelBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.model = createFromRegistry(Vocabulary.WizardStepModel_CLASS, undefined) as WizardStepModelBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.WizardStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.model_OP] == null) {
      this.model = createFromRegistry(Vocabulary.WizardStepModel_CLASS, undefined) as WizardStepModelBase;
    } else {
      this.model = WizardStepModelBase.createFromJson(m[Vocabulary.model_OP]) as WizardStepModelBase;
    }
  }

  static createFromJson(m: Record<string, any>): WizardStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.WizardStep_CLASS) {
      return createFromRegistry(kind, m) as WizardStepBase;
    }
    throw new Error("bad kind: " + kind + " for class WizardStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.WizardStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.WizardStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.model_OP] = this.model === null ? null : this.model.toJson();
    return m;
  }

}

export class WizardStepModelBase extends StepModelBase {
  namespace!: string;
  description!: string;
  appDesignType!: string;
  factors!: MappingFactorBase[];
  filters!: MappingFilterBase[];
  steps!: StepBase[];
  defaultFactors!: MappingFactorBase[];
  defaultFilters!: MappingFilterBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.namespace = '';
      this.description = '';
      this.appDesignType = '';
      this.factors = [];
      this.filters = [];
      this.steps = [];
      this.defaultFactors = [];
      this.defaultFilters = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.WizardStepModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.namespace = m[Vocabulary.namespace_DP];
    this.description = m[Vocabulary.description_DP];
    this.appDesignType = m[Vocabulary.appDesignType_DP];
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(MappingFactorBase.createFromJson(o) as MappingFactorBase);
      }
    }
    if (m[Vocabulary.filters_OP] == null) {
      this.filters = [];
    } else {
      this.filters = [];
      for (const o of m[Vocabulary.filters_OP]) {
        this.filters.push(MappingFilterBase.createFromJson(o) as MappingFilterBase);
      }
    }
    if (m[Vocabulary.steps_OP] == null) {
      this.steps = [];
    } else {
      this.steps = [];
      for (const o of m[Vocabulary.steps_OP]) {
        this.steps.push(StepBase.createFromJson(o) as StepBase);
      }
    }
    if (m[Vocabulary.defaultFactors_OP] == null) {
      this.defaultFactors = [];
    } else {
      this.defaultFactors = [];
      for (const o of m[Vocabulary.defaultFactors_OP]) {
        this.defaultFactors.push(MappingFactorBase.createFromJson(o) as MappingFactorBase);
      }
    }
    if (m[Vocabulary.defaultFilters_OP] == null) {
      this.defaultFilters = [];
    } else {
      this.defaultFilters = [];
      for (const o of m[Vocabulary.defaultFilters_OP]) {
        this.defaultFilters.push(MappingFilterBase.createFromJson(o) as MappingFilterBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): WizardStepModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.WizardStepModel_CLASS) {
      return createFromRegistry(kind, m) as WizardStepModelBase;
    }
    throw new Error("bad kind: " + kind + " for class WizardStepModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.WizardStepModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.WizardStepModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.namespace_DP] = this.namespace;
    m[Vocabulary.description_DP] = this.description;
    m[Vocabulary.appDesignType_DP] = this.appDesignType;
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    m[Vocabulary.filters_OP] = this.filters.map((x: any) => x.toJson());
    m[Vocabulary.steps_OP] = this.steps.map((x: any) => x.toJson());
    m[Vocabulary.defaultFactors_OP] = this.defaultFactors.map((x: any) => x.toJson());
    m[Vocabulary.defaultFilters_OP] = this.defaultFilters.map((x: any) => x.toJson());
    return m;
  }

}

export class InitStateBase extends StateBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.InitState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): InitStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.InitState_CLASS) {
      return createFromRegistry(kind, m) as InitStateBase;
    }
    throw new Error("bad kind: " + kind + " for class InitState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.InitState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.InitState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PendingStateBase extends StateBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PendingState_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): PendingStateBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PendingState_CLASS) {
      return createFromRegistry(kind, m) as PendingStateBase;
    }
    throw new Error("bad kind: " + kind + " for class PendingState in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PendingState_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PendingState_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ChartPointBase extends ChartSizeBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ChartPoint_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ChartPointBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ChartPoint_CLASS) {
      return createFromRegistry(kind, m) as ChartPointBase;
    }
    throw new Error("bad kind: " + kind + " for class ChartPoint in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ChartPoint_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ChartPoint_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class ColumnPairBase extends SciObjectBase {
  lColumns!: string[];
  rColumns!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.lColumns = [];
      this.rColumns = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ColumnPair_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.lColumns_DP] == null) {
      this.lColumns = [];
    } else {
      this.lColumns = m[Vocabulary.lColumns_DP];
    }
    if (m[Vocabulary.rColumns_DP] == null) {
      this.rColumns = [];
    } else {
      this.rColumns = m[Vocabulary.rColumns_DP];
    }
  }

  static createFromJson(m: Record<string, any>): ColumnPairBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ColumnPair_CLASS) {
      return createFromRegistry(kind, m) as ColumnPairBase;
    }
    throw new Error("bad kind: " + kind + " for class ColumnPair in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ColumnPair_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ColumnPair_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.lColumns_DP] = this.lColumns;
    m[Vocabulary.rColumns_DP] = this.rColumns;
    return m;
  }

}

export class CreateGitOperatorTaskBase extends TaskBase {
  version!: string;
  operatorId!: string;
  gitToken!: string;
  testRequired!: boolean;
  url!: UrlBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.version = '';
      this.operatorId = '';
      this.gitToken = '';
      this.testRequired = true;
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CreateGitOperatorTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.version = m[Vocabulary.version_DP];
    this.operatorId = m[Vocabulary.operatorId_DP];
    this.gitToken = m[Vocabulary.gitToken_DP];
    this.testRequired = m[Vocabulary.testRequired_DP];
    if (m[Vocabulary.url_OP] == null) {
      this.url = createFromRegistry(Vocabulary.Url_CLASS, undefined) as UrlBase;
    } else {
      this.url = UrlBase.createFromJson(m[Vocabulary.url_OP]) as UrlBase;
    }
  }

  static createFromJson(m: Record<string, any>): CreateGitOperatorTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CreateGitOperatorTask_CLASS) {
      return createFromRegistry(kind, m) as CreateGitOperatorTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class CreateGitOperatorTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CreateGitOperatorTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CreateGitOperatorTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.url_OP] = this.url === null ? null : this.url.toJson();
    m[Vocabulary.version_DP] = this.version;
    m[Vocabulary.operatorId_DP] = this.operatorId;
    m[Vocabulary.gitToken_DP] = this.gitToken;
    m[Vocabulary.testRequired_DP] = this.testRequired;
    return m;
  }

}

export class CrosstabSpecBase extends OperatorInputSpecBase {
  metaFactors!: MetaFactorBase[];
  axis!: AxisSpecBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.metaFactors = [];
      this.axis = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CrosstabSpec_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.metaFactors_OP] == null) {
      this.metaFactors = [];
    } else {
      this.metaFactors = [];
      for (const o of m[Vocabulary.metaFactors_OP]) {
        this.metaFactors.push(MetaFactorBase.createFromJson(o) as MetaFactorBase);
      }
    }
    if (m[Vocabulary.axis_OP] == null) {
      this.axis = [];
    } else {
      this.axis = [];
      for (const o of m[Vocabulary.axis_OP]) {
        this.axis.push(AxisSpecBase.createFromJson(o) as AxisSpecBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): CrosstabSpecBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CrosstabSpec_CLASS) {
      return createFromRegistry(kind, m) as CrosstabSpecBase;
    }
    throw new Error("bad kind: " + kind + " for class CrosstabSpec in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CrosstabSpec_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CrosstabSpec_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.metaFactors_OP] = this.metaFactors.map((x: any) => x.toJson());
    m[Vocabulary.axis_OP] = this.axis.map((x: any) => x.toJson());
    return m;
  }

}

export class TableSchemaBase extends SchemaBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableSchema_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): TableSchemaBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableSchema_CLASS) {
      return createFromRegistry(kind, m) as TableSchemaBase;
    }
    throw new Error("bad kind: " + kind + " for class TableSchema in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableSchema_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableSchema_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class TaxIdBase extends SciObjectBase {
  type!: string;
  value!: string;
  isValid!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.type = '';
      this.value = '';
      this.isValid = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TaxId_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.type = m[Vocabulary.type_DP];
    this.value = m[Vocabulary.value_DP];
    this.isValid = m[Vocabulary.isValid_DP];
  }

  static createFromJson(m: Record<string, any>): TaxIdBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TaxId_CLASS) {
      return createFromRegistry(kind, m) as TaxIdBase;
    }
    throw new Error("bad kind: " + kind + " for class TaxId in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TaxId_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TaxId_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.type_DP] = this.type;
    m[Vocabulary.value_DP] = this.value;
    m[Vocabulary.isValid_DP] = this.isValid;
    return m;
  }

}

export class PlanBase extends SciObjectBase {
  name!: string;
  displayName!: string;
  paymentProviderPlanId!: string;
  descriptions!: string[];
  price!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.displayName = '';
      this.paymentProviderPlanId = '';
      this.descriptions = [];
      this.price = 0.0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Plan_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    this.displayName = m[Vocabulary.displayName_DP];
    this.paymentProviderPlanId = m[Vocabulary.paymentProviderPlanId_DP];
    if (m[Vocabulary.descriptions_DP] == null) {
      this.descriptions = [];
    } else {
      this.descriptions = m[Vocabulary.descriptions_DP];
    }
    this.price = m[Vocabulary.price_DP];
  }

  static createFromJson(m: Record<string, any>): PlanBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Plan_CLASS) {
      return createFromRegistry(kind, m) as PlanBase;
    }
    throw new Error("bad kind: " + kind + " for class Plan in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Plan_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Plan_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.displayName_DP] = this.displayName;
    m[Vocabulary.paymentProviderPlanId_DP] = this.paymentProviderPlanId;
    m[Vocabulary.descriptions_DP] = this.descriptions;
    m[Vocabulary.price_DP] = this.price;
    return m;
  }

}

export class CSVParserParamBase extends SciObjectBase {
  separator!: string;
  encoding!: string;
  quote!: string;
  hasHeaders!: boolean;
  allowMalformed!: boolean;
  comment!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.separator = '';
      this.encoding = '';
      this.quote = '';
      this.hasHeaders = true;
      this.allowMalformed = true;
      this.comment = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CSVParserParam_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.separator = m[Vocabulary.separator_DP];
    this.encoding = m[Vocabulary.encoding_DP];
    this.quote = m[Vocabulary.quote_DP];
    this.hasHeaders = m[Vocabulary.hasHeaders_DP];
    this.allowMalformed = m[Vocabulary.allowMalformed_DP];
    this.comment = m[Vocabulary.comment_DP];
  }

  static createFromJson(m: Record<string, any>): CSVParserParamBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CSVParserParam_CLASS) {
      return createFromRegistry(kind, m) as CSVParserParamBase;
    }
    throw new Error("bad kind: " + kind + " for class CSVParserParam in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CSVParserParam_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CSVParserParam_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.separator_DP] = this.separator;
    m[Vocabulary.encoding_DP] = this.encoding;
    m[Vocabulary.quote_DP] = this.quote;
    m[Vocabulary.hasHeaders_DP] = this.hasHeaders;
    m[Vocabulary.allowMalformed_DP] = this.allowMalformed;
    m[Vocabulary.comment_DP] = this.comment;
    return m;
  }

}

export class TypedIntValueBase extends TypedValueBase {
  value!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedIntValue_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): TypedIntValueBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedIntValue_CLASS) {
      return createFromRegistry(kind, m) as TypedIntValueBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedIntValue in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedIntValue_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedIntValue_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class ExportTableTaskBase extends ProjectTaskBase {
  exportName!: string;
  schemaIds!: string[];
  exportType!: string;
  exportToId!: string;
  exportId!: string;
  namespaces!: string[];
  exportedSchemaIds!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.exportName = '';
      this.schemaIds = [];
      this.exportType = '';
      this.exportToId = '';
      this.exportId = '';
      this.namespaces = [];
      this.exportedSchemaIds = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ExportTableTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.exportName = m[Vocabulary.exportName_DP];
    if (m[Vocabulary.schemaIds_DP] == null) {
      this.schemaIds = [];
    } else {
      this.schemaIds = m[Vocabulary.schemaIds_DP];
    }
    this.exportType = m[Vocabulary.exportType_DP];
    this.exportToId = m[Vocabulary.exportToId_DP];
    this.exportId = m[Vocabulary.exportId_DP];
    if (m[Vocabulary.namespaces_DP] == null) {
      this.namespaces = [];
    } else {
      this.namespaces = m[Vocabulary.namespaces_DP];
    }
    if (m[Vocabulary.exportedSchemaIds_DP] == null) {
      this.exportedSchemaIds = [];
    } else {
      this.exportedSchemaIds = m[Vocabulary.exportedSchemaIds_DP];
    }
  }

  static createFromJson(m: Record<string, any>): ExportTableTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ExportTableTask_CLASS) {
      return createFromRegistry(kind, m) as ExportTableTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class ExportTableTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ExportTableTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ExportTableTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.exportName_DP] = this.exportName;
    m[Vocabulary.schemaIds_DP] = this.schemaIds;
    m[Vocabulary.exportType_DP] = this.exportType;
    m[Vocabulary.exportToId_DP] = this.exportToId;
    m[Vocabulary.exportId_DP] = this.exportId;
    m[Vocabulary.namespaces_DP] = this.namespaces;
    m[Vocabulary.exportedSchemaIds_DP] = this.exportedSchemaIds;
    return m;
  }

}

export class GenericEventBase extends EventBase {
  type!: string;
  content!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.type = '';
      this.content = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GenericEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.type = m[Vocabulary.type_DP];
    this.content = m[Vocabulary.content_DP];
  }

  static createFromJson(m: Record<string, any>): GenericEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GenericEvent_CLASS) {
      return createFromRegistry(kind, m) as GenericEventBase;
    }
    throw new Error("bad kind: " + kind + " for class GenericEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GenericEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GenericEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.type_DP] = this.type;
    m[Vocabulary.content_DP] = this.content;
    return m;
  }

}

export class OutputPortBase extends PortBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.OutputPort_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): OutputPortBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.OutputPort_CLASS) {
      return createFromRegistry(kind, m) as OutputPortBase;
    }
    throw new Error("bad kind: " + kind + " for class OutputPort in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.OutputPort_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.OutputPort_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class LinkBase extends IdObjectBase {
  inputId!: string;
  outputId!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.inputId = '';
      this.outputId = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Link_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.inputId = m[Vocabulary.inputId_DP];
    this.outputId = m[Vocabulary.outputId_DP];
  }

  static createFromJson(m: Record<string, any>): LinkBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Link_CLASS) {
      return createFromRegistry(kind, m) as LinkBase;
    }
    throw new Error("bad kind: " + kind + " for class Link in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Link_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Link_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.inputId_DP] = this.inputId;
    m[Vocabulary.outputId_DP] = this.outputId;
    return m;
  }

}

export class TypedObjectBase extends TypedValueBase {
  value!: SciObjectBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = createFromRegistry(Vocabulary.SciObject_CLASS, undefined) as SciObjectBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedObject_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.value_OP] == null) {
      this.value = createFromRegistry(Vocabulary.SciObject_CLASS, undefined) as SciObjectBase;
    } else {
      this.value = SciObjectBase.createFromJson(m[Vocabulary.value_OP]) as SciObjectBase;
    }
  }

  static createFromJson(m: Record<string, any>): TypedObjectBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedObject_CLASS) {
      return createFromRegistry(kind, m) as TypedObjectBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedObject in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedObject_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedObject_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_OP] = this.value === null ? null : this.value.toJson();
    return m;
  }

}

export class TypedListBase extends TypedValueBase {
  value!: TypedValueBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedList_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.value_OP] == null) {
      this.value = [];
    } else {
      this.value = [];
      for (const o of m[Vocabulary.value_OP]) {
        this.value.push(TypedValueBase.createFromJson(o) as TypedValueBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): TypedListBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedList_CLASS) {
      return createFromRegistry(kind, m) as TypedListBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedList in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedList_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedList_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_OP] = this.value.map((x: any) => x.toJson());
    return m;
  }

}

export class AppDesignBase extends SciObjectBase {
  namespace!: string;
  description!: string;
  name!: string;
  type!: string;
  factors!: MappingFactorBase[];
  filters!: MappingFilterBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.namespace = '';
      this.description = '';
      this.name = '';
      this.type = '';
      this.factors = [];
      this.filters = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.AppDesign_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.namespace = m[Vocabulary.namespace_DP];
    this.description = m[Vocabulary.description_DP];
    this.name = m[Vocabulary.name_DP];
    this.type = m[Vocabulary.type_DP];
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(MappingFactorBase.createFromJson(o) as MappingFactorBase);
      }
    }
    if (m[Vocabulary.filters_OP] == null) {
      this.filters = [];
    } else {
      this.filters = [];
      for (const o of m[Vocabulary.filters_OP]) {
        this.filters.push(MappingFilterBase.createFromJson(o) as MappingFilterBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): AppDesignBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.AppDesign_CLASS) {
      return createFromRegistry(kind, m) as AppDesignBase;
    }
    throw new Error("bad kind: " + kind + " for class AppDesign in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.AppDesign_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.AppDesign_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.namespace_DP] = this.namespace;
    m[Vocabulary.description_DP] = this.description;
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.type_DP] = this.type;
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    m[Vocabulary.filters_OP] = this.filters.map((x: any) => x.toJson());
    return m;
  }

}

export class GarbageTasks2Base extends GarbageObjectBase {
  date!: string;
  workflowId!: string;
  deletedTaskIds!: string[];
  addedTaskIds!: string[];
  deletedStepIds!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.date = '';
      this.workflowId = '';
      this.deletedTaskIds = [];
      this.addedTaskIds = [];
      this.deletedStepIds = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GarbageTasks2_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.date = m[Vocabulary.date_DP];
    this.workflowId = m[Vocabulary.workflowId_DP];
    if (m[Vocabulary.deletedTaskIds_DP] == null) {
      this.deletedTaskIds = [];
    } else {
      this.deletedTaskIds = m[Vocabulary.deletedTaskIds_DP];
    }
    if (m[Vocabulary.addedTaskIds_DP] == null) {
      this.addedTaskIds = [];
    } else {
      this.addedTaskIds = m[Vocabulary.addedTaskIds_DP];
    }
    if (m[Vocabulary.deletedStepIds_DP] == null) {
      this.deletedStepIds = [];
    } else {
      this.deletedStepIds = m[Vocabulary.deletedStepIds_DP];
    }
  }

  static createFromJson(m: Record<string, any>): GarbageTasks2Base {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GarbageTasks2_CLASS) {
      return createFromRegistry(kind, m) as GarbageTasks2Base;
    }
    throw new Error("bad kind: " + kind + " for class GarbageTasks2 in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GarbageTasks2_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GarbageTasks2_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.date_DP] = this.date;
    m[Vocabulary.workflowId_DP] = this.workflowId;
    m[Vocabulary.deletedTaskIds_DP] = this.deletedTaskIds;
    m[Vocabulary.addedTaskIds_DP] = this.addedTaskIds;
    m[Vocabulary.deletedStepIds_DP] = this.deletedStepIds;
    return m;
  }

}

export class WorkflowBase extends ProjectDocumentBase {
  scale!: number;
  links!: LinkBase[];
  steps!: StepBase[];
  offset!: PointBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.scale = 0.0;
      this.links = [];
      this.steps = [];
      this.offset = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Workflow_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.scale = m[Vocabulary.scale_DP];
    if (m[Vocabulary.links_OP] == null) {
      this.links = [];
    } else {
      this.links = [];
      for (const o of m[Vocabulary.links_OP]) {
        this.links.push(LinkBase.createFromJson(o) as LinkBase);
      }
    }
    if (m[Vocabulary.steps_OP] == null) {
      this.steps = [];
    } else {
      this.steps = [];
      for (const o of m[Vocabulary.steps_OP]) {
        this.steps.push(StepBase.createFromJson(o) as StepBase);
      }
    }
    if (m[Vocabulary.offset_OP] == null) {
      this.offset = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.offset = PointBase.createFromJson(m[Vocabulary.offset_OP]) as PointBase;
    }
  }

  static createFromJson(m: Record<string, any>): WorkflowBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Workflow_CLASS) {
      return createFromRegistry(kind, m) as WorkflowBase;
    }
    throw new Error("bad kind: " + kind + " for class Workflow in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Workflow_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Workflow_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.links_OP] = this.links.map((x: any) => x.toJson());
    m[Vocabulary.steps_OP] = this.steps.map((x: any) => x.toJson());
    m[Vocabulary.offset_OP] = this.offset === null ? null : this.offset.toJson();
    m[Vocabulary.scale_DP] = this.scale;
    return m;
  }

}

export class NamedFilterBase extends FilterBase {
  name!: string;
  meta!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.meta = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.NamedFilter_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): NamedFilterBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.NamedFilter_CLASS) {
      return createFromRegistry(kind, m) as NamedFilterBase;
    }
    throw new Error("bad kind: " + kind + " for class NamedFilter in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.NamedFilter_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.NamedFilter_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    m[Vocabulary.name_DP] = this.name;
    return m;
  }

}

export class TableProfileBase extends ProfileBase {
  nRows!: number;
  nCols!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.nRows = 0;
      this.nCols = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableProfile_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.nRows = m[Vocabulary.nRows_DP];
    this.nCols = m[Vocabulary.nCols_DP];
  }

  static createFromJson(m: Record<string, any>): TableProfileBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableProfile_CLASS) {
      return createFromRegistry(kind, m) as TableProfileBase;
    }
    throw new Error("bad kind: " + kind + " for class TableProfile in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableProfile_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableProfile_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.nRows_DP] = this.nRows;
    m[Vocabulary.nCols_DP] = this.nCols;
    return m;
  }

}

export class MeltStepModelBase extends StepModelBase {
  namespace!: string;
  selectionPattern!: string;
  factorType!: string;
  gatherType!: string;
  factors!: FactorBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.namespace = '';
      this.selectionPattern = '';
      this.factorType = '';
      this.gatherType = '';
      this.factors = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.MeltStepModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.namespace = m[Vocabulary.namespace_DP];
    this.selectionPattern = m[Vocabulary.selectionPattern_DP];
    this.factorType = m[Vocabulary.factorType_DP];
    this.gatherType = m[Vocabulary.gatherType_DP];
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): MeltStepModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.MeltStepModel_CLASS) {
      return createFromRegistry(kind, m) as MeltStepModelBase;
    }
    throw new Error("bad kind: " + kind + " for class MeltStepModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.MeltStepModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.MeltStepModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    m[Vocabulary.namespace_DP] = this.namespace;
    m[Vocabulary.selectionPattern_DP] = this.selectionPattern;
    m[Vocabulary.factorType_DP] = this.factorType;
    m[Vocabulary.gatherType_DP] = this.gatherType;
    return m;
  }

}

export class ExportModelBase extends StepModelBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ExportModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ExportModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ExportModel_CLASS) {
      return createFromRegistry(kind, m) as ExportModelBase;
    }
    throw new Error("bad kind: " + kind + " for class ExportModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ExportModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ExportModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class AnnotationOperatorModelBase extends OperatorModelBase {
  filters!: FiltersBase;
  annotationModels!: AnnotationModelBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
      this.annotationModels = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.AnnotationOperatorModel_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.filters_OP] == null) {
      this.filters = createFromRegistry(Vocabulary.Filters_CLASS, undefined) as FiltersBase;
    } else {
      this.filters = FiltersBase.createFromJson(m[Vocabulary.filters_OP]) as FiltersBase;
    }
    if (m[Vocabulary.annotationModels_OP] == null) {
      this.annotationModels = [];
    } else {
      this.annotationModels = [];
      for (const o of m[Vocabulary.annotationModels_OP]) {
        this.annotationModels.push(AnnotationModelBase.createFromJson(o) as AnnotationModelBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): AnnotationOperatorModelBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.AnnotationOperatorModel_CLASS) {
      return createFromRegistry(kind, m) as AnnotationOperatorModelBase;
    }
    throw new Error("bad kind: " + kind + " for class AnnotationOperatorModel in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.AnnotationOperatorModel_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.AnnotationOperatorModel_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.filters_OP] = this.filters === null ? null : this.filters.toJson();
    m[Vocabulary.annotationModels_OP] = this.annotationModels.map((x: any) => x.toJson());
    return m;
  }

}

export class AxisBase extends SciObjectBase {
  axisExtent!: PointBase;
  axisSettings!: AxisSettingsBase;
  graphicalFactor!: GraphicalFactorBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.axisExtent = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
      this.axisSettings = createFromRegistry(Vocabulary.AxisSettings_CLASS, undefined) as AxisSettingsBase;
      this.graphicalFactor = createFromRegistry(Vocabulary.GraphicalFactor_CLASS, undefined) as GraphicalFactorBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Axis_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.axisExtent_OP] == null) {
      this.axisExtent = createFromRegistry(Vocabulary.Point_CLASS, undefined) as PointBase;
    } else {
      this.axisExtent = PointBase.createFromJson(m[Vocabulary.axisExtent_OP]) as PointBase;
    }
    if (m[Vocabulary.axisSettings_OP] == null) {
      this.axisSettings = createFromRegistry(Vocabulary.AxisSettings_CLASS, undefined) as AxisSettingsBase;
    } else {
      this.axisSettings = AxisSettingsBase.createFromJson(m[Vocabulary.axisSettings_OP]) as AxisSettingsBase;
    }
    if (m[Vocabulary.graphicalFactor_OP] == null) {
      this.graphicalFactor = createFromRegistry(Vocabulary.GraphicalFactor_CLASS, undefined) as GraphicalFactorBase;
    } else {
      this.graphicalFactor = GraphicalFactorBase.createFromJson(m[Vocabulary.graphicalFactor_OP]) as GraphicalFactorBase;
    }
  }

  static createFromJson(m: Record<string, any>): AxisBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Axis_CLASS) {
      return createFromRegistry(kind, m) as AxisBase;
    }
    throw new Error("bad kind: " + kind + " for class Axis in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Axis_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Axis_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.axisExtent_OP] = this.axisExtent === null ? null : this.axisExtent.toJson();
    m[Vocabulary.axisSettings_OP] = this.axisSettings === null ? null : this.axisSettings.toJson();
    m[Vocabulary.graphicalFactor_OP] = this.graphicalFactor === null ? null : this.graphicalFactor.toJson();
    return m;
  }

}

export class BooleanPropertyBase extends PropertyBase {
  defaultValue!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.defaultValue = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.BooleanProperty_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.defaultValue = m[Vocabulary.defaultValue_DP];
  }

  static createFromJson(m: Record<string, any>): BooleanPropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.BooleanProperty_CLASS) {
      return createFromRegistry(kind, m) as BooleanPropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class BooleanProperty in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.BooleanProperty_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.BooleanProperty_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.defaultValue_DP] = this.defaultValue;
    return m;
  }

}

export class GatherRelationBase extends RelationBase {
  names!: string[];
  valueName!: string;
  variableName!: string;
  valueType!: string;
  gatherType!: string;
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.names = [];
      this.valueName = '';
      this.variableName = '';
      this.valueType = '';
      this.gatherType = '';
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GatherRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.names_DP] == null) {
      this.names = [];
    } else {
      this.names = m[Vocabulary.names_DP];
    }
    this.valueName = m[Vocabulary.valueName_DP];
    this.variableName = m[Vocabulary.variableName_DP];
    this.valueType = m[Vocabulary.valueType_DP];
    this.gatherType = m[Vocabulary.gatherType_DP];
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): GatherRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GatherRelation_CLASS) {
      return createFromRegistry(kind, m) as GatherRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class GatherRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GatherRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GatherRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.names_DP] = this.names;
    m[Vocabulary.valueName_DP] = this.valueName;
    m[Vocabulary.variableName_DP] = this.variableName;
    m[Vocabulary.valueType_DP] = this.valueType;
    m[Vocabulary.gatherType_DP] = this.gatherType;
    return m;
  }

}

export class ExportStepBase extends ModelStepBase {
  model!: ExportModelBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.model = createFromRegistry(Vocabulary.ExportModel_CLASS, undefined) as ExportModelBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ExportStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.model_OP] == null) {
      this.model = createFromRegistry(Vocabulary.ExportModel_CLASS, undefined) as ExportModelBase;
    } else {
      this.model = ExportModelBase.createFromJson(m[Vocabulary.model_OP]) as ExportModelBase;
    }
  }

  static createFromJson(m: Record<string, any>): ExportStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ExportStep_CLASS) {
      return createFromRegistry(kind, m) as ExportStepBase;
    }
    throw new Error("bad kind: " + kind + " for class ExportStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ExportStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ExportStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.model_OP] = this.model === null ? null : this.model.toJson();
    return m;
  }

}

export class ViewStepBase extends StepBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ViewStep_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): ViewStepBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ViewStep_CLASS) {
      return createFromRegistry(kind, m) as ViewStepBase;
    }
    throw new Error("bad kind: " + kind + " for class ViewStep in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ViewStep_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ViewStep_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class StrValuesBase extends CValuesBase {
  values!: string[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.values = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.StrValues_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.values_DP] == null) {
      this.values = [];
    } else {
      this.values = m[Vocabulary.values_DP];
    }
  }

  static createFromJson(m: Record<string, any>): StrValuesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.StrValues_CLASS) {
      return createFromRegistry(kind, m) as StrValuesBase;
    }
    throw new Error("bad kind: " + kind + " for class StrValues in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.StrValues_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.StrValues_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.values_DP] = this.values;
    return m;
  }

}

export class ColorsBase extends SciObjectBase {
  factors!: FactorBase[];
  palette!: PaletteBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.factors = [];
      this.palette = createFromRegistry(Vocabulary.Palette_CLASS, undefined) as PaletteBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.Colors_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.factors_OP] == null) {
      this.factors = [];
    } else {
      this.factors = [];
      for (const o of m[Vocabulary.factors_OP]) {
        this.factors.push(FactorBase.createFromJson(o) as FactorBase);
      }
    }
    if (m[Vocabulary.palette_OP] == null) {
      this.palette = createFromRegistry(Vocabulary.Palette_CLASS, undefined) as PaletteBase;
    } else {
      this.palette = PaletteBase.createFromJson(m[Vocabulary.palette_OP]) as PaletteBase;
    }
  }

  static createFromJson(m: Record<string, any>): ColorsBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.Colors_CLASS) {
      return createFromRegistry(kind, m) as ColorsBase;
    }
    throw new Error("bad kind: " + kind + " for class Colors in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.Colors_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.Colors_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factors_OP] = this.factors.map((x: any) => x.toJson());
    m[Vocabulary.palette_OP] = this.palette === null ? null : this.palette.toJson();
    return m;
  }

}

export class ApiCallProfileBase extends ProfileBase {
  nCalls!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.nCalls = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ApiCallProfile_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.nCalls = m[Vocabulary.nCalls_DP];
  }

  static createFromJson(m: Record<string, any>): ApiCallProfileBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ApiCallProfile_CLASS) {
      return createFromRegistry(kind, m) as ApiCallProfileBase;
    }
    throw new Error("bad kind: " + kind + " for class ApiCallProfile in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ApiCallProfile_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ApiCallProfile_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.nCalls_DP] = this.nCalls;
    return m;
  }

}

export class CompositeRelationBase extends RelationBase {
  joinOperators!: JoinOperatorBase[];
  mainRelation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.joinOperators = [];
      this.mainRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.CompositeRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.joinOperators_OP] == null) {
      this.joinOperators = [];
    } else {
      this.joinOperators = [];
      for (const o of m[Vocabulary.joinOperators_OP]) {
        this.joinOperators.push(JoinOperatorBase.createFromJson(o) as JoinOperatorBase);
      }
    }
    if (m[Vocabulary.mainRelation_OP] == null) {
      this.mainRelation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.mainRelation = RelationBase.createFromJson(m[Vocabulary.mainRelation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): CompositeRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.CompositeRelation_CLASS) {
      return createFromRegistry(kind, m) as CompositeRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class CompositeRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.CompositeRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.CompositeRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.joinOperators_OP] = this.joinOperators.map((x: any) => x.toJson());
    m[Vocabulary.mainRelation_OP] = this.mainRelation === null ? null : this.mainRelation.toJson();
    return m;
  }

}

export class TypedStringBase extends TypedValueBase {
  value!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.value = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TypedString_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.value = m[Vocabulary.value_DP];
  }

  static createFromJson(m: Record<string, any>): TypedStringBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TypedString_CLASS) {
      return createFromRegistry(kind, m) as TypedStringBase;
    }
    throw new Error("bad kind: " + kind + " for class TypedString in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TypedString_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TypedString_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.value_DP] = this.value;
    return m;
  }

}

export class GitProjectTaskBase extends TaskBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GitProjectTask_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): GitProjectTaskBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GitProjectTask_CLASS) {
      return createFromRegistry(kind, m) as GitProjectTaskBase;
    }
    throw new Error("bad kind: " + kind + " for class GitProjectTask in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GitProjectTask_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GitProjectTask_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class PersistentChannelEventBase extends EventBase {
  channel!: string;
  event!: EventBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.channel = '';
      this.event = createFromRegistry(Vocabulary.Event_CLASS, undefined) as EventBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.PersistentChannelEvent_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.channel = m[Vocabulary.channel_DP];
    if (m[Vocabulary.event_OP] == null) {
      this.event = createFromRegistry(Vocabulary.Event_CLASS, undefined) as EventBase;
    } else {
      this.event = EventBase.createFromJson(m[Vocabulary.event_OP]) as EventBase;
    }
  }

  static createFromJson(m: Record<string, any>): PersistentChannelEventBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.PersistentChannelEvent_CLASS) {
      return createFromRegistry(kind, m) as PersistentChannelEventBase;
    }
    throw new Error("bad kind: " + kind + " for class PersistentChannelEvent in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.PersistentChannelEvent_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.PersistentChannelEvent_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.channel_DP] = this.channel;
    m[Vocabulary.event_OP] = this.event === null ? null : this.event.toJson();
    return m;
  }

}

export class ComputedTableSchemaBase extends SchemaBase {
  query!: CubeQueryBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.query = createFromRegistry(Vocabulary.CubeQuery_CLASS, undefined) as CubeQueryBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ComputedTableSchema_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.query_OP] == null) {
      this.query = createFromRegistry(Vocabulary.CubeQuery_CLASS, undefined) as CubeQueryBase;
    } else {
      this.query = CubeQueryBase.createFromJson(m[Vocabulary.query_OP]) as CubeQueryBase;
    }
  }

  static createFromJson(m: Record<string, any>): ComputedTableSchemaBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ComputedTableSchema_CLASS) {
      return createFromRegistry(kind, m) as ComputedTableSchemaBase;
    }
    throw new Error("bad kind: " + kind + " for class ComputedTableSchema in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ComputedTableSchema_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ComputedTableSchema_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.query_OP] = this.query === null ? null : this.query.toJson();
    return m;
  }

}

export class TablePropertiesBase extends SciObjectBase {
  name!: string;
  sortOrder!: string[];
  ascending!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.name = '';
      this.sortOrder = [];
      this.ascending = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.TableProperties_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.name = m[Vocabulary.name_DP];
    if (m[Vocabulary.sortOrder_DP] == null) {
      this.sortOrder = [];
    } else {
      this.sortOrder = m[Vocabulary.sortOrder_DP];
    }
    this.ascending = m[Vocabulary.ascending_DP];
  }

  static createFromJson(m: Record<string, any>): TablePropertiesBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.TableProperties_CLASS) {
      return createFromRegistry(kind, m) as TablePropertiesBase;
    }
    throw new Error("bad kind: " + kind + " for class TableProperties in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.TableProperties_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.TableProperties_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.name_DP] = this.name;
    m[Vocabulary.sortOrder_DP] = this.sortOrder;
    m[Vocabulary.ascending_DP] = this.ascending;
    return m;
  }

}

export class MappingFactorBase extends MetaFactorBase {
  factorName!: string;
  isSingle!: boolean;
  isRequired!: boolean;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.factorName = '';
      this.isSingle = true;
      this.isRequired = true;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.MappingFactor_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.factorName = m[Vocabulary.factorName_DP];
    this.isSingle = m[Vocabulary.isSingle_DP];
    this.isRequired = m[Vocabulary.isRequired_DP];
  }

  static createFromJson(m: Record<string, any>): MappingFactorBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.MappingFactor_CLASS) {
      return createFromRegistry(kind, m) as MappingFactorBase;
    }
    throw new Error("bad kind: " + kind + " for class MappingFactor in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.MappingFactor_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.MappingFactor_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.factorName_DP] = this.factorName;
    m[Vocabulary.isSingle_DP] = this.isSingle;
    m[Vocabulary.isRequired_DP] = this.isRequired;
    return m;
  }

}

export class ZipSummaryBase extends SciObjectBase {
  totalEntries!: number;
  totalSize!: number;
  totalCompressedSize!: number;
  fileCount!: number;
  directoryCount!: number;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.totalEntries = 0;
      this.totalSize = 0;
      this.totalCompressedSize = 0;
      this.fileCount = 0;
      this.directoryCount = 0;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.ZipSummary_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.totalEntries = m[Vocabulary.totalEntries_DP];
    this.totalSize = m[Vocabulary.totalSize_DP];
    this.totalCompressedSize = m[Vocabulary.totalCompressedSize_DP];
    this.fileCount = m[Vocabulary.fileCount_DP];
    this.directoryCount = m[Vocabulary.directoryCount_DP];
  }

  static createFromJson(m: Record<string, any>): ZipSummaryBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.ZipSummary_CLASS) {
      return createFromRegistry(kind, m) as ZipSummaryBase;
    }
    throw new Error("bad kind: " + kind + " for class ZipSummary in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.ZipSummary_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.ZipSummary_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.totalEntries_DP] = this.totalEntries;
    m[Vocabulary.totalSize_DP] = this.totalSize;
    m[Vocabulary.totalCompressedSize_DP] = this.totalCompressedSize;
    m[Vocabulary.fileCount_DP] = this.fileCount;
    m[Vocabulary.directoryCount_DP] = this.directoryCount;
    return m;
  }

}

export class SubscriptionPlanBase extends DocumentBase {
  providerKey!: string;
  paymentProviderPlanId!: string;
  checkoutSessionId!: string;
  subscriptionId!: string;
  status!: string;
  paymentMethodStatus!: string;
  ip!: string;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.providerKey = '';
      this.paymentProviderPlanId = '';
      this.checkoutSessionId = '';
      this.subscriptionId = '';
      this.status = '';
      this.paymentMethodStatus = '';
      this.ip = '';
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.SubscriptionPlan_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.providerKey = m[Vocabulary.providerKey_DP];
    this.paymentProviderPlanId = m[Vocabulary.paymentProviderPlanId_DP];
    this.checkoutSessionId = m[Vocabulary.checkoutSessionId_DP];
    this.subscriptionId = m[Vocabulary.subscriptionId_DP];
    this.status = m[Vocabulary.status_DP];
    this.paymentMethodStatus = m[Vocabulary.paymentMethodStatus_DP];
    this.ip = m[Vocabulary.ip_DP];
  }

  static createFromJson(m: Record<string, any>): SubscriptionPlanBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.SubscriptionPlan_CLASS) {
      return createFromRegistry(kind, m) as SubscriptionPlanBase;
    }
    throw new Error("bad kind: " + kind + " for class SubscriptionPlan in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.SubscriptionPlan_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.SubscriptionPlan_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.providerKey_DP] = this.providerKey;
    m[Vocabulary.paymentProviderPlanId_DP] = this.paymentProviderPlanId;
    m[Vocabulary.checkoutSessionId_DP] = this.checkoutSessionId;
    m[Vocabulary.subscriptionId_DP] = this.subscriptionId;
    m[Vocabulary.status_DP] = this.status;
    m[Vocabulary.paymentMethodStatus_DP] = this.paymentMethodStatus;
    m[Vocabulary.ip_DP] = this.ip;
    return m;
  }

}

export class FormulaPropertyBase extends StringPropertyBase {

  constructor(m?: any) {
    if (m !== undefined) {
      super();
      this.fromJson(m);
    } else {
      super();
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.FormulaProperty_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
  }

  static createFromJson(m: Record<string, any>): FormulaPropertyBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.FormulaProperty_CLASS) {
      return createFromRegistry(kind, m) as FormulaPropertyBase;
    }
    throw new Error("bad kind: " + kind + " for class FormulaProperty in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.FormulaProperty_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.FormulaProperty_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    return m;
  }

}

export class GroupByRelationBase extends RelationBase {
  group!: string[];
  relation!: RelationBase;

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.group = [];
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.GroupByRelation_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    if (m[Vocabulary.group_DP] == null) {
      this.group = [];
    } else {
      this.group = m[Vocabulary.group_DP];
    }
    if (m[Vocabulary.relation_OP] == null) {
      this.relation = createFromRegistry(Vocabulary.Relation_CLASS, undefined) as RelationBase;
    } else {
      this.relation = RelationBase.createFromJson(m[Vocabulary.relation_OP]) as RelationBase;
    }
  }

  static createFromJson(m: Record<string, any>): GroupByRelationBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.GroupByRelation_CLASS) {
      return createFromRegistry(kind, m) as GroupByRelationBase;
    }
    throw new Error("bad kind: " + kind + " for class GroupByRelation in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.GroupByRelation_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.GroupByRelation_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.relation_OP] = this.relation === null ? null : this.relation.toJson();
    m[Vocabulary.group_DP] = this.group;
    return m;
  }

}

export class UserSecretBase extends PersistentObjectBase {
  userId!: string;
  salt!: string;
  hashPassword!: string;
  meta!: PairBase[];

  constructor(m?: any) {
    if (m === undefined) {
      super();
      this.userId = '';
      this.salt = '';
      this.hashPassword = '';
      this.meta = [];
    } else {
      super();
      this.fromJson(m);
    }
  }

  override fromJson(m: Record<string, any>): void {
    super.fromJson(m);
    this.subKind = m[Vocabulary.SUBKIND] ?? null;
    if (this.subKind === null && m[Vocabulary.KIND] !== Vocabulary.UserSecret_CLASS) {
      this.subKind = m[Vocabulary.KIND] ?? null;
    }
    this.userId = m[Vocabulary.userId_DP];
    this.salt = m[Vocabulary.salt_DP];
    this.hashPassword = m[Vocabulary.hashPassword_DP];
    if (m[Vocabulary.meta_OP] == null) {
      this.meta = [];
    } else {
      this.meta = [];
      for (const o of m[Vocabulary.meta_OP]) {
        this.meta.push(PairBase.createFromJson(o) as PairBase);
      }
    }
  }

  static createFromJson(m: Record<string, any>): UserSecretBase {
    const kind = m[Vocabulary.KIND];
    if (kind === Vocabulary.UserSecret_CLASS) {
      return createFromRegistry(kind, m) as UserSecretBase;
    }
    throw new Error("bad kind: " + kind + " for class UserSecret in createFromJson");
  }

  override toJson(): Record<string, any> {
    const m = super.toJson();
    m[Vocabulary.KIND] = Vocabulary.UserSecret_CLASS;
    if (this.subKind !== null && this.subKind !== Vocabulary.UserSecret_CLASS) {
      m[Vocabulary.SUBKIND] = this.subKind;
    } else {
      delete m[Vocabulary.SUBKIND];
    }
    m[Vocabulary.userId_DP] = this.userId;
    m[Vocabulary.salt_DP] = this.salt;
    m[Vocabulary.hashPassword_DP] = this.hashPassword;
    m[Vocabulary.meta_OP] = this.meta.map((x: any) => x.toJson());
    return m;
  }

}

