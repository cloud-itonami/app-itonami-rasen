import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestReferenceEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    altAllele: {
      displayName: 'AltAllele';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chromosome: {
      displayName: 'Chromosome';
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
    gnomadFrequency: {
      displayName: 'GnomadFrequency';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    refAllele: {
      displayName: 'RefAllele';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rsId: {
      displayName: 'RsId';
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
   * Ingest population-level variant frequency data from gnomAD or ClinVar reference sources into a new VariantRecord.
   */
  export interface Params {
    readonly altAllele?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chromosome: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gnomadFrequency?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly position: ActionParam.PrimitiveType<'integer'>;

    readonly refAllele?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rsId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest population-level variant frequency data from gnomAD or ClinVar reference sources into a new VariantRecord.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestReferenceEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestReferenceEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest population-level variant frequency data from gnomAD or ClinVar reference sources into a new VariantRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [altAllele]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chromosome
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [gnomadFrequency]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} position
 * @param {ActionParam.PrimitiveType<"string">} [refAllele]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} rsId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestReferenceEvidence extends ActionDefinition<ingestReferenceEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestReferenceEvidence';
    description: 'Ingest population-level variant frequency data from gnomAD or ClinVar reference sources into a new VariantRecord.';
    displayName: 'Ingest Reference Evidence';
    modifiedEntities: {
      VariantRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestReferenceEvidence.ParamsDefinition;
    rid: 'ri.action.ingest-reference-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-reference-evidence';

    signatures: ingestReferenceEvidence.Signatures;
  };
  apiName: 'ingestReferenceEvidence';
  type: 'action';
  unsanitizedApiName: 'ingest-reference-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestReferenceEvidence: ingestReferenceEvidence = {
  apiName: 'ingestReferenceEvidence',
  type: 'action',
  unsanitizedApiName: 'ingest-reference-evidence',
  osdkMetadata: $osdkMetadata,
};
