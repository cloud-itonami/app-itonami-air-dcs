import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processCheckIn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boardingPassIssued: {
      displayName: 'BoardingPassIssued';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    checkInChannel: {
      displayName: 'CheckInChannel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkInTimestamp: {
      displayName: 'CheckInTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flightNumber: {
      displayName: 'FlightNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passengerRef: {
      displayName: 'PassengerRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seatAssignment: {
      displayName: 'SeatAssignment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Processes a passenger check-in for a flight, triggering seat assignment and boarding pass issuance.
   */
  export interface Params {
    readonly boardingPassIssued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly checkInChannel?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkInTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passengerRef: ActionParam.PrimitiveType<'string'>;

    readonly seatAssignment: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes a passenger check-in for a flight, triggering seat assignment and boarding pass issuance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processCheckIn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processCheckIn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes a passenger check-in for a flight, triggering seat assignment and boarding pass issuance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [boardingPassIssued]
 * @param {ActionParam.PrimitiveType<"string">} [checkInChannel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkInTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} passengerRef
 * @param {ActionParam.PrimitiveType<"string">} seatAssignment
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processCheckIn extends ActionDefinition<processCheckIn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processCheckIn';
    description: 'Processes a passenger check-in for a flight, triggering seat assignment and boarding pass issuance.';
    displayName: 'Process Check-In';
    modifiedEntities: {
      CheckInRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: processCheckIn.ParamsDefinition;
    rid: 'ri.action.process-check-in';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-check-in';

    signatures: processCheckIn.Signatures;
  };
  apiName: 'processCheckIn';
  type: 'action';
  unsanitizedApiName: 'process-check-in';
  osdkMetadata: typeof $osdkMetadata;
}

export const processCheckIn: processCheckIn = {
  apiName: 'processCheckIn',
  type: 'action',
  unsanitizedApiName: 'process-check-in',
  osdkMetadata: $osdkMetadata,
};
