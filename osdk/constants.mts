export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-dcs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-dcs-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airdcsdeparturecontrol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirDcs" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air DCS Departure Control Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline departure control covering check-in, boarding pass issuance, baggage acceptance, load sheet computation, APIS transmission, and turnaround tracking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "airDcsDepartureControlToRepositoryAnchor",
    "fromObject": "CheckInRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "airDcsDepartureControlToCanonicalParent",
    "fromObject": "CheckInRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "BoardingPass": "entityId",
  "BaggageItem": "entityId",
  "LoadSheet": "entityId",
  "ApisTransmission": "entityId",
  "TurnaroundEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "process-check-in": {
    "objectType": "CheckInRecord",
    "primaryKey": "entityId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
