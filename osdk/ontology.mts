import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCheckInRecord = defineObject({
  apiName: "CheckInRecord",
  displayName: "Check-In Record",
  pluralDisplayName: "Check-In Records",
  description: "A passenger check-in event at the departure control counter or kiosk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passengerRef: str(),
    flightNumber: str(),
    seatAssignment: str(),
    checkInTimestamp: ts(),
    baggageCount: int(),
    specialAssistanceRequested: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoardingPass = defineObject({
  apiName: "BoardingPass",
  displayName: "Boarding Pass",
  pluralDisplayName: "Boarding Passes",
  description: "An issued boarding pass linked to a passenger check-in event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passengerRef: str(),
    flightNumber: str(),
    gateAssignment: str(),
    boardingZone: str(),
    issuanceTimestamp: ts(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBaggageItem = defineObject({
  apiName: "BaggageItem",
  displayName: "Baggage Item",
  pluralDisplayName: "Baggage Items",
  description: "A single piece of checked or cabin baggage tracked through acceptance and reconciliation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tagNumber: str(),
    weightKg: dbl(),
    flightNumber: str(),
    acceptedTimestamp: ts(),
    reconciled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadSheet = defineObject({
  apiName: "LoadSheet",
  displayName: "Load Sheet",
  pluralDisplayName: "Load Sheets",
  description: "A computed weight-and-balance load sheet for a specific flight departure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    departureAirport: str(),
    destinationAirport: str(),
    estimatedTakeoffWeight: dbl(),
    computedTimestamp: ts(),
    validated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApisTransmission = defineObject({
  apiName: "ApisTransmission",
  displayName: "APIS Transmission",
  pluralDisplayName: "APIS Transmissions",
  description: "An advance passenger information system transmission record for a flight manifest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    destinationCountry: str(),
    passengerCount: int(),
    transmittedTimestamp: ts(),
    acknowledged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTurnaroundEvent = defineObject({
  apiName: "TurnaroundEvent",
  displayName: "Turnaround Event",
  pluralDisplayName: "Turnaround Events",
  description: "A ground turnaround phase event tracking aircraft servicing between arrivals and departures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    airportCode: str(),
    phase: str(),
    eventTimestamp: ts(),
    onTime: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPassengerCheckInToBoardingPass = defineLink({
  apiName: "passengerCheckInToBoardingPass",
  one: {
    object: objCheckInRecord,
    metadata: {
      apiName: "boardingPasses",
      displayName: "boardingPasses",
      pluralDisplayName: "boardingPasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoardingPass,
    metadata: {
      apiName: "checkInRecord",
      displayName: "checkInRecord",
      pluralDisplayName: "checkInRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckInRecordToBaggageItem = defineLink({
  apiName: "checkInRecordToBaggageItem",
  one: {
    object: objCheckInRecord,
    metadata: {
      apiName: "baggageItems",
      displayName: "baggageItems",
      pluralDisplayName: "baggageItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBaggageItem,
    metadata: {
      apiName: "checkInRecord",
      displayName: "checkInRecord",
      pluralDisplayName: "checkInRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBaggageItemToLoadSheet = defineLink({
  apiName: "baggageItemToLoadSheet",
  one: {
    object: objBaggageItem,
    metadata: {
      apiName: "loadSheets",
      displayName: "loadSheets",
      pluralDisplayName: "loadSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadSheet,
    metadata: {
      apiName: "baggageItem",
      displayName: "baggageItem",
      pluralDisplayName: "baggageItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadSheetToApisTransmission = defineLink({
  apiName: "loadSheetToApisTransmission",
  one: {
    object: objLoadSheet,
    metadata: {
      apiName: "apisTransmissions",
      displayName: "apisTransmissions",
      pluralDisplayName: "apisTransmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApisTransmission,
    metadata: {
      apiName: "loadSheet",
      displayName: "loadSheet",
      pluralDisplayName: "loadSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTurnaroundEventToLoadSheet = defineLink({
  apiName: "turnaroundEventToLoadSheet",
  one: {
    object: objTurnaroundEvent,
    metadata: {
      apiName: "loadSheets",
      displayName: "loadSheets",
      pluralDisplayName: "loadSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadSheet,
    metadata: {
      apiName: "turnaroundEvent",
      displayName: "turnaroundEvent",
      pluralDisplayName: "turnaroundEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airDcsDepartureControlToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airDcsDepartureControlGovernedRecords",
      displayName: "airDcsDepartureControlGovernedRecords",
      pluralDisplayName: "airDcsDepartureControlGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckInRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "airDcsDepartureControlToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airDcsDepartureControlDomainItems",
      displayName: "airDcsDepartureControlDomainItems",
      pluralDisplayName: "airDcsDepartureControlDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckInRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProcessCheckIn = defineCreateObjectAction({
  objectType: objCheckInRecord,
  apiName: "process-check-in",
  displayName: "Process Check-In",
  description: "Processes a passenger check-in, assigning a seat and recording baggage count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passengerRef: reqStr(),
    flightNumber: reqStr(),
    seatAssignment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueBoardingPass = defineCreateObjectAction({
  objectType: objBoardingPass,
  apiName: "issue-boarding-pass",
  displayName: "Issue Boarding Pass",
  description: "Issues a boarding pass for a checked-in passenger with gate and zone assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passengerRef: reqStr(),
    flightNumber: reqStr(),
    gateAssignment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptBaggage = defineCreateObjectAction({
  objectType: objBaggageItem,
  apiName: "accept-baggage",
  displayName: "Accept Baggage",
  description: "Accepts a baggage item at the departure counter and assigns a tag number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tagNumber: reqStr(),
    weightKg: reqDbl(),
    flightNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeLoadSheet = defineCreateObjectAction({
  objectType: objLoadSheet,
  apiName: "compute-load-sheet",
  displayName: "Compute Load Sheet",
  description: "Computes weight-and-balance for a flight based on accepted baggage and passenger manifest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    departureAirport: reqStr(),
    destinationAirport: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransmitApis = defineCreateObjectAction({
  objectType: objApisTransmission,
  apiName: "transmit-apis",
  displayName: "Transmit APIS",
  description: "Transmits advance passenger information to the destination country authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    destinationCountry: reqStr(),
    passengerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceTurnaroundPhase = defineCreateObjectAction({
  objectType: objTurnaroundEvent,
  apiName: "advance-turnaround-phase",
  displayName: "Advance Turnaround Phase",
  description: "Advances the aircraft turnaround to the next servicing phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    airportCode: reqStr(),
    phase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
