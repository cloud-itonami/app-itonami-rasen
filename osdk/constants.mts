export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rasen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rasen-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rasengenomeobservation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRasen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rasen Public Aggregate Genetics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the rasen actor as a public aggregate-genetics observation organ that ingests, analyzes, and publishes population-level genomic evidence without storing individual genotypes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rasen-genome-observation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GeneNode": "entityId",
  "VariantRecord": "entityId",
  "CoverageReport": "entityId",
  "LedgerShard": "entityId",
  "PublicationRecord": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-reference-evidence": {
    "objectType": "GeneNode",
    "primaryKey": "entityId"
  },
  "emit-datom-ledger": {
    "objectType": "LedgerShard",
    "primaryKey": "entityId"
  },
  "archive-ledger-shard": {
    "objectType": "LedgerShard",
    "primaryKey": "entityId"
  },
  "publish-kotobase-artifact": {
    "objectType": "PublicationRecord",
    "primaryKey": "entityId"
  },
  "transition-social-post-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
