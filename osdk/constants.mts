export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-dcs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-dcs-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airdcsdeparturecontrol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirDcs" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air DCS Departure Control Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline departure control operations covering check-in, boarding pass issuance, baggage handling, load sheet computation, APIS transmission, and turnaround tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-dcs-departure-control-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CheckInRecord": "entityId",
  "BaggageItem": "entityId",
  "LoadSheet": "entityId",
  "ApisTransmission": "entityId",
  "TurnaroundEvent": "entityId",
  "BoardingPass": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-boarding-pass": {
    "objectType": "BoardingPass",
    "primaryKey": "entityId"
  },
  "accept-baggage": {
    "objectType": "BaggageItem",
    "primaryKey": "entityId"
  },
  "compute-load-sheet": {
    "objectType": "LoadSheet",
    "primaryKey": "entityId"
  },
  "transmit-apis": {
    "objectType": "ApisTransmission",
    "primaryKey": "entityId"
  },
  "advance-turnaround-phase": {
    "objectType": "TurnaroundEvent",
    "primaryKey": "entityId"
  },
  "process-check-in": {
    "objectType": "CheckInRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
