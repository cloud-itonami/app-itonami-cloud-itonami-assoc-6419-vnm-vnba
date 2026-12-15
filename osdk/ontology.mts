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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6419-vnm-vnba under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by the VNBA for the banking sector under ISIC 6419.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    frameworkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberInstitution = defineObject({
  apiName: "MemberInstitution",
  displayName: "Member Institution",
  pluralDisplayName: "Member Institutions",
  description: "A banking or financial institution that is a member of the VNBA.",
  primaryKeyPropertyApiName: "institutionId",
  titlePropertyApiName: "institutionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    institutionId: str(),
    institutionName: str(),
    institutionType: str(),
    membershipDate: ts(),
    membershipStatus: str(),
    complianceScore: dbl(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An auditable fact record documenting a member institution's compliance status against a specific industry rule.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factSource: str(),
    factTimestamp: ts(),
    factContent: str(),
    isVerified: bool(),
    severityLevel: int(),
    institutionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger tracking changes to rules, memberships, or compliance facts.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    ledgerTimestamp: ts(),
    ledgerActor: str(),
    ledgerActionType: str(),
    ledgerHash: str(),
    ledgerChainIndex: int(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework",
  pluralDisplayName: "Regulatory Frameworks",
  description: "The overarching regulatory framework (ISIC 6419, SBV directives) under which VNBA rules operate.",
  primaryKeyPropertyApiName: "frameworkId",
  titlePropertyApiName: "frameworkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    frameworkId: str(),
    frameworkName: str(),
    isicCode: str(),
    iso3166Code: str(),
    issuingAuthority: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevision = defineObject({
  apiName: "RuleRevision",
  displayName: "Rule Revision",
  pluralDisplayName: "Rule Revisions",
  description: "A specific revision or amendment to an industry rule, tracked for version history.",
  primaryKeyPropertyApiName: "revisionId",
  titlePropertyApiName: "revisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revisionId: str(),
    revisionNumber: int(),
    revisionDate: ts(),
    revisionSummary: str(),
    isSuperseded: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleAppliesToInstitution = defineLink({
  apiName: "ruleAppliesToInstitution",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberInstitution,
    metadata: {
      apiName: "subjectInstitutions",
      displayName: "subjectInstitutions",
      pluralDisplayName: "subjectInstitutions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkInstitutionGeneratesFact = defineLink({
  apiName: "institutionGeneratesFact",
  one: {
    object: objMemberInstitution,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "sourceInstitution",
      displayName: "sourceInstitution",
      pluralDisplayName: "sourceInstitution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "institutionId",
});

export const linkFactRecordedInLedger = defineLink({
  apiName: "factRecordedInLedger",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceFact",
      displayName: "sourceFact",
      pluralDisplayName: "sourceFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkFrameworkGovernsRule = defineLink({
  apiName: "frameworkGovernsRule",
  one: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "governedRules",
      displayName: "governedRules",
      pluralDisplayName: "governedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "governingFramework",
      displayName: "governingFramework",
      pluralDisplayName: "governingFramework",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "frameworkId",
});

export const linkRuleHasRevision = defineLink({
  apiName: "ruleHasRevision",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleRevision,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Registers a new VNBA industry rule into the catalog with initial metadata and effective date.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Marks a compliance fact as independently verified by an authorized auditor.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factSource: reqStr(),
    factTimestamp: reqTs(),
    factContent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger chain with hash verification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    ledgerTimestamp: reqTs(),
    ledgerActor: reqStr(),
    ledgerActionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMemberStatus = defineCreateObjectAction({
  objectType: objMemberInstitution,
  apiName: "update-member-status",
  displayName: "Update Member Status",
  description: "Changes the membership status of an institution (active, suspended, or revoked).",
  status: "active",
  parameterConfiguration: {
    institutionId: reqStr(),
    institutionName: reqStr(),
    institutionType: reqStr(),
    membershipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRuleRevision = defineCreateObjectAction({
  objectType: objRuleRevision,
  apiName: "publish-rule-revision",
  displayName: "Publish Rule Revision",
  description: "Publishes a new revision of an existing industry rule and optionally supersedes the prior version.",
  status: "active",
  parameterConfiguration: {
    revisionId: reqStr(),
    revisionNumber: reqInt(),
    revisionDate: reqTs(),
    revisionSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
