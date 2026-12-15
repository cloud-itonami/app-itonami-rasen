import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishKotobaseArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedBy: {
      displayName: 'ApprovedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cid: {
      displayName: 'Cid';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kotobaseRef: {
      displayName: 'KotobaseRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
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
   * Publish an aggregate-genetics artifact to KotobaBase, gated by Council and operator approval.
   */
  export interface Params {
    readonly approvedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly cid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kotobaseRef: ActionParam.PrimitiveType<'string'>;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish an aggregate-genetics artifact to KotobaBase, gated by Council and operator approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishKotobaseArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishKotobaseArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish an aggregate-genetics artifact to KotobaBase, gated by Council and operator approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvedBy]
 * @param {ActionParam.PrimitiveType<"string">} cid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} kotobaseRef
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishKotobaseArtifact extends ActionDefinition<publishKotobaseArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishKotobaseArtifact';
    description: 'Publish an aggregate-genetics artifact to KotobaBase, gated by Council and operator approval.';
    displayName: 'Publish KotobaBase Artifact';
    modifiedEntities: {
      PublicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishKotobaseArtifact.ParamsDefinition;
    rid: 'ri.action.publish-kotobase-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-kotobase-artifact';

    signatures: publishKotobaseArtifact.Signatures;
  };
  apiName: 'publishKotobaseArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-kotobase-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishKotobaseArtifact: publishKotobaseArtifact = {
  apiName: 'publishKotobaseArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-kotobase-artifact',
  osdkMetadata: $osdkMetadata,
};
