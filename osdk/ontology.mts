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
  description: "Common governed interface for cloud-itonami/app-itonami-air-dcs under ADR-2608130100 and ADR-0093.",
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

export const objCheckInRecord = defineObject({
  apiName: "CheckInRecord",
  displayName: "Check-In Record",
  pluralDisplayName: "Check-In Records",
  description: "A passenger check-in event for a specific flight, capturing seat assignment, boarding pass issuance, and check-in status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passengerRef: str(),
    flightNumber: str(),
    seatAssignment: str(),
    boardingPassIssued: bool(),
    checkInTimestamp: ts(),
    checkInChannel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBaggageItem = defineObject({
  apiName: "BaggageItem",
  displayName: "Baggage Item",
  pluralDisplayName: "Baggage Items",
  description: "A single piece of checked or cabin baggage tracked through acceptance, reconciliation, and loading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tagNumber: str(),
    weightKg: dbl(),
    flightNumber: str(),
    status: str(),
    acceptanceTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoadSheet = defineObject({
  apiName: "LoadSheet",
  displayName: "Load Sheet",
  pluralDisplayName: "Load Sheets",
  description: "A computed load sheet for a flight detailing weight and balance distribution across cargo holds and passenger zones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    totalPayloadKg: dbl(),
    fuelKg: dbl(),
    trimSetting: dbl(),
    computedAt: ts(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApisTransmission = defineObject({
  apiName: "ApisTransmission",
  displayName: "APIS Transmission",
  pluralDisplayName: "APIS Transmissions",
  description: "An Advance Passenger Information System transmission record for a flight, carrying passenger identity and travel document data to border authorities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    passengerCount: int(),
    transmittedAt: ts(),
    acknowledged: bool(),
    destinationCountry: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTurnaroundEvent = defineObject({
  apiName: "TurnaroundEvent",
  displayName: "Turnaround Event",
  pluralDisplayName: "Turnaround Events",
  description: "A tracked event in the aircraft turnaround process, from gate arrival through departure, with timing and status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftReg: str(),
    gate: str(),
    eventPhase: str(),
    eventTimestamp: ts(),
    isOnTime: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoardingPass = defineObject({
  apiName: "BoardingPass",
  displayName: "Boarding Pass",
  pluralDisplayName: "Boarding Passes",
  description: "An issued boarding pass record linking a passenger to a specific flight and seat for departure control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passengerRef: str(),
    flightNumber: str(),
    seatAssignment: str(),
    issuanceTimestamp: ts(),
    boardingGroup: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCheckInHasBoardingPass = defineLink({
  apiName: "checkInHasBoardingPass",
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

export const linkBaggageAssignedToFlight = defineLink({
  apiName: "baggageAssignedToFlight",
  one: {
    object: objBaggageItem,
    metadata: {
      apiName: "baggageItems",
      displayName: "baggageItems",
      pluralDisplayName: "baggageItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoadSheet,
    metadata: {
      apiName: "loadSheet",
      displayName: "loadSheet",
      pluralDisplayName: "loadSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadSheetForApis = defineLink({
  apiName: "loadSheetForApis",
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

export const linkTurnaroundCoversFlight = defineLink({
  apiName: "turnaroundCoversFlight",
  one: {
    object: objTurnaroundEvent,
    metadata: {
      apiName: "checkInRecords",
      displayName: "checkInRecords",
      pluralDisplayName: "checkInRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckInRecord,
    metadata: {
      apiName: "turnaroundEvent",
      displayName: "turnaroundEvent",
      pluralDisplayName: "turnaroundEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApisPassengerBoarding = defineLink({
  apiName: "apisPassengerBoarding",
  one: {
    object: objApisTransmission,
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
      apiName: "apisTransmission",
      displayName: "apisTransmission",
      pluralDisplayName: "apisTransmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssueBoardingPass = defineCreateObjectAction({
  objectType: objBoardingPass,
  apiName: "issue-boarding-pass",
  displayName: "Issue Boarding Pass",
  description: "Issues a boarding pass for a passenger on a given flight, assigning a seat and boarding group.",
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

export const actionAcceptBaggage = defineCreateObjectAction({
  objectType: objBaggageItem,
  apiName: "accept-baggage",
  displayName: "Accept Baggage",
  description: "Accepts a piece of baggage for a flight, recording weight and assigning a tag number.",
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
  description: "Computes or recomputes the weight-and-balance load sheet for a flight based on passenger and baggage data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    totalPayloadKg: reqDbl(),
    fuelKg: reqDbl(),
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
  description: "Sends an APIS transmission to border authorities for a flight's passenger manifest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    passengerCount: reqInt(),
    transmittedAt: reqTs(),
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
  description: "Records the progression of an aircraft through a turnaround phase with timing data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftReg: reqStr(),
    gate: reqStr(),
    eventPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessCheckIn = defineCreateObjectAction({
  objectType: objCheckInRecord,
  apiName: "process-check-in",
  displayName: "Process Check-In",
  description: "Processes a passenger check-in for a flight, triggering seat assignment and boarding pass issuance.",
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
