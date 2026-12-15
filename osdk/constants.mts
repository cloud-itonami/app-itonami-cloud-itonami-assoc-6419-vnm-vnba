export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-vnm-vnba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vnbaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419VnmVn" as const;
export const ONTOLOGY_DISPLAY_NAME = "VNBA Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Vietnam Banks Association (VNBA) industry self-regulatory rule catalog aligned to ISIC 6419, governing banking-sector compliance rules, member institutions, and audit-ledger facts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vnba-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MemberInstitution": "institutionId",
  "ComplianceFact": "factId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RegulatoryFramework": "frameworkId",
  "RuleRevision": "revisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-member-status": {
    "objectType": "MemberInstitution",
    "primaryKey": "institutionId"
  },
  "publish-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "revisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
