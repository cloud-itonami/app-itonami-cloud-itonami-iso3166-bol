import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runComplianceEvaluation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criticalFindings: {
      displayName: 'CriticalFindings';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVersion: {
      displayName: 'GovernorVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalFindings: {
      displayName: 'TotalFindings';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute the Market-Entry Compliance Governor against an operator to produce findings including stale-registration-authority and incumplido-list checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criticalFindings: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly evaluationId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalFindings: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the Market-Entry Compliance Governor against an operator to produce findings including stale-registration-authority and incumplido-list checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runComplianceEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runComplianceEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the Market-Entry Compliance Governor against an operator to produce findings including stale-registration-authority and incumplido-list checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} criticalFindings
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} evaluationId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVersion]
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} totalFindings
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runComplianceEvaluation extends ActionDefinition<runComplianceEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runComplianceEvaluation';
    description: 'Execute the Market-Entry Compliance Governor against an operator to produce findings including stale-registration-authority and incumplido-list checks.';
    displayName: 'Run Compliance Evaluation';
    modifiedEntities: {
      GovernorEvaluation: {
        created: true;
        modified: false;
      };
    };
    parameters: runComplianceEvaluation.ParamsDefinition;
    rid: 'ri.action.run-compliance-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-compliance-evaluation';

    signatures: runComplianceEvaluation.Signatures;
  };
  apiName: 'runComplianceEvaluation';
  type: 'action';
  unsanitizedApiName: 'run-compliance-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runComplianceEvaluation: runComplianceEvaluation = {
  apiName: 'runComplianceEvaluation',
  type: 'action',
  unsanitizedApiName: 'run-compliance-evaluation',
  osdkMetadata: $osdkMetadata,
};
