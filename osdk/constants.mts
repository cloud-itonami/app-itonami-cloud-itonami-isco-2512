export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-251-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiisco2512" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2512" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Software Development Studio" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent software development studio (ISCO-08 2512) where a physical-office robot assists with hardware setup and workspace checks while a Dev Studio Governor gates a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-isco-2512-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudioProposal": "entityId",
  "DevStudioGovernor": "entityId",
  "PhysicalRobotTask": "entityId",
  "AuditLedgerEntry": "entityId",
  "StudioIdentity": "entityId",
  "BuildArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-build-proposal": {
    "objectType": "StudioProposal",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "DevStudioGovernor",
    "primaryKey": "entityId"
  },
  "assign-robot-task": {
    "objectType": "PhysicalRobotTask",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-studio-identity": {
    "objectType": "StudioIdentity",
    "primaryKey": "entityId"
  },
  "promote-build-artifact": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
