import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HarvestRecord } from './HarvestRecord.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
import type { SupplyProcurement } from './SupplyProcurement.js';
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

export namespace EquipmentItem {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentCategory'
    | 'equipmentName'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastMaintenanceDate'
    | 'nextScheduledMaintenance'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly equipmentItem: $SingleLinkAccessor<HarvestRecord>;
    readonly equipmentItemRef4: $SingleLinkAccessor<GovernorPolicy>;
    readonly equipmentItemRef5: $SingleLinkAccessor<SupplyProcurement>;
  }

  export interface Props {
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
     *   display name: 'EquipmentCategory'
     */
    readonly equipmentCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EquipmentName'
     */
    readonly equipmentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceDate'
     */
    readonly lastMaintenanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NextScheduledMaintenance'
     */
    readonly nextScheduledMaintenance: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EquipmentItem, EquipmentItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentItem.Props = keyof EquipmentItem.Props,
  > = $Osdk.Instance<EquipmentItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentItem.Props = keyof EquipmentItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentItem.ObjectSet;
    props: EquipmentItem.Props;
    linksType: EquipmentItem.Links;
    strictProps: EquipmentItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EquipmentItem';
    description: 'A tracked piece of hunting/trapping equipment with maintenance scheduling and operational status. Non-weapon supplies only.';
    displayName: 'Equipment Item';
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
      equipmentItem: $ObjectMetadata.Link<HarvestRecord, false>;
      equipmentItemRef4: $ObjectMetadata.Link<GovernorPolicy, false>;
      equipmentItemRef5: $ObjectMetadata.Link<SupplyProcurement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EquipmentCategory'
       */
      equipmentCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentName'
       */
      equipmentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceDate'
       */
      lastMaintenanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NextScheduledMaintenance'
       */
      nextScheduledMaintenance: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.EquipmentItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentItem = {
  type: 'object',
  apiName: 'EquipmentItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentItem',
  },
} satisfies EquipmentItem & { internalDoNotUseMetadata: { rid: string } } as EquipmentItem;
