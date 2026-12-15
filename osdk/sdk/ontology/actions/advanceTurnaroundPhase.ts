import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceTurnaroundPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aircraftReg: {
      displayName: 'AircraftReg';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    eventPhase: {
      displayName: 'EventPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gate: {
      displayName: 'Gate';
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
    isOnTime: {
      displayName: 'IsOnTime';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Records the progression of an aircraft through a turnaround phase with timing data.
   */
  export interface Params {
    readonly aircraftReg: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventPhase: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gate: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnTime?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the progression of an aircraft through a turnaround phase with timing data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceTurnaroundPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceTurnaroundPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the progression of an aircraft through a turnaround phase with timing data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aircraftReg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [eventTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnTime]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceTurnaroundPhase extends ActionDefinition<advanceTurnaroundPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceTurnaroundPhase';
    description: 'Records the progression of an aircraft through a turnaround phase with timing data.';
    displayName: 'Advance Turnaround Phase';
    modifiedEntities: {
      TurnaroundEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceTurnaroundPhase.ParamsDefinition;
    rid: 'ri.action.advance-turnaround-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-turnaround-phase';

    signatures: advanceTurnaroundPhase.Signatures;
  };
  apiName: 'advanceTurnaroundPhase';
  type: 'action';
  unsanitizedApiName: 'advance-turnaround-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceTurnaroundPhase: advanceTurnaroundPhase = {
  apiName: 'advanceTurnaroundPhase',
  type: 'action',
  unsanitizedApiName: 'advance-turnaround-phase',
  osdkMetadata: $osdkMetadata,
};
