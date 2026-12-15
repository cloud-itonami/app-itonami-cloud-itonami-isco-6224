import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateSupplyOrEquipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDeliveryDate: {
      displayName: 'EstimatedDeliveryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    supplyDescription: {
      displayName: 'SupplyDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Initiates or updates a supply procurement record for non-weapon supplies needed for hunting/trapping logistics operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDeliveryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly supplyDescription: ActionParam.PrimitiveType<'string'>;

    readonly totalCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or updates a supply procurement record for non-weapon supplies needed for hunting/trapping logistics operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateSupplyOrEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateSupplyOrEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or updates a supply procurement record for non-weapon supplies needed for hunting/trapping logistics operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} estimatedDeliveryDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"string">} supplyDescription
 * @param {ActionParam.PrimitiveType<"double">} [totalCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateSupplyOrEquipment extends ActionDefinition<coordinateSupplyOrEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateSupplyOrEquipment';
    description: 'Initiates or updates a supply procurement record for non-weapon supplies needed for hunting/trapping logistics operations.';
    displayName: 'Coordinate Supply or Equipment';
    modifiedEntities: {
      SupplyProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateSupplyOrEquipment.ParamsDefinition;
    rid: 'ri.action.coordinate-supply-or-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-supply-or-equipment';

    signatures: coordinateSupplyOrEquipment.Signatures;
  };
  apiName: 'coordinateSupplyOrEquipment';
  type: 'action';
  unsanitizedApiName: 'coordinate-supply-or-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateSupplyOrEquipment: coordinateSupplyOrEquipment = {
  apiName: 'coordinateSupplyOrEquipment',
  type: 'action',
  unsanitizedApiName: 'coordinate-supply-or-equipment',
  osdkMetadata: $osdkMetadata,
};
