import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceFinding } from './ComplianceFinding.js';
import type { RegistrationProcedure } from './RegistrationProcedure.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegulatoryReference {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingId'
    | 'governanceStatus'
    | 'isCurrent'
    | 'issuingBody'
    | 'procedureId'
    | 'referenceCode'
    | 'referenceId'
    | 'referenceTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly finding: $SingleLinkAccessor<ComplianceFinding>;
    readonly procedure: $SingleLinkAccessor<RegistrationProcedure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrent'
     */
    readonly isCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingBody'
     */
    readonly issuingBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureId'
     */
    readonly procedureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceCode'
     */
    readonly referenceCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceId'
     */
    readonly referenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReferenceTitle'
     */
    readonly referenceTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatoryReference, RegulatoryReference.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryReference.Props = keyof RegulatoryReference.Props,
  > = $Osdk.Instance<RegulatoryReference, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryReference.Props = keyof RegulatoryReference.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryReference extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryReference';
  primaryKeyApiName: 'referenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryReference.ObjectSet;
    props: RegulatoryReference.Props;
    linksType: RegulatoryReference.Links;
    strictProps: RegulatoryReference.StrictProps;
    requiredProps: 'referenceId';
    apiName: 'RegulatoryReference';
    description: 'An official legal instrument, decree, or regulation cited as the spec-basis for compliance evaluation.';
    displayName: 'Regulatory Reference';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      finding: $ObjectMetadata.Link<ComplianceFinding, false>;
      procedure: $ObjectMetadata.Link<RegistrationProcedure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'referenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrent'
       */
      isCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingBody'
       */
      issuingBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureId'
       */
      procedureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceCode'
       */
      referenceCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceId'
       */
      referenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceTitle'
       */
      referenceTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatoryReference';
    status: 'ACTIVE';
    titleProperty: 'referenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryReference = {
  type: 'object',
  apiName: 'RegulatoryReference',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'referenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryReference',
  },
} satisfies RegulatoryReference & { internalDoNotUseMetadata: { rid: string } } as RegulatoryReference;
