<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-rasen — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-rasen-v1`
- **Display Name**: Rasen Genome Observation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rasenGenomeObservationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rasenGenomeObservationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GeneNode` (PK: `entityId`) — A reference gene entry in the aggregate genetics graph, sourced from GO, Reactome, or ClinVar reference evidence.
- `VariantRecord` (PK: `entityId`) — A population-level variant observation with aggregate frequency data; never linked to individual genotypes.
- `CoverageReport` (PK: `entityId`) — Aggregate sequencing coverage metrics for a gene region, produced by the rasen.methods.coverage_report pipeline.
- `LedgerShard` (PK: `entityId`) — An immutable datom ledger shard containing append-only observation records, archived via shard_archive.
- `PublicationRecord` (PK: `entityId`) — A governed publication artifact produced by kotobase_publish, tracking egress posture and approval state.
- `SocialPost` (PK: `entityId`) — A state-machine-governed social observation post managed by the rasen.methods.social pipeline.
