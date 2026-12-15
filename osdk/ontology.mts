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
  description: "Common governed interface for cloud-itonami/app-itonami-rasen under ADR-2608130100 and ADR-0093.",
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

export const objGeneNode = defineObject({
  apiName: "GeneNode",
  displayName: "Gene Node",
  pluralDisplayName: "Gene Nodes",
  description: "A public reference gene entry in the aggregate genome graph, sourced from GO, Reactome, or ClinVar reference sets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    geneSymbol: str(),
    ensemblId: str(),
    chromosome: str(),
    startPosition: int(),
    endPosition: int(),
    isReference: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVariantRecord = defineObject({
  apiName: "VariantRecord",
  displayName: "Variant Record",
  pluralDisplayName: "Variant Records",
  description: "A public aggregate variant entry with population-level frequency data, never linked to individual genotypes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rsId: str(),
    chromosome: str(),
    position: int(),
    refAllele: str(),
    altAllele: str(),
    gnomadFrequency: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "A sequencing coverage summary report produced by rasen.methods.coverage_report for public reference regions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    regionStart: int(),
    regionEnd: int(),
    meanDepth: dbl(),
    coveragePercent: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerShard = defineObject({
  apiName: "LedgerShard",
  displayName: "Ledger Shard",
  pluralDisplayName: "Ledger Shards",
  description: "An immutable shard of the append-only datom ledger used for genome-graph provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shardIndex: int(),
    datomCount: int(),
    contentHash: str(),
    isArchived: bool(),
    archivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record of a published aggregate-genetics artifact, gated by Council and operator approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationId: str(),
    kotobaseRef: str(),
    cid: str(),
    isApproved: bool(),
    approvedBy: str(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A state-machine-managed public communication artifact emitted by the rasen social cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postId: str(),
    content: str(),
    state: str(),
    isPublic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGeneHasVariant = defineLink({
  apiName: "geneHasVariant",
  one: {
    object: objGeneNode,
    metadata: {
      apiName: "variantRecords",
      displayName: "variantRecords",
      pluralDisplayName: "variantRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVariantRecord,
    metadata: {
      apiName: "geneNode",
      displayName: "geneNode",
      pluralDisplayName: "geneNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVariantHasCoverage = defineLink({
  apiName: "variantHasCoverage",
  one: {
    object: objVariantRecord,
    metadata: {
      apiName: "coverageReports",
      displayName: "coverageReports",
      pluralDisplayName: "coverageReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageReport,
    metadata: {
      apiName: "variantRecord",
      displayName: "variantRecord",
      pluralDisplayName: "variantRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerShardContainsDatom = defineLink({
  apiName: "ledgerShardContainsDatom",
  one: {
    object: objLedgerShard,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "ledgerShard",
      displayName: "ledgerShard",
      pluralDisplayName: "ledgerShard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationReferencesGene = defineLink({
  apiName: "publicationReferencesGene",
  one: {
    object: objPublicationRecord,
    metadata: {
      apiName: "geneNodes",
      displayName: "geneNodes",
      pluralDisplayName: "geneNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneNode,
    metadata: {
      apiName: "publicationRecord",
      displayName: "publicationRecord",
      pluralDisplayName: "publicationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostReferencesPublication = defineLink({
  apiName: "socialPostReferencesPublication",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "socialPost",
      displayName: "socialPost",
      pluralDisplayName: "socialPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestReferenceEvidence = defineCreateObjectAction({
  objectType: objGeneNode,
  apiName: "ingest-reference-evidence",
  displayName: "Ingest Reference Evidence",
  description: "Ingest public reference gene evidence from GO, Reactome, or ClinVar sources into the genome graph. Offline mode supported via --offline --no-pin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    geneSymbol: reqStr(),
    ensemblId: reqStr(),
    chromosome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatomLedger = defineCreateObjectAction({
  objectType: objLedgerShard,
  apiName: "emit-datom-ledger",
  displayName: "Emit Datom Ledger Entry",
  description: "Emit a new datom entry into the append-only ledger shard for genome-graph provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardIndex: reqInt(),
    datomCount: reqInt(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveLedgerShard = defineCreateObjectAction({
  objectType: objLedgerShard,
  apiName: "archive-ledger-shard",
  displayName: "Archive Ledger Shard",
  description: "Archive a completed ledger shard to cold storage, computing and recording its content hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardIndex: reqInt(),
    datomCount: reqInt(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotobaseArtifact = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-kotobase-artifact",
  displayName: "Publish KotobaBase Artifact",
  description: "Publish an aggregate-genetics artifact to KotobaBase, gated by Council and operator approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationId: reqStr(),
    kotobaseRef: reqStr(),
    cid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advance a social post through its state machine: draft → pending → published → archived.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postId: reqStr(),
    content: reqStr(),
    state: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Generate a sequencing coverage report for a specified genomic region using rasen.methods.coverage_report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    regionStart: reqInt(),
    regionEnd: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
