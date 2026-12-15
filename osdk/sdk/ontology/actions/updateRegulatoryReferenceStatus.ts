import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateRegulatoryReferenceStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingId: {
      displayName: 'FindingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingBody: {
      displayName: 'IssuingBody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    referenceCode: {
      displayName: 'ReferenceCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referenceId: {
      displayName: 'ReferenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referenceTitle: {
      displayName: 'ReferenceTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Mark a regulatory reference as current or superseded based on decree updates (e.g. FUNDEMPRESA wound-down vs. SEPREC current authority).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly referenceCode: ActionParam.PrimitiveType<'string'>;

    readonly referenceId: ActionParam.PrimitiveType<'string'>;

    readonly referenceTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a regulatory reference as current or superseded based on decree updates (e.g. FUNDEMPRESA wound-down vs. SEPREC current authority).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRegulatoryReferenceStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRegulatoryReferenceStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a regulatory reference as current or superseded based on decree updates (e.g. FUNDEMPRESA wound-down vs. SEPREC current authority).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"string">} [issuingBody]
 * @param {ActionParam.PrimitiveType<"string">} [procedureId]
 * @param {ActionParam.PrimitiveType<"string">} referenceCode
 * @param {ActionParam.PrimitiveType<"string">} referenceId
 * @param {ActionParam.PrimitiveType<"string">} referenceTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateRegulatoryReferenceStatus extends ActionDefinition<updateRegulatoryReferenceStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRegulatoryReferenceStatus';
    description: 'Mark a regulatory reference as current or superseded based on decree updates (e.g. FUNDEMPRESA wound-down vs. SEPREC current authority).';
    displayName: 'Update Regulatory Reference Status';
    modifiedEntities: {
      RegulatoryReference: {
        created: true;
        modified: false;
      };
    };
    parameters: updateRegulatoryReferenceStatus.ParamsDefinition;
    rid: 'ri.action.update-regulatory-reference-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-regulatory-reference-status';

    signatures: updateRegulatoryReferenceStatus.Signatures;
  };
  apiName: 'updateRegulatoryReferenceStatus';
  type: 'action';
  unsanitizedApiName: 'update-regulatory-reference-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRegulatoryReferenceStatus: updateRegulatoryReferenceStatus = {
  apiName: 'updateRegulatoryReferenceStatus',
  type: 'action',
  unsanitizedApiName: 'update-regulatory-reference-status',
  osdkMetadata: $osdkMetadata,
};
