import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGeneNode = defineObject({
  apiName: "GeneNode",
  displayName: "Gene Node",
  pluralDisplayName: "Gene Nodes",
  description: "A reference gene entry in the aggregate genetics graph, sourced from GO, Reactome, or ClinVar reference evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    geneSymbol: str(),
    ensemblId: str(),
    chromosome: str(),
    geneLength: int(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVariantRecord = defineObject({
  apiName: "VariantRecord",
  displayName: "Variant Record",
  pluralDisplayName: "Variant Records",
  description: "A population-level variant observation with aggregate frequency data; never linked to individual genotypes.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "Aggregate sequencing coverage metrics for a gene region, produced by the rasen.methods.coverage_report pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    geneSymbol: str(),
    meanDepth: dbl(),
    coveredBases: int(),
    totalBases: int(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerShard = defineObject({
  apiName: "LedgerShard",
  displayName: "Ledger Shard",
  pluralDisplayName: "Ledger Shards",
  description: "An immutable datom ledger shard containing append-only observation records, archived via shard_archive.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shardIndex: int(),
    datomCount: int(),
    contentDigest: str(),
    archived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A governed publication artifact produced by kotobase_publish, tracking egress posture and approval state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationCid: str(),
    publishedAt: ts(),
    artifactType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A state-machine-governed social observation post managed by the rasen.methods.social pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postState: str(),
    contentDigest: str(),
    transitionCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGeneNodeHasVariant = defineLink({
  apiName: "geneNodeHasVariant",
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

export const linkGeneNodeHasCoverage = defineLink({
  apiName: "geneNodeHasCoverage",
  one: {
    object: objGeneNode,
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
      apiName: "geneNode",
      displayName: "geneNode",
      pluralDisplayName: "geneNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerShardContainsPublication = defineLink({
  apiName: "ledgerShardContainsPublication",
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

export const linkPublicationRecordReferencesGene = defineLink({
  apiName: "publicationRecordReferencesGene",
  one: {
    object: objPublicationRecord,
    metadata: {
      apiName: "referencedGeneNodes",
      displayName: "referencedGeneNodes",
      pluralDisplayName: "referencedGeneNodes",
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
      apiName: "referencedPublications",
      displayName: "referencedPublications",
      pluralDisplayName: "referencedPublications",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "rasenGenomeObservationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "rasenGenomeObservationGovernedRecords",
      displayName: "rasenGenomeObservationGovernedRecords",
      pluralDisplayName: "rasenGenomeObservationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "rasenGenomeObservationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "rasenGenomeObservationDomainItems",
      displayName: "rasenGenomeObservationDomainItems",
      pluralDisplayName: "rasenGenomeObservationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestReferenceEvidence = defineCreateObjectAction({
  objectType: objVariantRecord,
  apiName: "ingest-reference-evidence",
  displayName: "Ingest Reference Evidence",
  description: "Ingest population-level variant frequency data from gnomAD or ClinVar reference sources into a new VariantRecord.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rsId: reqStr(),
    chromosome: reqStr(),
    position: reqInt(),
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
  description: "Mark a LedgerShard as archived after its datoms have been committed to the immutable ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardIndex: reqInt(),
    datomCount: reqInt(),
    contentDigest: reqStr(),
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
  description: "Produce a new CoverageReport for a gene region using aggregate sequencing depth metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    geneSymbol: reqStr(),
    meanDepth: reqDbl(),
    coveredBases: reqInt(),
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
  displayName: "Publish Kotobase Artifact",
  description: "Create a PublicationRecord for a validated Kotobase artifact with egress posture and validation digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationCid: reqStr(),
    publishedAt: reqTs(),
    artifactType: reqStr(),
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
  description: "Advance a SocialPost through its state machine via governed transition rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postState: reqStr(),
    contentDigest: reqStr(),
    transitionCount: reqInt(),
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
  displayName: "Emit Datom Ledger",
  description: "Create a new LedgerShard containing emitted datoms from observation pipelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardIndex: reqInt(),
    datomCount: reqInt(),
    contentDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
