import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transmitApis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCountry: {
      displayName: 'DestinationCountry';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    passengerCount: {
      displayName: 'PassengerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    transmittedAt: {
      displayName: 'TransmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Sends an APIS transmission to border authorities for a flight's passenger manifest.
   */
  export interface Params {
    readonly acknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCountry?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passengerCount: ActionParam.PrimitiveType<'integer'>;

    readonly transmittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sends an APIS transmission to border authorities for a flight's passenger manifest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transmitApis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transmitApis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sends an APIS transmission to border authorities for a flight's passenger manifest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationCountry]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} passengerCount
 * @param {ActionParam.PrimitiveType<"timestamp">} transmittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transmitApis extends ActionDefinition<transmitApis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transmitApis';
    description: "Sends an APIS transmission to border authorities for a flight's passenger manifest.";
    displayName: 'Transmit APIS';
    modifiedEntities: {
      ApisTransmission: {
        created: true;
        modified: false;
      };
    };
    parameters: transmitApis.ParamsDefinition;
    rid: 'ri.action.transmit-apis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transmit-apis';

    signatures: transmitApis.Signatures;
  };
  apiName: 'transmitApis';
  type: 'action';
  unsanitizedApiName: 'transmit-apis';
  osdkMetadata: typeof $osdkMetadata;
}

export const transmitApis: transmitApis = {
  apiName: 'transmitApis',
  type: 'action',
  unsanitizedApiName: 'transmit-apis',
  osdkMetadata: $osdkMetadata,
};
