export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6224" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-622-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.huntingtrappinglogisticscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6224" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hunting & Trapping Logistics Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 6224 (Hunters and Trappers) logistics coordination, covering harvest records, equipment maintenance, supply procurement, and compliance tracking without weapon-firi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hunting-trapping-logistics-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarvestRecord": "entityId",
  "EquipmentItem": "entityId",
  "SupplyProcurement": "entityId",
  "ComplianceConcern": "entityId",
  "GovernorPolicy": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-harvest-record": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "schedule-equipment-operation": {
    "objectType": "EquipmentItem",
    "primaryKey": "entityId"
  },
  "flag-compliance-concern": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  },
  "coordinate-supply-or-equipment": {
    "objectType": "SupplyProcurement",
    "primaryKey": "entityId"
  },
  "resolve-compliance-concern": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  },
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
