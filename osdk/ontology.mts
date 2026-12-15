import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-bol under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated operator (e.g. a cloud-itonami-cofog, isco, unspsc, or ISIC blueprint fork) seeking Bolivian market entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    nitNumber: str(),
    registrationDate: ts(),
    isForeignEntity: bool(),
    annualRevenueBoliviano: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrationProcedure = defineObject({
  apiName: "RegistrationProcedure",
  displayName: "Registration Procedure",
  pluralDisplayName: "Registration Procedures",
  description: "A specific public-sector registration step (business, tax, procurement) governed by Bolivian law and decree.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureName: str(),
    legalBasis: str(),
    responsibleAuthority: str(),
    estimatedDurationDays: int(),
    isMandatory: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFinding = defineObject({
  apiName: "ComplianceFinding",
  displayName: "Compliance Finding",
  pluralDisplayName: "Compliance Findings",
  description: "A finding produced by the Market-Entry Compliance Governor during evaluation of an operator's registration status.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    findingCode: str(),
    severity: str(),
    detectedAt: ts(),
    isResolved: bool(),
    resolutionNotes: str(),
    evaluationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOpportunity = defineObject({
  apiName: "ProcurementOpportunity",
  displayName: "Procurement Opportunity",
  pluralDisplayName: "Procurement Opportunitys",
  description: "A Bolivian public-procurement opportunity that an operator may be eligible to bid on.",
  primaryKeyPropertyApiName: "opportunityId",
  titlePropertyApiName: "opportunityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    opportunityId: str(),
    title: str(),
    estimatedValueBoliviano: dbl(),
    publicationDate: ts(),
    deadlineDate: ts(),
    requiresLocalContent: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryReference = defineObject({
  apiName: "RegulatoryReference",
  displayName: "Regulatory Reference",
  pluralDisplayName: "Regulatory References",
  description: "An official legal instrument, decree, or regulation cited as the spec-basis for compliance evaluation.",
  primaryKeyPropertyApiName: "referenceId",
  titlePropertyApiName: "referenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    referenceId: str(),
    referenceCode: str(),
    referenceTitle: str(),
    effectiveDate: ts(),
    isCurrent: bool(),
    issuingBody: str(),
    findingId: str(),
    procedureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorEvaluation = defineObject({
  apiName: "GovernorEvaluation",
  displayName: "Governor Evaluation",
  pluralDisplayName: "Governor Evaluations",
  description: "A single evaluation run of the Market-Entry Compliance Governor against an operator's registration state.",
  primaryKeyPropertyApiName: "evaluationId",
  titlePropertyApiName: "evaluationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evaluationId: str(),
    evaluatedAt: ts(),
    totalFindings: int(),
    criticalFindings: int(),
    isApproved: bool(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistrationProcedure = defineLink({
  apiName: "operatorHasRegistrationProcedure",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registrationProcedures",
      displayName: "registrationProcedures",
      pluralDisplayName: "registrationProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationProcedure,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEvaluationProducedFinding = defineLink({
  apiName: "governorEvaluationProducedFinding",
  one: {
    object: objGovernorEvaluation,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFinding,
    metadata: {
      apiName: "evaluation",
      displayName: "evaluation",
      pluralDisplayName: "evaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evaluationId",
});

export const linkComplianceFindingReferencesRegulation = defineLink({
  apiName: "complianceFindingReferencesRegulation",
  one: {
    object: objComplianceFinding,
    metadata: {
      apiName: "regulatoryReferences",
      displayName: "regulatoryReferences",
      pluralDisplayName: "regulatoryReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryReference,
    metadata: {
      apiName: "finding",
      displayName: "finding",
      pluralDisplayName: "finding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkOperatorEligibleForOpportunity = defineLink({
  apiName: "operatorEligibleForOpportunity",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "eligibleOpportunities",
      displayName: "eligibleOpportunities",
      pluralDisplayName: "eligibleOpportunities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementOpportunity,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationProcedureGovernedByReference = defineLink({
  apiName: "registrationProcedureGovernedByReference",
  one: {
    object: objRegistrationProcedure,
    metadata: {
      apiName: "governingReferences",
      displayName: "governingReferences",
      pluralDisplayName: "governingReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryReference,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procedureId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Create a new operator entity record with NIT/SIN tax registration details for Bolivian market-entry evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    nitNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceEvaluation = defineCreateObjectAction({
  objectType: objGovernorEvaluation,
  apiName: "run-compliance-evaluation",
  displayName: "Run Compliance Evaluation",
  description: "Execute the Market-Entry Compliance Governor against an operator to produce findings including stale-registration-authority and incumplido-list checks.",
  status: "active",
  parameterConfiguration: {
    evaluationId: reqStr(),
    evaluatedAt: reqTs(),
    totalFindings: reqInt(),
    criticalFindings: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceFinding = defineCreateObjectAction({
  objectType: objComplianceFinding,
  apiName: "resolve-compliance-finding",
  displayName: "Resolve Compliance Finding",
  description: "Mark a compliance finding as resolved after the operator has remediated the identified issue.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingCode: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementOpportunity = defineCreateObjectAction({
  objectType: objProcurementOpportunity,
  apiName: "publish-procurement-opportunity",
  displayName: "Publish Procurement Opportunity",
  description: "Record a new Bolivian public-procurement opportunity with estimated value and local-content requirements.",
  status: "active",
  parameterConfiguration: {
    opportunityId: reqStr(),
    title: reqStr(),
    estimatedValueBoliviano: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRegulatoryReferenceStatus = defineCreateObjectAction({
  objectType: objRegulatoryReference,
  apiName: "update-regulatory-reference-status",
  displayName: "Update Regulatory Reference Status",
  description: "Mark a regulatory reference as current or superseded based on decree updates (e.g. FUNDEMPRESA wound-down vs. SEPREC current authority).",
  status: "active",
  parameterConfiguration: {
    referenceId: reqStr(),
    referenceCode: reqStr(),
    referenceTitle: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
