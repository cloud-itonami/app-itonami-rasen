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
    endPosition: {
      displayName: 'EndPosition';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ensemblId: {
      displayName: 'EnsemblId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    geneSymbol: {
      displayName: 'GeneSymbol';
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
    isReference: {
      displayName: 'IsReference';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startPosition: {
      displayName: 'StartPosition';
      multiplicity: false;
      nullable: true;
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
   * Ingest public reference gene evidence from GO, Reactome, or ClinVar sources into the genome graph. Offline mode supported via --offline --no-pin.
   */
  export interface Params {
    readonly chromosome: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endPosition?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ensemblId: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geneSymbol: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReference?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startPosition?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest public reference gene evidence from GO, Reactome, or ClinVar sources into the genome graph. Offline mode supported via --offline --no-pin.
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
 * Ingest public reference gene evidence from GO, Reactome, or ClinVar sources into the genome graph. Offline mode supported via --offline --no-pin.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chromosome
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [endPosition]
 * @param {ActionParam.PrimitiveType<"string">} ensemblId
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} geneSymbol
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReference]
 * @param {ActionParam.PrimitiveType<"integer">} [startPosition]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestReferenceEvidence extends ActionDefinition<ingestReferenceEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestReferenceEvidence';
    description: 'Ingest public reference gene evidence from GO, Reactome, or ClinVar sources into the genome graph. Offline mode supported via --offline --no-pin.';
    displayName: 'Ingest Reference Evidence';
    modifiedEntities: {
      GeneNode: {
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
