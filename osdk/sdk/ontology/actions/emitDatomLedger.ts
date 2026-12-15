import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDatomLedger {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archivedAt: {
      displayName: 'ArchivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contentHash: {
      displayName: 'ContentHash';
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
    datomCount: {
      displayName: 'DatomCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shardIndex: {
      displayName: 'ShardIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Emit a new datom entry into the append-only ledger shard for genome-graph provenance tracking.
   */
  export interface Params {
    readonly archivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shardIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emit a new datom entry into the append-only ledger shard for genome-graph provenance tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDatomLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDatomLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emit a new datom entry into the append-only ledger shard for genome-graph provenance tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [archivedAt]
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} datomCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"integer">} shardIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitDatomLedger extends ActionDefinition<emitDatomLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatomLedger';
    description: 'Emit a new datom entry into the append-only ledger shard for genome-graph provenance tracking.';
    displayName: 'Emit Datom Ledger Entry';
    modifiedEntities: {
      LedgerShard: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDatomLedger.ParamsDefinition;
    rid: 'ri.action.emit-datom-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-datom-ledger';

    signatures: emitDatomLedger.Signatures;
  };
  apiName: 'emitDatomLedger';
  type: 'action';
  unsanitizedApiName: 'emit-datom-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDatomLedger: emitDatomLedger = {
  apiName: 'emitDatomLedger',
  type: 'action',
  unsanitizedApiName: 'emit-datom-ledger',
  osdkMetadata: $osdkMetadata,
};
