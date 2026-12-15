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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6224 under ADR-2608130100 and ADR-0093.",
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

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "A logged record of a catch or harvest event by a hunter/trapper, including species, location, and quantity data. This is a logistics record only — no harvest-timing decision author",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesCode: str(),
    harvestDate: ts(),
    quantity: int(),
    locationLat: dbl(),
    locationLon: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentItem = defineObject({
  apiName: "EquipmentItem",
  displayName: "Equipment Item",
  pluralDisplayName: "Equipment Items",
  description: "A tracked piece of hunting/trapping equipment with maintenance scheduling and operational status. Non-weapon supplies only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    equipmentCategory: str(),
    lastMaintenanceDate: ts(),
    nextScheduledMaintenance: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for non-weapon supplies needed for hunting/trapping operations, including order tracking and delivery status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyDescription: str(),
    orderDate: ts(),
    estimatedDeliveryDate: ts(),
    totalCost: dbl(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceConcern = defineObject({
  apiName: "ComplianceConcern",
  displayName: "Compliance Concern",
  pluralDisplayName: "Compliance Concerns",
  description: "A flagged compliance concern related to hunting/trapping operations, tracked through resolution by the governor-gated actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    flaggedDate: ts(),
    severityLevel: int(),
    isResolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the hunting-trapping governor to gate actor operations and ensure structural authority boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    isActive: bool(),
    enforcedSince: ts(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A profile for a hunter/trapper operator who maintains their own operating records through the coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    regionCode: str(),
    registrationDate: ts(),
    totalHarvestRecords: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHarvestRecordedByOperator = defineLink({
  apiName: "harvestRecordedByOperator",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "operatorProfile",
      displayName: "operatorProfile",
      pluralDisplayName: "operatorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentUsedInHarvest = defineLink({
  apiName: "equipmentUsedInHarvest",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecordsViaEquipmentUsedInHarvest",
      displayName: "harvestRecordsViaEquipmentUsedInHarvest",
      pluralDisplayName: "harvestRecordsViaEquipmentUsedInHarvest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentItem,
    metadata: {
      apiName: "equipmentItem",
      displayName: "equipmentItem",
      pluralDisplayName: "equipmentItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceConcernFlaggedForHarvest = defineLink({
  apiName: "complianceConcernFlaggedForHarvest",
  one: {
    object: objComplianceConcern,
    metadata: {
      apiName: "complianceConcerns",
      displayName: "complianceConcerns",
      pluralDisplayName: "complianceConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecord",
      displayName: "harvestRecord",
      pluralDisplayName: "harvestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyEnforcedOnEquipment = defineLink({
  apiName: "governorPolicyEnforcedOnEquipment",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentItem,
    metadata: {
      apiName: "equipmentItemRef4",
      displayName: "equipmentItemRef4",
      pluralDisplayName: "equipmentItemRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyProcurementForEquipment = defineLink({
  apiName: "supplyProcurementForEquipment",
  one: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "supplyProcurements",
      displayName: "supplyProcurements",
      pluralDisplayName: "supplyProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentItem,
    metadata: {
      apiName: "equipmentItemRef5",
      displayName: "equipmentItemRef5",
      pluralDisplayName: "equipmentItemRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogHarvestRecord = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-record",
  displayName: "Log Harvest Record",
  description: "Creates a new harvest record entry in the logistics coordination system. This action records catch/harvest data only and does not authorize or time any harvest decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesCode: reqStr(),
    harvestDate: reqTs(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentOperation = defineCreateObjectAction({
  objectType: objEquipmentItem,
  apiName: "schedule-equipment-operation",
  displayName: "Schedule Equipment Operation",
  description: "Updates the maintenance schedule for a tracked equipment item, setting the next scheduled maintenance date and operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    equipmentCategory: reqStr(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceConcern = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "flag-compliance-concern",
  displayName: "Flag Compliance Concern",
  description: "Creates a new compliance concern flag associated with a harvest record or operational activity, routed to the governor for review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    flaggedDate: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrEquipment = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "coordinate-supply-or-equipment",
  displayName: "Coordinate Supply or Equipment",
  description: "Initiates or updates a supply procurement record for non-weapon supplies needed for hunting/trapping logistics operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyDescription: reqStr(),
    orderDate: reqTs(),
    estimatedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceConcern = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "resolve-compliance-concern",
  displayName: "Resolve Compliance Concern",
  description: "Marks a compliance concern as resolved with resolution notes, updating the concern status and severity tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    flaggedDate: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Creates a new operator profile for a hunter/trapper, establishing their identity within the logistics coordination system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    regionCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
