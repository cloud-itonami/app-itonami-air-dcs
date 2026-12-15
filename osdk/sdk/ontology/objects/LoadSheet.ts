import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BaggageItem } from './BaggageItem.js';
import type { ApisTransmission } from './ApisTransmission.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LoadSheet {
  export type PropertyKeys =
    | 'computedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flightNumber'
    | 'fuelKg'
    | 'governanceStatus'
    | 'isFinal'
    | 'totalPayloadKg'
    | 'trimSetting'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly apisTransmissions: ApisTransmission.ObjectSet;
    readonly loadSheet: $SingleLinkAccessor<BaggageItem>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlightNumber'
     */
    readonly flightNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FuelKg'
     */
    readonly fuelKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFinal'
     */
    readonly isFinal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalPayloadKg'
     */
    readonly totalPayloadKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrimSetting'
     */
    readonly trimSetting: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LoadSheet, LoadSheet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LoadSheet.Props = keyof LoadSheet.Props,
  > = $Osdk.Instance<LoadSheet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LoadSheet.Props = keyof LoadSheet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LoadSheet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LoadSheet';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LoadSheet.ObjectSet;
    props: LoadSheet.Props;
    linksType: LoadSheet.Links;
    strictProps: LoadSheet.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LoadSheet';
    description: 'A computed load sheet for a flight detailing weight and balance distribution across cargo holds and passenger zones.';
    displayName: 'Load Sheet';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      apisTransmissions: $ObjectMetadata.Link<ApisTransmission, true>;
      loadSheet: $ObjectMetadata.Link<BaggageItem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlightNumber'
       */
      flightNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FuelKg'
       */
      fuelKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFinal'
       */
      isFinal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalPayloadKg'
       */
      totalPayloadKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrimSetting'
       */
      trimSetting: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LoadSheet';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LoadSheet = {
  type: 'object',
  apiName: 'LoadSheet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LoadSheet',
  },
} satisfies LoadSheet & { internalDoNotUseMetadata: { rid: string } } as LoadSheet;
