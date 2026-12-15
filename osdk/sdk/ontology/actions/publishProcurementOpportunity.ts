import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementOpportunity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    estimatedValueBoliviano: {
      displayName: 'EstimatedValueBoliviano';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    opportunityId: {
      displayName: 'OpportunityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresLocalContent: {
      displayName: 'RequiresLocalContent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    title: {
      displayName: 'Title';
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
   * Record a new Bolivian public-procurement opportunity with estimated value and local-content requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValueBoliviano: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly opportunityId: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresLocalContent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new Bolivian public-procurement opportunity with estimated value and local-content requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementOpportunity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementOpportunity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new Bolivian public-procurement opportunity with estimated value and local-content requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadlineDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueBoliviano
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} opportunityId
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresLocalContent]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementOpportunity extends ActionDefinition<publishProcurementOpportunity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementOpportunity';
    description: 'Record a new Bolivian public-procurement opportunity with estimated value and local-content requirements.';
    displayName: 'Publish Procurement Opportunity';
    modifiedEntities: {
      ProcurementOpportunity: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementOpportunity.ParamsDefinition;
    rid: 'ri.action.publish-procurement-opportunity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-opportunity';

    signatures: publishProcurementOpportunity.Signatures;
  };
  apiName: 'publishProcurementOpportunity';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-opportunity';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementOpportunity: publishProcurementOpportunity = {
  apiName: 'publishProcurementOpportunity',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-opportunity',
  osdkMetadata: $osdkMetadata,
};
